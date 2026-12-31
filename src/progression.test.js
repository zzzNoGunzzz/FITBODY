import test from 'node:test';
import assert from 'node:assert/strict';
import { getProgression } from './progression.js';

function session(id, completedAt, overrides = {}) {
  return {
    id,
    status: 'completed',
    completedAt,
    durationMinutes: 20,
    exercises: [{ name: 'Push-up' }, { name: 'Squat' }],
    ...overrides,
  };
}

test('progression ignores active, incomplete, and invalid session records', () => {
  const result = getProgression([
    session('done', '2026-12-01T10:00:00Z'),
    session('active', '2026-12-02T10:00:00Z', { status: 'incomplete' }),
    session('bad-date', 'not-a-date'),
    null,
  ]);

  assert.equal(result.completedSessions, 1);
  assert.equal(result.totalMinutes, 20);
  assert.equal(result.totalXp, 110);
});

test('duplicate session IDs cannot award XP or achievements twice', () => {
  const first = session('same', '2026-12-01T10:00:00Z');
  const second = session('same', '2026-12-01T10:00:00Z', { durationMinutes: 50 });
  const result = getProgression([first, second]);

  assert.equal(result.completedSessions, 1);
  assert.equal(result.totalXp, 110);
  assert.equal(result.totalMinutes, 20);
});

test('level and XP are deterministic from unique completed session records', () => {
  const history = Array.from({ length: 5 }, (_, index) => session(`workout-${index}`, `2026-11-${String(index + 1).padStart(2, '0')}T10:00:00Z`));
  const result = getProgression(history);

  assert.equal(result.totalXp, 550);
  assert.equal(result.level, 2);
  assert.equal(result.xpIntoLevel, 50);
  assert.equal(result.xpRemaining, 450);
  assert.equal(result.achievements.find((item) => item.id === 'five-workouts')?.unlocked, true);
});

test('streak and weekly achievements use recorded completion dates', () => {
  const result = getProgression([
    session('monday', '2026-12-07T10:00:00Z'),
    session('monday-later', '2026-12-07T18:00:00Z'),
    session('tuesday', '2026-12-08T10:00:00Z'),
    session('wednesday', '2026-12-09T10:00:00Z'),
    session('thursday', '2026-12-10T10:00:00Z'),
    session('next-week', '2026-12-14T10:00:00Z'),
  ]);

  assert.equal(result.bestStreak, 4);
  assert.equal(result.bestWeek, 5);
  assert.equal(result.achievements.find((item) => item.id === 'three-day-streak')?.unlocked, true);
  assert.equal(result.achievements.find((item) => item.id === 'four-workouts')?.unlocked, true);
});

