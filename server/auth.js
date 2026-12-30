import { Router } from 'express';
import argon2 from 'argon2';
import { rateLimit } from 'express-rate-limit';
import { authenticator } from 'otplib';
import QRCode from 'qrcode';
import { OAuth2Client } from 'google-auth-library';
import { pool } from './db.js';
import { sendAccountEmail } from './mail.js';
import { appOrigin } from './config.js';
import PostgresRateLimitStore from './postgres-rate-limit-store.js';
import {
  clearAuthCookies,
  createId,
  createSession,
  csrfProtection,
  decryptSecret,
  encryptSecret,
  readCookie,
  randomToken,
  requireUser,
  setCsrfCookie,
  tokenHash,
} from './security.js';
import { consumeNativeAuthHandoff, isValidNativeAuthTicket } from './native-auth-handoff.js';

const router = Router();
const nativeAuthCallbackUrl = 'com.fitbody.app://auth/callback';
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  store: new PostgresRateLimitStore('login'),
});
const recoveryLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  store: new PostgresRateLimitStore('recovery'),
});
const passwordChangeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  store: new PostgresRateLimitStore('password-change'),
});
const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_CALLBACK_URL,
);
const emailPattern = /^(?!\.)(?!.*\.\.)[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
authenticator.options = { window: 1 };
const dummyPasswordHash = await argon2.hash(randomToken(), { type: argon2.argon2id });

function emailEnabled() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_FROM);
}

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase();
}

async function createNativeAuthHandoff(userId, ticket, requiresTwoFactor = false) {
  await pool.query('DELETE FROM native_auth_handoffs WHERE expires_at <= now()');
  await pool.query(
    `INSERT INTO native_auth_handoffs (token_hash, user_id, requires_two_factor, expires_at)
     VALUES ($1, $2, $3, now() + interval '2 minutes')`,
    [tokenHash(ticket), userId, requiresTwoFactor],
  );
}

function buildNativeAuthCallbackUrl(params) {
  const url = new URL(nativeAuthCallbackUrl);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return url.toString();
}

function validPassword(value) {
  return typeof value === 'string' && value.length >= 12 && value.length <= 128;
}

function safeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone || '',
    avatar: user.name?.trim().charAt(0).toUpperCase() || 'U',
    emailVerified: Boolean(user.email_verified_at),
    twoFactorEnabled: Boolean(user.totp_enabled),
    providers: [
      ...(user.password_hash ? ['Email'] : []),
      ...(user.google_sub ? ['Google'] : []),
    ],
  };
}

async function issueEmailToken(user, purpose, linkBuilder) {
  const rawToken = randomToken();
  const lifetimeHours = purpose === 'verify-email' ? 24 : 1;
  await pool.query(
    `INSERT INTO auth_tokens (id, user_id, token_hash, purpose, expires_at)
     VALUES ($1, $2, $3, $4, now() + ($5 * interval '1 hour'))`,
    [createId(), user.id, tokenHash(rawToken), purpose, lifetimeHours],
  );
  const link = linkBuilder(rawToken);
  try {
    await sendAccountEmail({
      to: user.email,
      name: user.name,
      subject: purpose === 'verify-email' ? 'Xác minh email FITBODY' : 'Đặt lại mật khẩu FITBODY',
      link,
      action: purpose === 'verify-email'
        ? 'Xác minh địa chỉ email để hoàn tất tạo tài khoản.'
        : 'Đặt lại mật khẩu tài khoản FITBODY của bạn.',
    });
  } catch (error) {
    await pool.query('DELETE FROM auth_tokens WHERE token_hash = $1', [tokenHash(rawToken)]);
    throw error;
  }
}

async function completeLoginChallenge(rawToken, code, request, response) {
  const challengeHash = tokenHash(rawToken);
  const challengeResult = await pool.query(
    `SELECT c.user_id, u.email, u.name, u.phone, u.email_verified_at, u.totp_enabled,
            u.google_sub, u.password_hash, u.totp_secret_encrypted
     FROM login_challenges c
     JOIN users u ON u.id = c.user_id
     WHERE c.token_hash = $1 AND c.expires_at > now() AND u.totp_enabled = true`,
    [challengeHash],
  );
  if (!challengeResult.rowCount) return null;

  const user = challengeResult.rows[0];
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

  await pool.query('DELETE FROM login_challenges WHERE token_hash = $1', [challengeHash]);
  await createSession(request, response, user.id);
  return safeUser(user);
}

