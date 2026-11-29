import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceRep,
  completeCurrentSet,
  formatExerciseSets,
  getExercisePlan,
  normalizeWorkoutProgress,
  rotateExercise,
  undoRep,
  updateExerciseTarget,
} from './workoutLogic.js';

const SAMPLE_EXERCISES = [
  { name: 'Chống đẩy cơ bản', sets: '2 hiệp × 3 lần' },
  { name: 'Squat cơ bản', sets: '2 hiệp × 2 lần' },
  { name: 'Plank cơ bản', sets: '1 hiệp × 30–45 giây' },
];

test('getExercisePlan and formatExerciseSets handle reps, holds, and custom overrides', () => {
  const pushupPlan = getExercisePlan(SAMPLE_EXERCISES[0]);
  assert.deepEqual({ sets: pushupPlan.sets, count: pushupPlan.count, unit: pushupPlan.unit }, {
    sets: 2,
    count: 3,
    unit: 'lần',
  });

  const plankPlan = getExercisePlan(SAMPLE_EXERCISES[2]);
  assert.equal(plankPlan.unit, 'giây');
  assert.equal(plankPlan.isHold, true);
  assert.equal(plankPlan.count, 30);

  assert.equal(formatExerciseSets(SAMPLE_EXERCISES[2], { sets: 3, count: 45 }), '3 hiệp × 45 giây');
});

test('advanceRep counts rep-by-rep and advances sequentially through sets and exercises', () => {
  let state = normalizeWorkoutProgress(null, SAMPLE_EXERCISES);
  assert.equal(state.exerciseIndex, 0);
  assert.equal(state.items[0].repCount, 0);

  state = advanceRep(state, { rotateMode: 'sequential' });
  assert.equal(state.items[0].repCount, 1);
  assert.equal(state.items[0].completedSets, 0);

  state = advanceRep(state, { rotateMode: 'sequential' });
  assert.equal(state.items[0].repCount, 2);

  // 3rd rep completes set 1 of exercise 0
  state = advanceRep(state, { rotateMode: 'sequential' });
  assert.equal(state.items[0].completedSets, 1);
  assert.equal(state.items[0].repCount, 0);
  assert.equal(state.exerciseIndex, 0);

  // Complete set 2 of exercise 0 -> moves to exercise 1
  state = completeCurrentSet(state, { rotateMode: 'sequential' });
  assert.equal(state.items[0].completedSets, 2);
  assert.equal(state.exerciseIndex, 1);
  assert.equal(state.totalRepsLogged, 6);
});

test('advanceRep in circuit mode rotates between exercises after each set and supports loop mode', () => {
  const twoExercises = SAMPLE_EXERCISES.slice(0, 2);
  let state = normalizeWorkoutProgress(null, twoExercises);

  // Finish set 1 of exercise 0 -> rotates to exercise 1
  state = completeCurrentSet(state, { rotateMode: 'circuit', loopEnabled: true });
  assert.equal(state.exerciseIndex, 1);
  assert.equal(state.items[0].completedSets, 1);

  // Finish set 1 of exercise 1 -> rotates back to exercise 0
  state = completeCurrentSet(state, { rotateMode: 'circuit', loopEnabled: true });
  assert.equal(state.exerciseIndex, 0);
  assert.equal(state.items[1].completedSets, 1);

  // Finish set 2 of exercise 0 -> rotates to exercise 1
  state = completeCurrentSet(state, { rotateMode: 'circuit', loopEnabled: true });
  assert.equal(state.exerciseIndex, 1);

  // Finish set 2 of exercise 1 with loopEnabled -> starts round 2 and resets sets
  state = completeCurrentSet(state, { rotateMode: 'circuit', loopEnabled: true });
  assert.equal(state.round, 2);
  assert.equal(state.phase, 'active');
  assert.equal(state.exerciseIndex, 0);
  assert.equal(state.items[0].completedSets, 0);
  assert.equal(state.items[1].completedSets, 0);
});

test('rotateExercise wraps circularly and preserves per-exercise rep progress', () => {
  let state = normalizeWorkoutProgress(null, SAMPLE_EXERCISES);
  state = advanceRep(state);
  assert.equal(state.items[0].repCount, 1);

  state = rotateExercise(state, 'prev');
  assert.equal(state.exerciseIndex, 2);

  state = rotateExercise(state, 'next');
  assert.equal(state.exerciseIndex, 0);
  assert.equal(state.items[0].repCount, 1);
});

test('undoRep and updateExerciseTarget adjust counts safely', () => {
  let state = normalizeWorkoutProgress(null, SAMPLE_EXERCISES);
  state = advanceRep(state);
  state = advanceRep(state);
  state = undoRep(state);
  assert.equal(state.items[0].repCount, 1);

  state = updateExerciseTarget(state, 0, { targetSets: 4, targetCount: 15 });
  assert.equal(state.items[0].targetSets, 4);
  assert.equal(state.items[0].targetCount, 15);
  assert.equal(state.items[0].repCount, 1);
});

test('normalizeWorkoutProgress migrates legacy { exerciseIndex, setIndex } shape', () => {
  const state = normalizeWorkoutProgress({ exerciseIndex: 1, setIndex: 2 }, SAMPLE_EXERCISES);
  assert.equal(state.exerciseIndex, 1);
  assert.equal(state.items[0].completedSets, 2);
  assert.equal(state.items[1].completedSets, 1);
  assert.equal(state.items[2].completedSets, 0);
});
