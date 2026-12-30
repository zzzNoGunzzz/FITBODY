// Local SQLite-backed PostgreSQL-compatible pool adapter for development
// when DATABASE_URL is not configured (Node 22+ built-in `node:sqlite`).
// Production deployments use `pg.Pool` with PostgreSQL.

import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const defaultDbPath = resolve(projectRoot, '.fitbody-data/fitbody.sqlite');

const JSON_COLUMNS = new Set(['data', 'avatar', 'privacy', 'equippedItems', 'equipped_items', 'state_summary']);
const BOOL_COLUMNS = new Set(['totp_enabled', 'is_private', 'completed', 'consent_saved', 'requires_two_factor']);

function initSchema(db) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      firebase_uid TEXT UNIQUE,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      password_hash TEXT,
      google_sub TEXT UNIQUE,
      email_verified_at TEXT,
      totp_enabled INTEGER NOT NULL DEFAULT 0,
      totp_secret_encrypted TEXT,
      totp_pending_encrypted TEXT,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
      updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );

    CREATE TABLE IF NOT EXISTS user_sessions (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      user_agent TEXT NOT NULL DEFAULT '',
      ip_address TEXT,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
      last_seen_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
      expires_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS auth_tokens (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash TEXT NOT NULL UNIQUE,
      purpose TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );

    CREATE TABLE IF NOT EXISTS login_challenges (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );

    CREATE TABLE IF NOT EXISTS native_auth_handoffs (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      requires_two_factor INTEGER NOT NULL DEFAULT 0,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );

    CREATE TABLE IF NOT EXISTS fitworld_ws_tickets (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );

    CREATE TABLE IF NOT EXISTS totp_recovery_codes (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      code_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
      PRIMARY KEY (user_id, code_hash)
    );

    CREATE TABLE IF NOT EXISTS account_data (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );

    CREATE TABLE IF NOT EXISTS auth_rate_limits (
      key_hash TEXT PRIMARY KEY,
      hit_count INTEGER NOT NULL,
      reset_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS fw_profiles (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      display_name TEXT NOT NULL,
      bio TEXT NOT NULL DEFAULT '',
      avatar TEXT NOT NULL DEFAULT '{}',
      xp INTEGER NOT NULL DEFAULT 0,
      level INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'online',
      privacy TEXT NOT NULL DEFAULT '{"allowFriendRequests":true,"allowInvites":true,"showOnline":true}',
      equipped_items TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
      updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );

    CREATE TABLE IF NOT EXISTS fw_friends (
      requester_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      addressee_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
      updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
      PRIMARY KEY (requester_id, addressee_id)
    );

    CREATE TABLE IF NOT EXISTS fw_matches (
      id TEXT PRIMARY KEY,
      room_id TEXT,
      game_type TEXT NOT NULL,
      winner_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      outcome TEXT NOT NULL DEFAULT 'completed',
      state_summary TEXT NOT NULL DEFAULT '{}',
      started_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
      ended_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );

    CREATE TABLE IF NOT EXISTS fw_match_players (
      match_id TEXT NOT NULL REFERENCES fw_matches(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      seat INTEGER NOT NULL DEFAULT 0,
      score INTEGER NOT NULL DEFAULT 0,
      outcome TEXT NOT NULL DEFAULT 'draw',
      PRIMARY KEY (match_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS fw_challenge_records (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      exercise_kind TEXT NOT NULL,
      target INTEGER NOT NULL,
      valid_count INTEGER NOT NULL DEFAULT 0,
      completed INTEGER NOT NULL DEFAULT 0,
      consent_saved INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );

    CREATE TABLE IF NOT EXISTS fw_reports (
      id TEXT PRIMARY KEY,
      reporter_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      target_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      reason TEXT NOT NULL,
      context TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'open',
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );
  `);

  const userColumns = db.prepare('PRAGMA table_info(users)').all();
  if (!userColumns.some((column) => column.name === 'firebase_uid')) {
    db.exec('ALTER TABLE users ADD COLUMN firebase_uid TEXT');
  }
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS users_firebase_uid_idx ON users(firebase_uid)');
}

function addOffsetIso(msOffset) {
  return new Date(Date.now() + msOffset).toISOString();
}

function translateSql(sql) {
  let out = sql
    // Strip Postgres type casts
    .replace(/::jsonb|::text|::int|::integer|::uuid/gi, '')
    // Convert positional parameters $1 -> ?1
    .replace(/\$(\d+)/g, '?$1')
    // Convert interval arithmetic
    .replace(/now\(\)\s*\+\s*\(\?(\d+)\s*\*\s*interval\s+'1 millisecond'\)/gi, "pg_add_ms(?$1)")
    .replace(/now\(\)\s*\+\s*\(\?(\d+)\s*\*\s*interval\s+'1 hour'\)/gi, "pg_add_hours(?$1)")
    .replace(/now\(\)\s*\+\s*interval\s+'(\d+)\s+minutes?'/gi, (_, m) => `'${addOffsetIso(Number(m) * 60_000)}'`)
    .replace(/now\(\)\s*-\s*interval\s+'(\d+)\s+days?'/gi, (_, d) => `pg_add_ms(-${Number(d) * 86_400_000})`)
    .replace(/now\(\)/gi, 'pg_now()')
    .replace(/to_timestamp\(\?(\d+)\s*\/\s*1000\.0\)/gi, 'pg_from_ms(?$1)')
    .replace(/GREATEST\s*\(/gi, 'MAX(')
    .replace(/FLOOR\s*\(/gi, 'CAST(');

  // SQLite does not support `UPDATE users u SET ... FROM ...` with table alias before SET
  // Rewrite `UPDATE users u SET ... FROM auth_tokens t WHERE ...` -> standard subquery if needed
  if (/UPDATE\s+users\s+u\s+SET\s+email_verified_at/i.test(out)) {
    out = `UPDATE users SET email_verified_at = pg_now(), updated_at = pg_now()
      WHERE email_verified_at IS NULL AND id IN (
        SELECT user_id FROM auth_tokens WHERE token_hash = ?1 AND purpose = 'verify-email' AND expires_at > pg_now()
      ) RETURNING id`;
  }
  return out;
}

function normalizeParam(val) {
  if (val === undefined) return null;
  if (val instanceof Date) return val.toISOString();
  if (typeof val === 'boolean') return val ? 1 : 0;
  return val;
}

function normalizeRow(row) {
  if (!row || typeof row !== 'object') return row;
  const out = {};
  for (const [k, v] of Object.entries(row)) {
    if (JSON_COLUMNS.has(k) && typeof v === 'string') {
      try {
        out[k] = JSON.parse(v);
      } catch {
        out[k] = v;
      }
    } else if (BOOL_COLUMNS.has(k) && (v === 0 || v === 1)) {
      out[k] = Boolean(v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

export function createLocalDbPool(dbPath = defaultDbPath) {
  mkdirSync(dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.function('pg_now', () => new Date().toISOString());
  db.function('pg_add_ms', (ms) => new Date(Date.now() + Number(ms || 0)).toISOString());
  db.function('pg_add_hours', (hrs) => new Date(Date.now() + Number(hrs || 0) * 3_600_000).toISOString());
  db.function('pg_from_ms', (ms) => new Date(Number(ms || Date.now())).toISOString());
  initSchema(db);

  return {
    isLocal: true,
    async query(rawSql, params = []) {
      const sql = translateSql(rawSql);
      const bound = (params || []).map(normalizeParam);
      const stmt = db.prepare(sql);
      const hasResult = /^\s*(SELECT|WITH)\b/i.test(sql) || /\bRETURNING\b/i.test(sql);
      if (hasResult) {
        const rows = stmt.all(...bound).map(normalizeRow);
        return { rows, rowCount: rows.length };
      }
      const info = stmt.run(...bound);
      return { rows: [], rowCount: Number(info.changes || 0) };
    },
    async end() {
      db.close();
    },
  };
}
