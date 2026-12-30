import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { authenticator } from 'otplib';
import QRCode from 'qrcode';
import { pool } from './db.js';
import { getFirebaseAdminAuth } from './firebase-admin.js';
import {
  clearAuthCookies,
  createSession,
  csrfProtection,
  decryptSecret,
  encryptSecret,
  readCookie,
  randomToken,
  requireFirebaseIdentity,
  requireUser,
  tokenHash,
} from './security.js';

const router = Router();
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false });
const profileLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false });
authenticator.options = { window: 1 };

function safeUser(user, identity) {
  const provider = identity?.firebase?.sign_in_provider;
  return {
    id: identity?.uid || user.firebase_uid,
    name: user.name,
    email: identity?.email || user.email,
    phone: user.phone || '',
    avatar: user.name?.trim().charAt(0).toUpperCase() || 'U',
    emailVerified: identity?.email_verified === true,
    twoFactorEnabled: Boolean(user.totp_enabled),
    providers: provider === 'google.com' ? ['Google'] : ['Email'],
  };
}

async function hasTwoFactorGrant(request, user) {
  const sessionToken = readCookie(request, 'fitbody.sid');
  if (!sessionToken) return false;
  const result = await pool.query(
    `SELECT token_hash FROM user_sessions
     WHERE token_hash = $1 AND user_id = $2 AND expires_at > now()`,
    [tokenHash(sessionToken), user.id],
  );
  if (!result.rowCount) return false;
  request.sessionHash = result.rows[0].token_hash;
  return true;
}

async function startTwoFactorChallenge(user) {
  const challengeToken = randomToken();
  await pool.query('DELETE FROM login_challenges WHERE user_id = $1', [user.id]);
  await pool.query(
    `INSERT INTO login_challenges (token_hash, user_id, expires_at)
     VALUES ($1, $2, now() + interval '5 minutes')`,
    [tokenHash(challengeToken), user.id],
  );
  return challengeToken;
}

async function completeTwoFactorChallenge(challengeToken, code, identity, request, response) {
  const result = await pool.query(
    `SELECT c.user_id, u.id, u.firebase_uid, u.email, u.name, u.phone,
            u.email_verified_at, u.totp_enabled, u.google_sub, u.password_hash,
            u.totp_secret_encrypted
     FROM login_challenges c
     JOIN users u ON u.id = c.user_id
     WHERE c.token_hash = $1 AND c.expires_at > now()
       AND u.firebase_uid = $2 AND u.totp_enabled = true`,
    [tokenHash(challengeToken), identity.uid],
  );
  if (!result.rowCount) return null;

  const user = result.rows[0];
  const normalizedCode = String(code || '').trim().replace(/\s/g, '');
  if (normalizedCode.length > 32) return false;
  let valid = false;
  if (/^\d{6}$/.test(normalizedCode)) {
    const secret = decryptSecret(user.totp_secret_encrypted);
    valid = authenticator.verify({ token: normalizedCode, secret });
  } else {
    const recoveryHash = tokenHash(normalizedCode.toUpperCase());
    const recoveryCode = await pool.query(
      'DELETE FROM totp_recovery_codes WHERE user_id = $1 AND code_hash = $2 RETURNING code_hash',
      [user.id, recoveryHash],
    );
    valid = recoveryCode.rowCount > 0;
  }
  if (!valid) return false;

  await pool.query('DELETE FROM login_challenges WHERE token_hash = $1', [tokenHash(challengeToken)]);
  await createSession(request, response, user.id);
  return safeUser(user, identity);
}

router.get('/me', requireFirebaseIdentity, async (request, response, next) => {
  try {
    if (request.user.totp_enabled && !(await hasTwoFactorGrant(request, request.user))) {
      return response.json({ requiresTwoFactor: true, challengeToken: await startTwoFactorChallenge(request.user) });
    }
    response.json({ user: safeUser(request.user, request.firebaseIdentity) });
  } catch (error) {
    next(error);
  }
});

