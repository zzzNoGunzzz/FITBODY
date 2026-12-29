import test from 'node:test';
import assert from 'node:assert/strict';
import {
  consumeNativeAuthHandoff,
  isValidNativeAuthTicket,
} from './native-auth-handoff.js';

test('native handoff accepts only well-formed tickets', () => {
  assert.equal(isValidNativeAuthTicket('0123456789abcdef0123456789abcdef'), true);
  assert.equal(isValidNativeAuthTicket('short'), false);
  assert.equal(isValidNativeAuthTicket('bad ticket '.repeat(4)), false);
});

test('native handoff accepts a valid ticket', async () => {
  const pool = {
    async query() {
      return {
        rowCount: 1,
        rows: [{ user_id: 'user-1', requires_two_factor: false }],
      };
    },
  };
  assert.deepEqual(
    await consumeNativeAuthHandoff(pool, 'hash-1'),
    { user_id: 'user-1', requires_two_factor: false },
  );
});

test('native handoff rejects expired or nonexistent tickets', async () => {
  const pool = {
    async query() {
      return { rowCount: 0, rows: [] };
    },
  };
  assert.equal(await consumeNativeAuthHandoff(pool, 'expired-hash'), null);
  assert.equal(await consumeNativeAuthHandoff(pool, 'missing-hash'), null);
});

test('native handoff rejects a ticket after it has already been used', async () => {
  let used = false;
  const pool = {
    async query() {
      if (used) return { rowCount: 0, rows: [] };
      used = true;
      return {
        rowCount: 1,
        rows: [{ user_id: 'user-1', requires_two_factor: false }],
      };
    },
  };
  assert.equal((await consumeNativeAuthHandoff(pool, 'used-hash'))?.user_id, 'user-1');
  assert.equal(await consumeNativeAuthHandoff(pool, 'used-hash'), null);
});

test('native handoff allows only one of two concurrent exchanges', async () => {
  let used = false;
  const pool = {
    async query() {
      if (used) return { rowCount: 0, rows: [] };
      used = true;
      return {
        rowCount: 1,
        rows: [{ user_id: 'user-1', requires_two_factor: true }],
      };
    },
  };
  const results = await Promise.all([
    consumeNativeAuthHandoff(pool, 'concurrent-hash'),
    consumeNativeAuthHandoff(pool, 'concurrent-hash'),
  ]);
  assert.equal(results.filter(Boolean).length, 1);
  assert.equal(results.find(Boolean)?.requires_two_factor, true);
});
