import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import app from './app.js';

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

test('missing frontend assets return 404 instead of the app HTML', async (t) => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));

  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}/assets/missing-file.js`);
  assert.equal(response.status, 404);
  assert.notEqual(response.headers.get('content-type')?.split(';')[0], 'text/html');
  assert.equal(response.headers.get('cache-control'), 'no-store');
});

test('native app CORS allows credentialed requests only from registered WebView origins', async (t) => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));

  const { port } = server.address();
  const nativeResponse = await fetch(`http://127.0.0.1:${port}/api/auth/csrf`, {
    method: 'OPTIONS',
    headers: {
      Origin: 'https://localhost',
      'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': 'content-type,x-csrf-token',
    },
  });
  assert.equal(nativeResponse.status, 204);
  assert.equal(nativeResponse.headers.get('access-control-allow-origin'), 'https://localhost');
  assert.equal(nativeResponse.headers.get('access-control-allow-credentials'), 'true');

  const untrustedResponse = await fetch(`http://127.0.0.1:${port}/api/auth/csrf`, {
    method: 'OPTIONS',
    headers: { Origin: 'https://attacker.example' },
  });
  assert.equal(untrustedResponse.headers.get('access-control-allow-origin'), null);
});