router.get('/csrf', (request, response) => {
  const token = setCsrfCookie(response);
  response.json({ csrfToken: token });
});

router.get('/me', async (request, response, next) => {
  try {
    const sessionToken = readSessionCookie(request);
    if (!sessionToken) return response.json({ user: null });
    const result = await pool.query(
      `SELECT u.id, u.email, u.name, u.phone, u.email_verified_at, u.totp_enabled,
              u.google_sub, u.password_hash
       FROM user_sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = $1 AND s.expires_at > now()`,
      [tokenHash(sessionToken)],
    );
    if (!result.rowCount) {
      clearAuthCookies(response);
      return response.json({ user: null });
    }
    response.json({ user: safeUser(result.rows[0]) });
  } catch (error) {
    next(error);
  }
});

router.post('/register', csrfProtection, loginLimiter, async (request, response, next) => {
  const name = String(request.body.name || '').trim();
  const email = normalizeEmail(request.body.email);
  const phone = String(request.body.phone || '').trim();
  const password = request.body.password;
  if (name.length < 1 || name.length > 100 || email.length > 254 || !emailPattern.test(email) || phone.length > 32 || !validPassword(password)) {
    return response.status(400).json({ error: 'Kiểm tra tên, email và mật khẩu (tối thiểu 12 ký tự).' });
  }
  const devAutoVerify = !emailEnabled() && !process.env.VERCEL && process.env.NODE_ENV !== 'production';
  if (!emailEnabled() && !devAutoVerify) {
    return response.status(503).json({ error: 'Email xác minh chưa được cấu hình trên máy chủ.' });
  }
  try {
    const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
    const user = {
      id: createId(),
      name,
      email,
      phone,
      password_hash: passwordHash,
    };
    const inserted = await pool.query(
      `INSERT INTO users (id, name, email, phone, password_hash, email_verified_at)
       VALUES ($1, $2, $3, $4, $5, ${devAutoVerify ? 'now()' : 'NULL'})
       ON CONFLICT (email) DO NOTHING
       RETURNING id, name, email, phone`,
      [user.id, name, email, phone, passwordHash],
    );
    if (!inserted.rowCount) {
      return response.status(202).json({ message: 'Nếu email chưa được đăng ký, hướng dẫn xác minh sẽ được gửi đến hộp thư.' });
    }
    if (devAutoVerify) {
      return response.status(201).json({
        message: 'Đăng ký thành công (chế độ local dev). Bạn có thể đăng nhập ngay!',
        autoVerified: true,
      });
    }
    try {
      await issueEmailToken(inserted.rows[0], 'verify-email', (token) => (
        `${appOrigin()}/?verifyEmail=${encodeURIComponent(token)}`
      ));
    } catch (error) {
      await pool.query('DELETE FROM users WHERE id = $1 AND email_verified_at IS NULL', [user.id]);
      return next(error);
    }
    return response.status(201).json({ message: 'Hãy mở email để xác minh tài khoản trước khi đăng nhập.' });
  } catch (error) {
    return next(error);
  }
});

router.post('/verify-email', csrfProtection, async (request, response, next) => {
  try {
    const token = String(request.body.token || '');
    if (token.length < 32 || token.length > 128) {
      return response.status(400).json({ error: 'Liên kết xác minh không hợp lệ hoặc đã hết hạn.' });
    }
    const result = await pool.query(
      `UPDATE users u SET email_verified_at = now(), updated_at = now()
       FROM auth_tokens t
       WHERE t.token_hash = $1 AND t.purpose = 'verify-email' AND t.expires_at > now()
         AND u.id = t.user_id AND u.email_verified_at IS NULL
       RETURNING u.id`,
      [tokenHash(token)],
    );
    await pool.query('DELETE FROM auth_tokens WHERE token_hash = $1', [tokenHash(token)]);
    if (!result.rowCount) return response.status(400).json({ error: 'Liên kết xác minh không hợp lệ hoặc đã hết hạn.' });
    return response.json({ message: 'Email đã được xác minh. Bạn có thể đăng nhập.' });
  } catch (error) {
    return next(error);
  }
});

