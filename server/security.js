import { createHash, randomBytes, randomUUID, createCipheriv, createDecipheriv } from 'node:crypto';
import { pool } from './db.js';
import { appOrigin } from './config.js';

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

export function setCsrfCookie(response, token = randomToken()) {
  response.cookie('fitbody.csrf', token, { ...cookieOptions, httpOnly: false, maxAge: 24 * 60 * 60 * 1000 });
  return token;
}

export function clearAuthCookies(response) {
  response.clearCookie('fitbody.sid', cookieOptions);
  response.clearCookie('fitbody.csrf', { ...cookieOptions, httpOnly: false });
  response.clearCookie('fitbody.oauth-state', { ...cookieOptions, httpOnly: true });
  response.clearCookie('fitbody.oauth-verifier', { ...cookieOptions, httpOnly: true });
  response.clearCookie('fitbody.oauth-challenge', { ...cookieOptions, httpOnly: true });
}

export function csrfProtection(request, response, next) {
  const origin = request.get('origin');
  if (origin && !allowedOrigins.has(origin)) {
    return response.status(403).json({ error: 'Request origin is not allowed.' });
  }
  const cookieToken = readCookie(request, 'fitbody.csrf');
  const headerToken = request.get('x-csrf-token') || '';
  if (!cookieToken || cookieToken.length < 32 || cookieToken !== headerToken) {
    return response.status(403).json({ error: 'Security token expired. Refresh and try again.' });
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
  setCsrfCookie(response);
}

export async function requireUser(request, response, next) {
  try {
    const sessionToken = readCookie(request, 'fitbody.sid');
    if (!sessionToken) return response.status(401).json({ error: 'Sign in required.' });
    const result = await pool.query(
      `SELECT u.id, u.email, u.name, u.phone, u.email_verified_at, u.totp_enabled,
              u.google_sub, u.password_hash, s.token_hash AS session_hash
       FROM user_sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = $1 AND s.expires_at > now()`,
      [tokenHash(sessionToken)],
    );
    if (!result.rowCount) {
      clearAuthCookies(response);
      return response.status(401).json({ error: 'Session expired. Sign in again.' });
    }
    request.user = result.rows[0];
    request.sessionHash = result.rows[0].session_hash;
    void pool.query('UPDATE user_sessions SET last_seen_at = now() WHERE token_hash = $1', [request.sessionHash])
      .catch((error) => console.error('Unable to update session activity.', error));
    return next();
  } catch (error) {
    return next(error);
  }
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
  const [encodedIv, encodedTag, encodedData] = value.split('.');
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