router.post('/2fa/verify', loginLimiter, requireFirebaseIdentity, async (request, response, next) => {
  try {
    const result = await completeTwoFactorChallenge(
      String(request.body.challengeToken || ''),
      request.body.code,
      request.firebaseIdentity,
      request,
      response,
    );
    if (!result) return response.status(401).json({ code: 'invalid_two_factor_code', error: 'Mã xác thực không hợp lệ hoặc đã hết hạn.' });
    response.json({ user: result });
  } catch (error) {
    next(error);
  }
});

router.post('/totp/setup', csrfProtection, requireUser, async (request, response, next) => {
  try {
    if (request.user.totp_enabled) return response.status(409).json({ error: '2FA đang được bật.' });
    const secret = authenticator.generateSecret();
    await pool.query(
      'UPDATE users SET totp_pending_encrypted = $1 WHERE id = $2',
      [encryptSecret(secret), request.user.id],
    );
    const otpauthUrl = authenticator.keyuri(request.user.email, 'FITBODY', secret);
    const qrCode = await QRCode.toDataURL(otpauthUrl, { errorCorrectionLevel: 'M', margin: 1, width: 240 });
    response.json({ secret, qrCode });
  } catch (error) {
    next(error);
  }
});

router.post('/totp/confirm', csrfProtection, requireUser, async (request, response, next) => {
  try {
    const result = await pool.query('SELECT totp_pending_encrypted FROM users WHERE id = $1', [request.user.id]);
    if (!result.rows[0]?.totp_pending_encrypted) return response.status(400).json({ error: 'Hãy tạo mã QR 2FA trước.' });
    const secret = decryptSecret(result.rows[0].totp_pending_encrypted);
    const code = String(request.body.code || '').trim();
    if (!/^\d{6}$/.test(code) || !authenticator.verify({ token: code, secret })) {
      return response.status(400).json({ error: 'Mã xác thực không đúng.' });
    }
    const recoveryCodes = Array.from({ length: 10 }, () => randomToken(9).toUpperCase());
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(
        `UPDATE users SET totp_enabled = true, totp_secret_encrypted = totp_pending_encrypted,
                          totp_pending_encrypted = NULL, updated_at = now()
         WHERE id = $1`,
        [request.user.id],
      );
      await client.query('DELETE FROM totp_recovery_codes WHERE user_id = $1', [request.user.id]);
      for (const recoveryCode of recoveryCodes) {
        await client.query(
          'INSERT INTO totp_recovery_codes (user_id, code_hash) VALUES ($1, $2)',
          [request.user.id, tokenHash(recoveryCode)],
        );
      }
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
    response.json({ message: '2FA đã bật.', recoveryCodes });
  } catch (error) {
    next(error);
  }
});

router.post('/totp/disable', csrfProtection, requireUser, async (request, response, next) => {
  try {
    const result = await pool.query('SELECT totp_secret_encrypted, totp_enabled FROM users WHERE id = $1', [request.user.id]);
    if (!result.rows[0]?.totp_enabled) return response.status(409).json({ error: '2FA hiện chưa bật.' });
    const code = String(request.body.code || '').trim();
    const secret = decryptSecret(result.rows[0].totp_secret_encrypted);
    if (!/^\d{6}$/.test(code) || !authenticator.verify({ token: code, secret })) {
      return response.status(401).json({ error: 'Mã authenticator không đúng.' });
    }
    await pool.query(
      `UPDATE users SET totp_enabled = false, totp_secret_encrypted = NULL,
                        totp_pending_encrypted = NULL, updated_at = now()
       WHERE id = $1`,
      [request.user.id],
    );
    await pool.query('DELETE FROM totp_recovery_codes WHERE user_id = $1', [request.user.id]);
    await pool.query('DELETE FROM user_sessions WHERE user_id = $1', [request.user.id]);
    clearAuthCookies(response);
    response.json({ message: '2FA đã tắt.' });
  } catch (error) {
    next(error);
  }
});

