import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { appOrigin } from './config.js';

process.env.DATABASE_URL = 'postgresql://test:test@127.0.0.1:5432/fitbody';
process.env.AUTH_ENCRYPTION_KEY = randomBytes(32).toString('base64');

const security = await import('./security.js');

test('preview deployments use their deployment-specific origin', () => {
  const previous = {
    appOrigin: process.env.APP_ORIGIN,
    vercelEnv: process.env.VERCEL_ENV,
    vercelUrl: process.env.VERCEL_URL,
  };
  process.env.APP_ORIGIN = 'https://fitbody.example.com';
  process.env.VERCEL_ENV = 'preview';
  process.env.VERCEL_URL = 'fitbody-preview.vercel.app';
  try {
    assert.equal(appOrigin(), 'https://fitbody-preview.vercel.app');
  } finally {
    if (previous.appOrigin === undefined) delete process.env.APP_ORIGIN;
    else process.env.APP_ORIGIN = previous.appOrigin;
    if (previous.vercelEnv === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = previous.vercelEnv;
    if (previous.vercelUrl === undefined) delete process.env.VERCEL_URL;
    else process.env.VERCEL_URL = previous.vercelUrl;
  }
});

function responseStub() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test('session tokens are stored as deterministic one-way hashes', () => {
  const token = security.randomToken();
  const hash = security.tokenHash(token);
  assert.notEqual(hash, token);
  assert.equal(hash, security.tokenHash(token));
  assert.equal(hash.length, 64);
});

test('double-submit CSRF requires matching cookie and header', () => {
  const token = security.randomToken();
  const response = responseStub();
  let continued = false;
  security.csrfProtection(
    { headers: { cookie: `fitbody.csrf=${token}` }, get: (name) => name === 'x-csrf-token' ? token : undefined },
    response,
    () => { continued = true; },
  );
  assert.equal(continued, true);

  const rejectedResponse = responseStub();
  security.csrfProtection(
    { headers: { cookie: `fitbody.csrf=${token}` }, get: () => 'different-token' },
    rejectedResponse,
    () => assert.fail('Mismatched CSRF token must be rejected'),
  );
  assert.equal(rejectedResponse.statusCode, 403);
});

test('malformed cookies are treated as absent', () => {
  assert.equal(
    security.readCookie({ headers: { cookie: 'fitbody.csrf=%' } }, 'fitbody.csrf'),
    '',
  );
});

test('CSRF rejects untrusted request origins', () => {
  const token = security.randomToken();
  const response = responseStub();
  security.csrfProtection(
    {
      headers: { cookie: `fitbody.csrf=${token}` },
      get(name) {
        return name === 'origin' ? 'https://attacker.example' : token;
      },
    },
    response,
    () => assert.fail('Untrusted origin must be rejected'),
  );
  assert.equal(response.statusCode, 403);
});

test('CSRF accepts the registered Capacitor iOS origin', () => {
  const token = security.randomToken();
  const response = responseStub();
  let continued = false;
  security.csrfProtection(
    {
      headers: { cookie: `fitbody.csrf=${token}` },
      get(name) {
        if (name === 'origin') return 'capacitor://localhost';
        if (name === 'x-csrf-token') return token;
        return undefined;
      },
    },
    response,
    () => { continued = true; },
  );
  assert.equal(continued, true);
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
