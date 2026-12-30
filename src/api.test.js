import test from 'node:test';
import assert from 'node:assert/strict';
import { createApiRequest } from './api.js';

test('API requests send the Firebase ID token and retain the MFA cookie', async () => {
  let request;
  const apiRequest = createApiRequest({
    getIdToken: async () => 'firebase.id.token',
    isNative: () => false,
    fetchImpl: async (url, options) => {
      request = { url, options };
      return new Response(JSON.stringify({ ok: true }), {
        headers: { 'content-type': 'application/json' },
      });
    },
  });

  await apiRequest('/auth/me', { method: 'POST', body: { email: 'member@example.com' } });
  assert.equal(request.url, '/api/auth/me');
  assert.equal(request.options.headers.get('Authorization'), 'Bearer firebase.id.token');
  assert.equal(request.options.headers.get('Content-Type'), 'application/json');
  assert.equal(request.options.credentials, 'include');
  assert.equal(request.options.body, JSON.stringify({ email: 'member@example.com' }));
});

test('API errors preserve Firebase backend error codes', async () => {
  const apiRequest = createApiRequest({
    getIdToken: async () => 'firebase.id.token',
    fetchImpl: async () => new Response(JSON.stringify({ code: 'email_not_verified', error: 'Verify your email.' }), {
      status: 403,
      headers: { 'content-type': 'application/json' },
    }),
  });
  await assert.rejects(apiRequest('/auth/me'), (error) => {
    assert.equal(error.code, 'email_not_verified');
    assert.equal(error.status, 403);
    return true;
  });
});

test('native API calls fail clearly when the backend origin is missing', async () => {
  const apiRequest = createApiRequest({ isNative: () => true, baseUrl: '', getIdToken: async () => 'unused' });
  await assert.rejects(apiRequest('/auth/me'), /backend FITBODY/);
});
