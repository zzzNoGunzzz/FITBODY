import test from 'node:test';
import assert from 'node:assert/strict';
import { verifyFirebaseRequest } from './firebase-admin.js';

function requestWithToken(token) {
  return { headers: { authorization: `Bearer ${token}` } };
}

async function withRestAuth(fetchStub, run) {
  const previous = {
    fetch: globalThis.fetch,
    apiKey: process.env.FIREBASE_WEB_API_KEY,
    credentials: process.env.GOOGLE_APPLICATION_CREDENTIALS,
    cloudRun: process.env.K_SERVICE,
    appEngine: process.env.GAE_APPLICATION,
    gceMetadata: process.env.GCE_METADATA_HOST,
  };
  globalThis.fetch = fetchStub;
  process.env.FIREBASE_WEB_API_KEY = 'public-test-key';
  delete process.env.GOOGLE_APPLICATION_CREDENTIALS;
  delete process.env.K_SERVICE;
  delete process.env.GAE_APPLICATION;
  delete process.env.GCE_METADATA_HOST;
  try {
    await run();
  } finally {
    globalThis.fetch = previous.fetch;
    if (previous.apiKey === undefined) delete process.env.FIREBASE_WEB_API_KEY;
    else process.env.FIREBASE_WEB_API_KEY = previous.apiKey;
    for (const [name, value] of [
      ['GOOGLE_APPLICATION_CREDENTIALS', previous.credentials],
      ['K_SERVICE', previous.cloudRun],
      ['GAE_APPLICATION', previous.appEngine],
      ['GCE_METADATA_HOST', previous.gceMetadata],
    ]) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
}

test('Firebase Auth REST fallback returns the verified account identity', async () => {
  await withRestAuth(async (url, options) => {
    assert.match(url, /accounts:lookup\?key=public-test-key$/);
    assert.equal(options.method, 'POST');
    assert.deepEqual(JSON.parse(options.body), { idToken: 'valid.test.token' });
    return {
      ok: true,
      json: async () => ({ users: [{ localId: 'firebase-uid', email: 'member@example.com', emailVerified: true, displayName: 'Member' }] }),
    };
  }, async () => {
    const identity = await verifyFirebaseRequest(requestWithToken('valid.test.token'));
    assert.deepEqual(identity, {
      uid: 'firebase-uid',
      email: 'member@example.com',
      email_verified: true,
      name: 'Member',
      picture: '',
    });
  });
});

test('Firebase Auth REST fallback rejects invalid and disabled accounts', async () => {
  await withRestAuth(async () => ({
    ok: true,
    json: async () => ({ users: [{ localId: 'disabled-uid', email: 'member@example.com', emailVerified: true, disabled: true }] }),
  }), async () => {
    await assert.rejects(verifyFirebaseRequest(requestWithToken('disabled.test.token')), (error) => {
      assert.equal(error.status, 401);
      assert.equal(error.code, 'invalid_firebase_token');
      return true;
    });
  });
});

test('Firebase Auth REST fallback reports upstream outages as unavailable', async () => {
  await withRestAuth(async () => { throw new Error('upstream unavailable'); }, async () => {
    await assert.rejects(verifyFirebaseRequest(requestWithToken('valid.test.token')), (error) => {
      assert.equal(error.status, 503);
      assert.equal(error.code, 'firebase/token-verification-unavailable');
      return true;
    });
  });
});
