import test from 'node:test';
import assert from 'node:assert/strict';
import { apiRequest } from './api.js';

test('malformed CSRF cookies are refreshed before authenticated API requests', async () => {
  const previousDocument = Object.getOwnPropertyDescriptor(globalThis, 'document');
  const previousFetch = globalThis.fetch;
  const csrfToken = 'a'.repeat(43);
  const requests = [];
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: { cookie: 'fitbody.csrf=%' },
  });
  globalThis.fetch = async (url, options) => {
    requests.push({ url, options });
    if (url === '/api/auth/csrf') {
      return new Response(JSON.stringify({ csrfToken }), {
        headers: { 'content-type': 'application/json' },
      });
    }
    return new Response('{}', {
      headers: { 'content-type': 'application/json' },
    });
  };

  try {
    await apiRequest('/auth/logout', { method: 'POST', body: {} });
    assert.equal(requests[0].url, '/api/auth/csrf');
    assert.equal(requests[0].options.credentials, 'include');
    assert.equal(requests[1].options.headers.get('X-CSRF-Token'), csrfToken);
    assert.equal(requests[1].options.credentials, 'include');
  } finally {
    globalThis.fetch = previousFetch;
    if (previousDocument) {
      Object.defineProperty(globalThis, 'document', previousDocument);
    } else {
      delete globalThis.document;
    }
  }
});
