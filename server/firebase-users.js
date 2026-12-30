import { randomUUID } from 'node:crypto';
import { pool } from './db.js';

export class FirebaseAccountLinkError extends Error {
  constructor(message = 'Email Firebase này đang được liên kết với một tài khoản khác.') {
    super(message);
    this.name = 'FirebaseAccountLinkError';
    this.code = 'account_link_conflict';
    this.status = 409;
  }
}

function accountName(identity) {
  const name = String(identity.name || '').trim();
  if (name.length) return name.slice(0, 100);
  return String(identity.email || '').split('@')[0].slice(0, 100) || 'FITBODY';
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export async function syncFirebaseUser(identity, database = pool) {
  if (!database) throw new Error('The account database is not configured.');
  if (!identity?.uid || !identity?.email || identity.email_verified !== true) {
    const error = new Error('Email Firebase đã xác minh là bắt buộc.');
    error.status = 403;
    error.code = 'email_not_verified';
    throw error;
  }

  const email = normalizeEmail(identity.email);
  const existingByUid = await database.query(
    `SELECT id, firebase_uid, email, name, phone, email_verified_at,
            totp_enabled, totp_secret_encrypted, password_hash, google_sub
     FROM users WHERE firebase_uid = $1`,
    [identity.uid],
  );
  if (existingByUid.rowCount) {
    const user = existingByUid.rows[0];
    if (user.email !== email) {
      try {
        await database.query(
          `UPDATE users SET email = $1, email_verified_at = COALESCE(email_verified_at, now()), updated_at = now()
           WHERE id = $2`,
          [email, user.id],
        );
      } catch (error) {
        if (error.code === '23505' || String(error.code || '').includes('SQLITE_CONSTRAINT')) throw new FirebaseAccountLinkError();
        throw error;
      }
      user.email = email;
    }
    return user;
  }

  const existingByEmail = await database.query(
    `SELECT id, firebase_uid, email, name, phone, email_verified_at,
            totp_enabled, totp_secret_encrypted, password_hash, google_sub
     FROM users WHERE lower(email) = $1`,
    [email],
  );
  if (existingByEmail.rowCount) {
    const user = existingByEmail.rows[0];
    if (user.firebase_uid && user.firebase_uid !== identity.uid) throw new FirebaseAccountLinkError();
    if (!user.email_verified_at) {
      throw new FirebaseAccountLinkError('Email này cần được xác minh trong hồ sơ cũ trước khi có thể liên kết an toàn.');
    }
    const linked = await database.query(
      `UPDATE users SET firebase_uid = $1, email_verified_at = COALESCE(email_verified_at, now()), updated_at = now()
       WHERE id = $2 AND (firebase_uid IS NULL OR firebase_uid = $1)
       RETURNING id, firebase_uid, email, name, phone, email_verified_at,
                 totp_enabled, totp_secret_encrypted, password_hash, google_sub`,
      [identity.uid, user.id],
    );
    if (linked.rowCount) return linked.rows[0];
    const winner = await database.query(
      `SELECT id, firebase_uid, email, name, phone, email_verified_at,
              totp_enabled, totp_secret_encrypted, password_hash, google_sub
       FROM users WHERE firebase_uid = $1`,
      [identity.uid],
    );
    if (winner.rowCount) return winner.rows[0];
    throw new FirebaseAccountLinkError();
  }

  try {
    const created = await database.query(
      `INSERT INTO users (id, firebase_uid, email, name, email_verified_at)
       VALUES ($1, $2, $3, $4, now())
       ON CONFLICT (firebase_uid) DO NOTHING
       RETURNING id, firebase_uid, email, name, phone, email_verified_at,
                 totp_enabled, totp_secret_encrypted, password_hash, google_sub`,
      [randomUUID(), identity.uid, email, accountName(identity)],
    );
    if (created.rowCount) return created.rows[0];
  } catch (error) {
    if (error.code !== '23505' && !String(error.code || '').includes('SQLITE_CONSTRAINT')) throw error;
  }

  const raced = await database.query(
    `SELECT id, firebase_uid, email, name, phone, email_verified_at,
            totp_enabled, totp_secret_encrypted, password_hash, google_sub
     FROM users WHERE firebase_uid = $1`,
    [identity.uid],
  );
  if (raced.rowCount) return raced.rows[0];
  throw new FirebaseAccountLinkError();
}