router.post('/resend-verification', csrfProtection, recoveryLimiter, async (request, response, next) => {
  const email = normalizeEmail(request.body.email);
  if (email.length > 254 || !emailPattern.test(email)) return response.status(400).json({ error: 'Địa chỉ email không hợp lệ.' });
  if (!emailEnabled()) return response.status(503).json({ error: 'Email chưa được cấu hình trên máy chủ.' });
  try {
    const result = await pool.query(
      'SELECT id, name, email FROM users WHERE email = $1 AND email_verified_at IS NULL',
      [email],
    );
    if (result.rowCount) {
      await pool.query("DELETE FROM auth_tokens WHERE user_id = $1 AND purpose = 'verify-email'", [result.rows[0].id]);
      await issueEmailToken(result.rows[0], 'verify-email', (token) => (
        `${appOrigin()}/?verifyEmail=${encodeURIComponent(token)}`
      ));
    }
    response.json({ message: 'Nếu tài khoản cần xác minh, email hướng dẫn sẽ được gửi.' });
  } catch (error) {
    next(error);
  }
});

router.post('/login', csrfProtection, loginLimiter, async (request, response, next) => {
  const email = normalizeEmail(request.body.email);
  const password = request.body.password;
  if (email.length > 254 || !emailPattern.test(email) || typeof password !== 'string' || password.length > 128) {
    return response.status(400).json({ error: 'Email hoặc mật khẩu không đúng.' });
  }
  try {
    const result = await pool.query(
      `SELECT id, email, name, phone, password_hash, google_sub, email_verified_at,
              totp_enabled, totp_secret_encrypted
       FROM users WHERE email = $1`,
      [email],
    );
    const user = result.rows[0];
    const passwordMatches = user?.password_hash
      ? await argon2.verify(user.password_hash, password)
      : await argon2.verify(dummyPasswordHash, password);
    if (!user || !passwordMatches) return response.status(401).json({ error: 'Email hoặc mật khẩu không đúng.' });
    if (!user.email_verified_at) {
      return response.status(403).json({ code: 'email_not_verified', error: 'Hãy xác minh email trước khi đăng nhập.' });
    }
    if (user.totp_enabled) {
      const challengeToken = randomToken();
      await pool.query(
        `INSERT INTO login_challenges (token_hash, user_id, expires_at)
         VALUES ($1, $2, now() + interval '5 minutes')`,
        [tokenHash(challengeToken), user.id],
      );
      return response.status(202).json({ requiresTwoFactor: true, challengeToken });
    }
    await createSession(request, response, user.id);
    return response.json({ user: safeUser(user) });
  } catch (error) {
    return next(error);
  }
});

router.post('/login/2fa', csrfProtection, loginLimiter, async (request, response, next) => {
  try {
    const user = await completeLoginChallenge(
      String(request.body.challengeToken || ''),
      request.body.code,
      request,
      response,
    );
    if (!user) return response.status(401).json({ error: 'Mã xác thực không hợp lệ hoặc đã hết hạn.' });
    return response.json({ user });
  } catch (error) {
    next(error);
  }
});

router.post('/google/2fa', csrfProtection, loginLimiter, async (request, response, next) => {
  try {
    const challengeToken = readCookie(request, 'fitbody.oauth-challenge');
    if (!challengeToken) return response.status(401).json({ error: 'Mã xác thực không hợp lệ hoặc đã hết hạn.' });
    const user = await completeLoginChallenge(
      challengeToken,
      request.body.code,
      request,
      response,
    );
    if (!user) return response.status(401).json({ error: 'Mã xác thực không hợp lệ hoặc đã hết hạn.' });
    response.clearCookie('fitbody.oauth-challenge', {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
    });
    return response.json({ user });
  } catch (error) {
    return next(error);
  }
});

router.post('/password/forgot', csrfProtection, recoveryLimiter, async (request, response, next) => {
  const email = normalizeEmail(request.body.email);
  if (email.length > 254 || !emailPattern.test(email)) return response.status(400).json({ error: 'Địa chỉ email không hợp lệ.' });
  if (!emailEnabled()) return response.status(503).json({ error: 'Email chưa được cấu hình trên máy chủ.' });
  try {
    const result = await pool.query(
      'SELECT id, name, email FROM users WHERE email = $1 AND password_hash IS NOT NULL AND email_verified_at IS NOT NULL',
      [email],
    );
    if (result.rowCount) {
      await pool.query("DELETE FROM auth_tokens WHERE user_id = $1 AND purpose = 'password-reset'", [result.rows[0].id]);
      await issueEmailToken(result.rows[0], 'password-reset', (token) => (
        `${appOrigin()}/?resetPassword=${encodeURIComponent(token)}`
      ));
    }
    response.json({ message: 'Nếu email thuộc tài khoản hợp lệ, hướng dẫn đặt lại mật khẩu sẽ được gửi.' });
  } catch (error) {
    next(error);
  }
});

