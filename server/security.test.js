import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { appOrigin } from './config.js';

process.env.AUTH_ENCRYPTION_KEY = randomBytes(32).toString('base64');
const security = await import('./security.js');

test('app origin is configured explicitly and has a local development default', () => {
  const previous = process.env.APP_ORIGIN;
  delete process.env.APP_ORIGIN;
  assert.equal(appOrigin(), 'http://localhost:5173');
  process.env.APP_ORIGIN = 'https://fitbody.example.com/some/path';
  assert.equal(appOrigin(), 'https://fitbody.example.com');
  if (previous === undefined) delete process.env.APP_ORIGIN;
  else process.env.APP_ORIGIN = previous;
});

function responseStub() {
  return {
    statusCode: 200,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

test('Firebase bearer token hashes are deterministic and one way', () => {
  const token = security.randomToken();
  const hash = security.tokenHash(token);
  assert.notEqual(hash, token);
  assert.equal(hash, security.tokenHash(token));
  assert.equal(hash.length, 64);
});

test('origin guard rejects untrusted browser writes', () => {
  const response = responseStub();
  security.csrfProtection(
    { get: (name) => name === 'origin' ? 'https://attacker.example' : undefined },
    response,
    () => assert.fail('Untrusted origin must be rejected'),
  );
  assert.equal(response.statusCode, 403);
});

test('origin guard allows registered Capacitor requests without a CSRF cookie', () => {
  const response = responseStub();
  let continued = false;
  security.csrfProtection(
    { get: (name) => name === 'origin' ? 'capacitor://localhost' : undefined },
    response,
    () => { continued = true; },
  );
  assert.equal(continued, true);
});

test('malformed cookies are treated as absent', () => {
  assert.equal(security.readCookie({ headers: { cookie: 'fitbody.sid=%' } }, 'fitbody.sid'), '');
});

test('TOTP secrets encrypt and decrypt, and ciphertext tampering is detected', () => {
  const secret = 'JBSWY3DPEHPK3PXP';
  const encrypted = security.encryptSecret(secret);
  assert.notEqual(encrypted, secret);
  assert.equal(security.decryptSecret(encrypted), secret);
  const [iv, tag, data] = encrypted.split('.');
  const alteredTag = `${tag[0] === 'A' ? 'B' : 'A'}${tag.slice(1)}`;
  assert.throws(() => security.decryptSecret(`${iv}.${alteredTag}.${data}`));
});
