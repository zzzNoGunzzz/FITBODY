import test from 'node:test';
import assert from 'node:assert/strict';
import { FREE_MEMBERSHIP, getEffectiveMembership } from './firebaseAccount.js';

test('a missing or invalid membership resolves safely to the free plan', () => {
  assert.equal(getEffectiveMembership(null), FREE_MEMBERSHIP);
  assert.equal(getEffectiveMembership({ tier: 'ADMIN' }).tier, 'REGULAR');
  assert.equal(getEffectiveMembership({ tier: 'PRO' }).tier, 'PRO');
});

test('expired paid membership is displayed as free while retaining expiry details', () => {
  const expiresAt = new Date(Date.now() - 60_000);
  const membership = { tier: 'ULTRA', status: 'active', expiresAt };
  const effective = getEffectiveMembership(membership);
  assert.equal(effective.tier, 'REGULAR');
  assert.equal(effective.status, 'expired');
  assert.equal(effective.expiresAt, expiresAt);
});

test('valid paid membership remains unchanged', () => {
  const membership = { tier: 'PRO', status: 'active', expiresAt: new Date(Date.now() + 60_000) };
  assert.equal(getEffectiveMembership(membership), membership);
});
