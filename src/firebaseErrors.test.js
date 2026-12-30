import test from 'node:test';
import assert from 'node:assert/strict';
import { getFirebaseAuthMessage, isDuplicateFirebaseEmail } from './firebaseErrors.js';

test('Firebase errors produce clear Vietnamese messages', () => {
  assert.match(getFirebaseAuthMessage({ code: 'auth/invalid-email' }), /email không hợp lệ/i);
  assert.match(getFirebaseAuthMessage({ code: 'auth/wrong-password' }), /Email hoặc mật khẩu không đúng/i);
  assert.match(getFirebaseAuthMessage({ code: 'auth/network-request-failed' }), /mạng/i);
  assert.match(getFirebaseAuthMessage({ code: 'auth/operation-not-allowed' }), /Firebase Console/i);
});

test('duplicate registration is identified without exposing account details', () => {
  assert.equal(isDuplicateFirebaseEmail({ code: 'auth/email-already-in-use' }), true);
  assert.equal(getFirebaseAuthMessage({ code: 'auth/email-already-in-use' }), 'Email này đã được đăng ký. Hãy đăng nhập hoặc dùng chức năng quên mật khẩu.');
  assert.equal(isDuplicateFirebaseEmail({ code: 'auth/network-request-failed' }), false);
});
