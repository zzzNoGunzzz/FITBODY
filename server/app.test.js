import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

test('production app starts without SMTP configuration', () => {
  const env = {
    ...process.env,
    NODE_ENV: 'production',
    VERCEL_ENV: 'production',
    DATABASE_URL: 'postgresql://test:test@127.0.0.1:5432/fitbody',
    AUTH_ENCRYPTION_KEY: randomBytes(32).toString('base64'),
    APP_ORIGIN: 'https://fitbodyapp.vercel.app',
  };
  for (const name of ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM']) {
    delete env[name];
  }

  const result = spawnSync(
    process.execPath,
    ['--input-type=module', '-e', 'await import("./app.js")'],
    {
      cwd: path.dirname(fileURLToPath(import.meta.url)),
      env,
      encoding: 'utf8',
    },
  );

  assert.equal(result.status, 0, result.stderr || String(result.error || ''));
});

test('app starts without optional API environment variables', () => {
  const env = { ...process.env, NODE_ENV: 'production', VERCEL_ENV: 'production' };
  delete env.DATABASE_URL;
  delete env.AUTH_ENCRYPTION_KEY;
  delete env.APP_ORIGIN;

  const result = spawnSync(
    process.execPath,
    ['--input-type=module', '-e', 'await import("./app.js")'],
    {
      cwd: path.dirname(fileURLToPath(import.meta.url)),
      env,
      encoding: 'utf8',
    },
  );

  assert.equal(result.status, 0, result.stderr || String(result.error || ''));
});