router.get('/sessions', requireUser, async (request, response, next) => {
  try {
    const result = await pool.query(
      `SELECT token_hash AS id, user_agent AS "userAgent", created_at AS "createdAt",
              last_seen_at AS "lastSeenAt", token_hash = $2 AS current
       FROM user_sessions
       WHERE user_id = $1 AND expires_at > now()
       ORDER BY last_seen_at DESC`,
      [request.user.id, request.sessionHash || ''],
    );
    response.json({ sessions: result.rows });
  } catch (error) {
    next(error);
  }
});

router.delete('/sessions/:id', csrfProtection, requireUser, async (request, response, next) => {
  try {
    const result = await pool.query(
      'DELETE FROM user_sessions WHERE token_hash = $1 AND user_id = $2 RETURNING token_hash',
      [request.params.id, request.user.id],
    );
    if (!result.rowCount) return response.status(404).json({ error: 'Không tìm thấy phiên xác thực.' });
    if (request.params.id === request.sessionHash) clearAuthCookies(response);
    response.json({ message: 'Đã kết thúc phiên xác thực.' });
  } catch (error) {
    next(error);
  }
});

router.post('/sessions/revoke-others', csrfProtection, requireUser, async (request, response, next) => {
  try {
    const result = await pool.query(
      'DELETE FROM user_sessions WHERE user_id = $1 AND token_hash <> $2',
      [request.user.id, request.sessionHash || ''],
    );
    response.json({ message: 'Đã thu hồi các xác thực hai bước trên thiết bị khác.', revoked: result.rowCount });
  } catch (error) {
    next(error);
  }
});

router.post('/sessions/revoke-all', csrfProtection, requireUser, async (request, response, next) => {
  try {
    await getFirebaseAdminAuth().revokeRefreshTokens(request.firebaseIdentity.uid);
    await pool.query('DELETE FROM user_sessions WHERE user_id = $1', [request.user.id]);
    clearAuthCookies(response);
    response.json({ message: 'Đã thu hồi các phiên Firebase trên mọi thiết bị.' });
  } catch (error) {
    next(error);
  }
});

router.post('/logout', csrfProtection, async (request, response, next) => {
  try {
    const sessionToken = readCookie(request, 'fitbody.sid');
    if (sessionToken) await pool.query('DELETE FROM user_sessions WHERE token_hash = $1', [tokenHash(sessionToken)]);
    clearAuthCookies(response);
    response.json({ message: 'Đã xóa xác thực hai bước trên thiết bị này.' });
  } catch (error) {
    next(error);
  }
});

router.put('/profile', csrfProtection, profileLimiter, requireUser, async (request, response, next) => {
  const name = String(request.body.name || '').trim();
  const phone = String(request.body.phone || '').trim();
  if (name.length < 1 || name.length > 100 || phone.length > 32) {
    return response.status(400).json({ error: 'Tên (1–100 ký tự) hoặc số điện thoại không hợp lệ.' });
  }
  try {
    const result = await pool.query(
      `UPDATE users SET name = $1, phone = $2, updated_at = now()
       WHERE id = $3
       RETURNING id, firebase_uid, email, name, phone, email_verified_at, totp_enabled`,
      [name, phone, request.user.id],
    );
    response.json({ user: safeUser(result.rows[0], request.firebaseIdentity) });
  } catch (error) {
    next(error);
  }
});

router.use((error, request, response, next) => {
  if (response.headersSent) return next(error);
  console.error('Authentication request failed.', error);
  response.status(error.status || 500).json({
    code: error.code || 'authentication_failed',
    error: error.publicMessage || (error.status ? error.message : 'Yêu cầu xác thực thất bại. Hãy thử lại sau.'),
  });
});

export default router;
