import pg from 'pg';

const { Pool } = pg;

const databaseUrl = process.env.DATABASE_URL;
const sslDisabled = process.env.PGSSLMODE === 'disable';

export const pool = databaseUrl
  ? new Pool({
    connectionString: databaseUrl,
    ssl: sslDisabled ? false : { rejectUnauthorized: true },
    max: Number(process.env.PGPOOL_MAX) || (process.env.VERCEL ? 2 : 10),
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  })
  : null;

if (pool) {
  pool.on('error', (error) => {
    console.error('Unexpected PostgreSQL pool error.', error);
  });
}

