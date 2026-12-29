import test from 'node:test';
import assert from 'node:assert/strict';
import { parseNativeAuthCallback } from './nativeAuth.js';

test('parses a FITBODY native OAuth handoff ticket', () => {
  assert.deepEqual(
    parseNativeAuthCallback('com.fitbody.app://auth/callback?ticket=0123456789abcdef0123456789abcdef'),
    { ticket: '0123456789abcdef0123456789abcdef' },
  );
});

test('parses native OAuth cancellation or failure without a ticket', () => {
  assert.deepEqual(
    parseNativeAuthCallback('com.fitbody.app://auth/callback?auth=google-error'),
    { error: 'google-error' },
  );
});

test('rejects web URLs, wrong callback paths, and ambiguous tickets', () => {
  assert.equal(parseNativeAuthCallback('https://fitbodyapp.vercel.app/auth/callback?ticket=0123456789abcdef0123456789abcdef'), null);
  assert.equal(parseNativeAuthCallback('com.fitbody.app://other/callback?ticket=0123456789abcdef0123456789abcdef'), null);
  assert.deepEqual(
    parseNativeAuthCallback('com.fitbody.app://auth/callback?ticket=0123456789abcdef0123456789abcdef&ticket=abcdef0123456789abcdef0123456789'),
    { error: 'invalid-callback' },
  );
});
