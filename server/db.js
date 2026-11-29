import pg from 'pg';

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL must be configured before starting the API.');
}

const sslDisabled = process.env.PGSSLMODE === 'disable';
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: sslDisabled ? false : { rejectUnauthorized: true },
  max: Number(process.env.PGPOOL_MAX) || (process.env.VERCEL ? 2 : 10),
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
});

pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error.', error);
});
