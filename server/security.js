import { createHash, randomBytes, randomUUID, createCipheriv, createDecipheriv } from 'node:crypto';
import { pool } from './db.js';
import { appOrigin } from './config.js';
import { verifyFirebaseRequest } from './firebase-admin.js';
import { FirebaseAccountLinkError, syncFirebaseUser } from './firebase-users.js';

const isProduction = process.env.NODE_ENV === 'production';
const cookieOptions = {
  secure: isProduction,
  sameSite: isProduction ? 'none' : 'lax',
  path: '/',
};
const configuredOrigin = appOrigin();
export const allowedOrigins = new Set([
  configuredOrigin,
  'capacitor://localhost',
  'https://localhost',
  ...(process.env.NODE_ENV === 'production' ? [] : ['http://localhost:5173', 'http://127.0.0.1:5173']),
]);

export function randomToken(bytes = 32) {
  return randomBytes(bytes).toString('base64url');
}

export function tokenHash(value) {
  return createHash('sha256').update(value).digest('hex');
}

export function readCookie(request, name) {
  const rawCookies = request.headers.cookie || '';
  for (const cookie of rawCookies.split(';')) {
    const separator = cookie.indexOf('=');
    if (separator < 0 || cookie.slice(0, separator).trim() !== name) continue;
    try {
      return decodeURIComponent(cookie.slice(separator + 1).trim());
    } catch {
      return '';
    }
  }
  return '';
}

export function clearAuthCookies(response) {
  response.clearCookie('fitbody.sid', { ...cookieOptions, httpOnly: true });
  response.clearCookie('fitbody.csrf', { ...cookieOptions, httpOnly: false });
}

// Firebase ID tokens are sent explicitly in the Authorization header, so they
// are not exposed to cross-site form requests and do not need double-submit CSRF.
export function csrfProtection(request, response, next) {
  const origin = request.get('origin');
  if (origin && !allowedOrigins.has(origin)) {
    return response.status(403).json({ error: 'Nguồn yêu cầu không được phép.' });
  }
  return next();
}

export async function createSession(request, response, userId) {
  const sessionToken = randomToken();
  const sessionDays = Math.min(Math.max(Number(process.env.AUTH_SESSION_DAYS) || 30, 1), 90);
  const expiresAt = new Date(Date.now() + sessionDays * 24 * 60 * 60 * 1000);
  await pool.query(
    `INSERT INTO user_sessions (token_hash, user_id, user_agent, ip_address, expires_at)
     VALUES ($1, $2, $3, $4, $5)`,
    [
      tokenHash(sessionToken),
      userId,
      (request.get('user-agent') || '').slice(0, 512),
      request.ip || null,
      expiresAt,
    ],
  );
  response.cookie('fitbody.sid', sessionToken, {
    ...cookieOptions,
    httpOnly: true,
    maxAge: sessionDays * 24 * 60 * 60 * 1000,
  });
}

function sendIdentityError(response, error) {
  const status = error.status || (error instanceof FirebaseAccountLinkError ? 409 : 500);
  const code = error.code || 'authentication_failed';
  const message = error.publicMessage || (status === 500
    ? 'Không thể xác thực tài khoản lúc này. Hãy thử lại sau.'
    : error.message);
  response.status(status).json({ code, error: message });
}

export async function requireFirebaseIdentity(request, response, next) {
  try {
    const identity = await verifyFirebaseRequest(request);
    const user = await syncFirebaseUser(identity);
    request.firebaseIdentity = identity;
    request.user = user;
    return next();
  } catch (error) {
    if (process.env.FITBODY_AUTH_DIAGNOSTICS === 'true') {
      console.warn('[auth-diagnostic]', JSON.stringify({ stage: 'identity', code: error.code || 'unknown', status: error.status || 500 }));
    }
    if (error.status || error instanceof FirebaseAccountLinkError) return sendIdentityError(response, error);
    return next(error);
  }
}

export async function requireUser(request, response, next) {
  return requireFirebaseIdentity(request, response, async (error) => {
    if (error) return next(error);
    try {
      if (request.user.totp_enabled) {
        const sessionToken = readCookie(request, 'fitbody.sid');
        if (!sessionToken) {
          return response.status(403).json({ code: 'two_factor_required', error: 'Nhập mã xác thực hai bước để tiếp tục.' });
        }
        const result = await pool.query(
          `SELECT token_hash FROM user_sessions
           WHERE token_hash = $1 AND user_id = $2 AND expires_at > now()`,
          [tokenHash(sessionToken), request.user.id],
        );
        if (!result.rowCount) {
          clearAuthCookies(response);
          return response.status(403).json({ code: 'two_factor_required', error: 'Phiên xác thực hai bước đã hết hạn.' });
        }
        request.sessionHash = result.rows[0].token_hash;
        void pool.query('UPDATE user_sessions SET last_seen_at = now() WHERE token_hash = $1', [request.sessionHash])
          .catch((updateError) => console.error('Unable to update two-factor verification activity.', updateError));
      }
      return next();
    } catch (internalError) {
      return next(internalError);
    }
  });
}

export function getEncryptionKey() {
  const encoded = process.env.AUTH_ENCRYPTION_KEY || '';
  const key = Buffer.from(encoded, 'base64');
  if (key.length !== 32) {
    throw new Error('AUTH_ENCRYPTION_KEY must be a base64-encoded 32-byte key.');
  }
  return key;
}

export function encryptSecret(plainText) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', getEncryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
  return [iv, cipher.getAuthTag(), encrypted].map((part) => part.toString('base64url')).join('.');
}

export function decryptSecret(value) {
  const [encodedIv, encodedTag, encodedData] = String(value || '').split('.');
  if (!encodedIv || !encodedTag || !encodedData) throw new Error('Stored authenticator secret is malformed.');
  const decipher = createDecipheriv('aes-256-gcm', getEncryptionKey(), Buffer.from(encodedIv, 'base64url'));
  decipher.setAuthTag(Buffer.from(encodedTag, 'base64url'));
  return Buffer.concat([
    decipher.update(Buffer.from(encodedData, 'base64url')),
    decipher.final(),
  ]).toString('utf8');
}

export function createId() {
  return randomUUID();
}
