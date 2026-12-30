import test from 'node:test';
import assert from 'node:assert/strict';
import { validateFirebasePassword } from './firebasePassword.js';

test('Firebase passwords accept the configured inclusive length range', () => {
  assert.equal(validateFirebasePassword('a'.repeat(12)), 'a'.repeat(12));
  assert.equal(validateFirebasePassword('b'.repeat(128)), 'b'.repeat(128));
});

test('Firebase passwords outside the configured range are rejected', () => {
  assert.throws(() => validateFirebasePassword('a'.repeat(11)), /Mật khẩu cần có từ 12 đến 128 ký tự/);
  assert.throws(() => validateFirebasePassword('a'.repeat(129)), /Mật khẩu cần có từ 12 đến 128 ký tự/);
  assert.throws(() => validateFirebasePassword(null), /Mật khẩu cần có từ 12 đến 128 ký tự/);
});
