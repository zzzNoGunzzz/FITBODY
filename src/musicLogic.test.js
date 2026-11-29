import test from 'node:test';
import assert from 'node:assert/strict';
import { formatAudioTime, getNextTrackIndex, getPrevTrackIndex } from './musicLogic.js';

test('getNextTrackIndex rotates circularly across 4 tracks in rotate-all mode', () => {
  assert.equal(getNextTrackIndex(0, 4, 'rotate-all'), 1);
  assert.equal(getNextTrackIndex(1, 4, 'rotate-all'), 2);
  assert.equal(getNextTrackIndex(2, 4, 'rotate-all'), 3);
  assert.equal(getNextTrackIndex(3, 4, 'rotate-all'), 0);
});

test('getNextTrackIndex supports repeat-one and shuffle modes', () => {
  assert.equal(getNextTrackIndex(2, 4, 'repeat-one'), 2);
  const shuffled = getNextTrackIndex(1, 4, 'shuffle', () => 0);
  assert.notEqual(shuffled, 1);
  assert.equal(shuffled, 2);
});

test('getPrevTrackIndex wraps circularly from track 0 to track 3', () => {
  assert.equal(getPrevTrackIndex(0, 4), 3);
  assert.equal(getPrevTrackIndex(2, 4), 1);
});

test('formatAudioTime formats seconds as m:ss', () => {
  assert.equal(formatAudioTime(0), '0:00');
  assert.equal(formatAudioTime(127), '2:07');
  assert.equal(formatAudioTime(-5), '0:00');
});
