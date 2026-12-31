import pg from 'pg';
import { createLocalDbPool } from './local-db.js';

const { Pool } = pg;

const configuredDatabaseUrl = process.env.DATABASE_URL?.trim() || '';
const isTemplateDatabaseUrl = /(?:change-me|replace-me|your[-_ ]?(?:user|password|host)|example\.com)/i.test(configuredDatabaseUrl);
const databaseUrl = isTemplateDatabaseUrl ? '' : configuredDatabaseUrl;
const sslDisabled = process.env.PGSSLMODE === 'disable';
const allowLocalFallback = !databaseUrl && process.env.NODE_ENV !== 'production';

export const isLocalDb = allowLocalFallback;

export const pool = databaseUrl
  ? new Pool({
    connectionString: databaseUrl,
    ssl: sslDisabled ? false : { rejectUnauthorized: true },
    max: Number(process.env.PGPOOL_MAX) || 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  })
  : allowLocalFallback
    ? createLocalDbPool()
    : null;

if (pool && !isLocalDb) {
  pool.on('error', (error) => {
    console.error('Unexpected PostgreSQL pool error.', error);
  });
}
