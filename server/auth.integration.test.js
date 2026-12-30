import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createLocalDbPool } from './local-db.js';

test('local-db + full auth register -> login -> session -> account-data -> logout works end-to-end', async (t) => {
  const dir = mkdtempSync(path.join(tmpdir(), 'fitbody-auth-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));

  // Verify local-db pool directly first
  const localPool = createLocalDbPool(path.join(dir, 'test.sqlite'));
  t.after(() => localPool.end());
  const ping = await localPool.query('SELECT 1 AS ok');
  assert.equal(ping.rows[0].ok, 1);

  // Spin up real Express app (without DATABASE_URL -> uses local SQLite dev DB)
  const { default: app } = await import('./app.js');
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => new Promise((resolve, reject) => server.close((e) => (e ? reject(e) : resolve()))));

  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  const jar = new Map();

  function absorbCookies(res) {
    const setCookies = res.headers.getSetCookie?.() || [];
    for (const raw of setCookies) {
      const pair = raw.split(';')[0];
      const eq = pair.indexOf('=');
      if (eq > 0) {
        const k = pair.slice(0, eq).trim();
        const v = pair.slice(eq + 1).trim();
        if (v) jar.set(k, v);
        else jar.delete(k);
      }
    }
  }

  function cookieHeader() {
    return [...jar.entries()].map(([k, v]) => `${k}=${v}`).join('; ');
  }

  // 1. Health check
  const health = await fetch(`${base}/api/health`);
  assert.equal(health.status, 200);
  const healthJson = await health.json();
  assert.equal(healthJson.status, 'ok');

  // 2. CSRF token
  const csrfRes = await fetch(`${base}/api/auth/csrf`);
  absorbCookies(csrfRes);
  const { csrfToken } = await csrfRes.json();
  assert.ok(csrfToken && csrfToken.length >= 32);

  // 3. Register
  const email = `user.${Date.now()}@fitbody.local`;
  const password = 'SuperStrongPassword123!';
  const regRes = await fetch(`${base}/api/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': csrfToken,
      Cookie: cookieHeader(),
    },
    body: JSON.stringify({ name: 'Minh Quân', email, phone: '0901234567', password }),
  });
  absorbCookies(regRes);
  assert.equal(regRes.status, 201);

  // 4. Login
  const loginRes = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': csrfToken,
      Cookie: cookieHeader(),
    },
    body: JSON.stringify({ email, password }),
  });
  absorbCookies(loginRes);
  assert.equal(loginRes.status, 200);
  const loginJson = await loginRes.json();
  assert.equal(loginJson.user.email, email);
  assert.equal(loginJson.user.name, 'Minh Quân');

  // 5. /api/auth/me with session cookie
  const meRes = await fetch(`${base}/api/auth/me`, {
    headers: { Cookie: cookieHeader() },
  });
  assert.equal(meRes.status, 200);
  const meJson = await meRes.json();
  assert.equal(meJson.user.email, email);

  // 6. Save & reload account-data (need latest CSRF from login cookie)
  const latestCsrf = decodeURIComponent(jar.get('fitbody.csrf') || csrfToken);
  const putRes = await fetch(`${base}/api/account-data`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': latestCsrf,
      Cookie: cookieHeader(),
    },
    body: JSON.stringify({ saved: [{ name: 'Squat cơ bản' }], history: [], activeSession: null }),
  });
  assert.equal(putRes.status, 200);

  const getRes = await fetch(`${base}/api/account-data`, {
    headers: { Cookie: cookieHeader() },
  });
  const getJson = await getRes.json();
  assert.equal(getJson.hasData, true);
  assert.equal(getJson.data.saved[0].name, 'Squat cơ bản');

  // 7. FitWorld profile auto-creation
  const fwRes = await fetch(`${base}/api/fitworld/profile`, {
    headers: { Cookie: cookieHeader() },
  });
  assert.equal(fwRes.status, 200);
  const fwJson = await fwRes.json();
  assert.equal(fwJson.profile.displayName, 'Minh Quân');

  // 8. Logout
  const logoutRes = await fetch(`${base}/api/auth/logout`, {
    method: 'POST',
    headers: {
      'X-CSRF-Token': latestCsrf,
      Cookie: cookieHeader(),
    },
  });
  absorbCookies(logoutRes);
  assert.equal(logoutRes.status, 200);

  const meAfter = await fetch(`${base}/api/auth/me`, {
    headers: { Cookie: cookieHeader() },
  });
  const meAfterJson = await meAfter.json();
  assert.equal(meAfterJson.user, null);
});
