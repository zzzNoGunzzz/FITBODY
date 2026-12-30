import test from 'node:test';
import assert from 'node:assert/strict';
import { getMembershipThemeId, getMembershipTokens } from './membershipTheme.js';

test('membership palettes resolve known tiers and default safely', () => {
  assert.equal(getMembershipThemeId({ tier: 'PRO' }), 'pro');
  assert.equal(getMembershipThemeId('ultra'), 'ultra');
  assert.equal(getMembershipThemeId(null), 'regular');
  assert.equal(getMembershipThemeId('unknown'), 'regular');
  assert.equal(getMembershipTokens('ultra')['--theme-primary'], '#D6AD58');
});