router.post('/password/reset', csrfProtection, recoveryLimiter, async (request, response, next) => {
  const token = String(request.body.token || '');
  const password = request.body.password;
  if (token.length < 32 || token.length > 128 || !validPassword(password)) {
    return response.status(400).json({ error: 'Liên kết không hợp lệ hoặc mật khẩu chưa đủ 12 ký tự.' });
  }
  try {
    const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const tokenResult = await client.query(
        `SELECT user_id FROM auth_tokens
         WHERE token_hash = $1 AND purpose = 'password-reset' AND expires_at > now()
         FOR UPDATE`,
        [tokenHash(token)],
      );
      if (!tokenResult.rowCount) {
        await client.query('ROLLBACK');
        return response.status(400).json({ error: 'Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.' });
      }
      const userId = tokenResult.rows[0].user_id;
      await client.query('UPDATE users SET password_hash = $1, updated_at = now() WHERE id = $2', [passwordHash, userId]);
      await client.query('DELETE FROM auth_tokens WHERE user_id = $1', [userId]);
      await client.query('DELETE FROM user_sessions WHERE user_id = $1', [userId]);
      await client.query('DELETE FROM login_challenges WHERE user_id = $1', [userId]);
      await client.query('COMMIT');
      clearAuthCookies(response);
      return response.json({ message: 'Mật khẩu đã được cập nhật. Hãy đăng nhập lại.' });
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  } catch (error) {
    next(error);
  }
});

router.post('/password/change', csrfProtection, requireUser, passwordChangeLimiter, async (request, response, next) => {
  const currentPassword = request.body.currentPassword;
  const newPassword = request.body.newPassword;
  if (!validPassword(newPassword)) return response.status(400).json({ error: 'Mật khẩu mới cần có ít nhất 12 ký tự.' });
  if (typeof currentPassword !== 'string' || currentPassword.length > 128) {
    return response.status(400).json({ error: 'Mật khẩu hiện tại không hợp lệ.' });
  }
  if (!request.user.password_hash) return response.status(400).json({ error: 'Tài khoản này chưa có mật khẩu email.' });
  try {
    const matches = await argon2.verify(request.user.password_hash, currentPassword);
    if (!matches) return response.status(401).json({ error: 'Mật khẩu hiện tại không đúng.' });
    const passwordHash = await argon2.hash(newPassword, { type: argon2.argon2id });
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const updated = await client.query(
        `UPDATE users SET password_hash = $1, updated_at = now()
         WHERE id = $2 AND password_hash = $3
         RETURNING id`,
        [passwordHash, request.user.id, request.user.password_hash],
      );
      if (!updated.rowCount) {
        await client.query('ROLLBACK');
        return response.status(409).json({ error: 'Mật khẩu đã thay đổi. Hãy đăng nhập lại.' });
      }
      await client.query(
        'DELETE FROM user_sessions WHERE user_id = $1 AND token_hash <> $2',
        [request.user.id, request.sessionHash],
      );
      await client.query('DELETE FROM login_challenges WHERE user_id = $1', [request.user.id]);
      await client.query(
        "DELETE FROM auth_tokens WHERE user_id = $1 AND purpose = 'password-reset'",
        [request.user.id],
      );
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
    response.json({ message: 'Mật khẩu đã đổi; các phiên khác đã đăng xuất.' });
  } catch (error) {
    next(error);
  }
});

router.get('/google/start', async (request, response, next) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET || !process.env.GOOGLE_CALLBACK_URL) {
    return response.status(503).send('Đăng nhập Google chưa được cấu hình trên máy chủ.');
  }
  try {
    const state = randomToken();
    const { codeVerifier, codeChallenge } = await googleClient.generateCodeVerifierAsync();
    const oauthCookieOptions = {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 10 * 60 * 1000,
    };
    const nativeOAuth = request.query.native === '1';
    response.cookie('fitbody.oauth-state', state, oauthCookieOptions);
    response.cookie('fitbody.oauth-verifier', codeVerifier, oauthCookieOptions);
    response.cookie('fitbody.oauth-native', nativeOAuth ? '1' : '', {
      ...oauthCookieOptions,
      maxAge: nativeOAuth ? oauthCookieOptions.maxAge : 0,
    });
    const authorizationUrl = googleClient.generateAuthUrl({
      access_type: 'online',
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
      prompt: 'select_account',
      scope: ['openid', 'email', 'profile'],
      state,
    });
    return response.redirect(authorizationUrl);
  } catch (error) {
    return next(error);
  }
});

