import 'dotenv/config';
import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { pool } from './db.js';

const migrationsDir = fileURLToPath(new URL('./migrations', import.meta.url));

try {
  const files = (await readdir(migrationsDir))
    .filter((file) => file.endsWith('.sql'))
    .sort();
  for (const file of files) {
    const sql = await readFile(path.join(migrationsDir, file), 'utf8');
    await pool.query(sql);
    console.info(`[migrate] Applied ${file}`);
  }
  console.info('FITBODY database migration completed.');
} catch (error) {
  console.error('FITBODY database migration failed.', error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
