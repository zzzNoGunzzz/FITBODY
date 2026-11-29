import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pool } from './db.js';

try {
  const migration = await readFile(
    fileURLToPath(new URL('./migrations/001_initial.sql', import.meta.url)),
    'utf8',
  );
  await pool.query(migration);
  console.info('FITBODY database migration completed.');
} catch (error) {
  console.error('FITBODY database migration failed.', error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