router.get('/google/callback', async (request, response, next) => {
  try {
    const stateCookie = readCookie(request, 'fitbody.oauth-state');
    const codeVerifier = readCookie(request, 'fitbody.oauth-verifier');
    const nativeOAuth = readCookie(request, 'fitbody.oauth-native') === '1';
    const oauthCookieOptions = {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
    };
    response.clearCookie('fitbody.oauth-state', {
      ...oauthCookieOptions,
    });
    response.clearCookie('fitbody.oauth-verifier', oauthCookieOptions);
    response.clearCookie('fitbody.oauth-native', oauthCookieOptions);
    const redirectAuthResult = (auth) => (
      nativeOAuth
        ? response.redirect(buildNativeAuthCallbackUrl({ auth }))
        : response.redirect(`${appOrigin()}/?auth=${encodeURIComponent(auth)}`)
    );
    if (!stateCookie || !codeVerifier || stateCookie !== request.query.state || !request.query.code) {
      return redirectAuthResult('google-error');
    }
    const { tokens } = await googleClient.getToken({
      code: String(request.query.code),
      codeVerifier,
    });
    if (!tokens.id_token) throw new Error('Google did not return an ID token.');
    const ticket = await googleClient.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const identity = ticket.getPayload();
    if (!identity?.sub || !identity.email || !identity.email_verified) {
      return redirectAuthResult('google-error');
    }
    const client = await pool.connect();
    let user;
    try {
      await client.query('BEGIN');
      const existing = await client.query(
        'SELECT id, email, name, phone, password_hash, google_sub, email_verified_at, totp_enabled FROM users WHERE google_sub = $1 OR email = $2 FOR UPDATE',
        [identity.sub, normalizeEmail(identity.email)],
      );
      if (existing.rowCount) {
        const foundUser = existing.rows[0];
        if (foundUser.google_sub && foundUser.google_sub !== identity.sub) {
          throw new Error('Google account is already linked to a different identity.');
        }
        const updated = await client.query(
          `UPDATE users SET google_sub = $1, email_verified_at = COALESCE(email_verified_at, now()),
                            name = CASE WHEN name = '' THEN $2 ELSE name END, updated_at = now()
           WHERE id = $3
           RETURNING id, email, name, phone, password_hash, google_sub, email_verified_at, totp_enabled`,
          [identity.sub, String(identity.name || '').slice(0, 100), foundUser.id],
        );
        user = updated.rows[0];
      } else {
        const inserted = await client.query(
          `INSERT INTO users (id, email, name, google_sub, email_verified_at)
           VALUES ($1, $2, $3, $4, now())
           RETURNING id, email, name, phone, password_hash, google_sub, email_verified_at, totp_enabled`,
          [
            createId(),
            normalizeEmail(identity.email),
            String(identity.name || identity.email).slice(0, 100),
            identity.sub,
          ],
        );
        user = inserted.rows[0];
      }
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
    if (user.totp_enabled) {
      const challengeToken = randomToken();
      await pool.query(
        `INSERT INTO login_challenges (token_hash, user_id, expires_at)
         VALUES ($1, $2, now() + interval '5 minutes')`,
        [tokenHash(challengeToken), user.id],
      );
      if (nativeOAuth) {
        await createNativeAuthHandoff(user.id, challengeToken, true);
        return response.redirect(buildNativeAuthCallbackUrl({ ticket: challengeToken }));
      }
      response.cookie('fitbody.oauth-challenge', challengeToken, {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 5 * 60 * 1000,
      });
      return response.redirect(`${appOrigin()}/?auth=google-2fa`);
    }
    if (nativeOAuth) {
      const ticket = randomToken();
      await createNativeAuthHandoff(user.id, ticket);
      return response.redirect(buildNativeAuthCallbackUrl({ ticket }));
    }
    await createSession(request, response, user.id);
    return response.redirect(`${appOrigin()}/?auth=google-success`);
  } catch (error) {
    next(error);
  }
});

router.post('/native/exchange', csrfProtection, loginLimiter, async (request, response, next) => {
  const ticket = String(request.body.ticket || '');
  if (!isValidNativeAuthTicket(ticket)) {
    return response.status(400).json({ error: 'Mã đăng nhập không hợp lệ hoặc đã hết hạn.' });
  }

  try {
    const ticketHash = tokenHash(ticket);
    const handoff = await consumeNativeAuthHandoff(pool, ticketHash);
    if (!handoff) {
      return response.status(401).json({ error: 'Mã đăng nhập đã hết hạn hoặc đã được sử dụng.' });
    }

    const { user_id: userId, requires_two_factor: requiresTwoFactor } = handoff;
    if (requiresTwoFactor) {
      const challenge = await pool.query(
        `SELECT 1 FROM login_challenges
         WHERE token_hash = $1 AND user_id = $2 AND expires_at > now()`,
        [ticketHash, userId],
      );
      if (!challenge.rowCount) {
        return response.status(401).json({ error: 'Mã xác thực không hợp lệ hoặc đã hết hạn.' });
      }
      return response.json({ requiresTwoFactor: true, challengeToken: ticket });
    }

    const userResult = await pool.query(
      `SELECT id, email, name, phone, email_verified_at, totp_enabled, google_sub, password_hash
       FROM users WHERE id = $1`,
      [userId],
    );
    if (!userResult.rowCount) {
      return response.status(401).json({ error: 'Tài khoản không còn khả dụng.' });
    }

    const user = userResult.rows[0];
    await createSession(request, response, user.id);
    return response.json({ user: safeUser(user) });
  } catch (error) {
    return next(error);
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
      [request.user.id, request.sessionHash],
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
    if (!result.rowCount) return response.status(404).json({ error: 'Không tìm thấy phiên đăng nhập.' });
    if (request.params.id === request.sessionHash) clearAuthCookies(response);
    response.json({ message: 'Đã kết thúc phiên đăng nhập.' });
  } catch (error) {
    next(error);
  }
});

router.post('/sessions/revoke-others', csrfProtection, requireUser, async (request, response, next) => {
  try {
    const result = await pool.query(
      'DELETE FROM user_sessions WHERE user_id = $1 AND token_hash <> $2',
      [request.user.id, request.sessionHash],
    );
    response.json({ message: 'Đã đăng xuất khỏi các thiết bị khác.', revoked: result.rowCount });
  } catch (error) {
    next(error);
  }
});

router.post('/sessions/revoke-all', csrfProtection, requireUser, async (request, response, next) => {
  try {
    await pool.query('DELETE FROM user_sessions WHERE user_id = $1', [request.user.id]);
    clearAuthCookies(response);
    response.json({ message: 'Signed out from all devices.' });
  } catch (error) {
    next(error);
  }
});

router.post('/logout', csrfProtection, async (request, response, next) => {
  try {
    const sessionToken = readSessionCookie(request);
    if (sessionToken) await pool.query('DELETE FROM user_sessions WHERE token_hash = $1', [tokenHash(sessionToken)]);
    clearAuthCookies(response);
    response.json({ message: 'Signed out.' });
  } catch (error) {
    next(error);
  }
});

router.put('/profile', csrfProtection, requireUser, async (request, response, next) => {
  const name = String(request.body.name || '').trim();
  const phone = String(request.body.phone || '').trim();
  if (name.length < 1 || name.length > 100 || phone.length > 32) {
    return response.status(400).json({ error: 'Tên (1–100 ký tự) hoặc số điện thoại không hợp lệ.' });
  }
  try {
    const result = await pool.query(
      `UPDATE users SET name = $1, phone = $2, updated_at = now()
       WHERE id = $3
       RETURNING id, email, name, phone, email_verified_at, totp_enabled, google_sub, password_hash`,
      [name, phone, request.user.id],
    );
    response.json({ user: safeUser(result.rows[0]) });
  } catch (error) {
    next(error);
  }
});

router.use((error, request, response, next) => {
  if (response.headersSent) return next(error);
  console.error('Authentication request failed.', error);
  response.status(500).json({ error: 'Yêu cầu xác thực thất bại. Hãy thử lại sau.' });
});

export default router;

function readSessionCookie(request) {
  return readCookie(request, 'fitbody.sid');
}
