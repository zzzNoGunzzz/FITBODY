import test from 'node:test';
import assert from 'node:assert/strict';
import app from './app.js';

test('protected account and FitWorld routes reject requests without a Firebase ID token', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve()))));

  const { port } = server.address();
  for (const path of ['/api/auth/me', '/api/account-data', '/api/fitworld/profile']) {
    const response = await fetch(`http://127.0.0.1:${port}${path}`);
    assert.equal(response.status, 401, `${path} must reject unauthenticated access`);
    assert.equal((await response.json()).code, 'auth_required');
  }
});
