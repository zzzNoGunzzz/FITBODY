import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DAY_LABELS,
  WORKOUT_COMBOS,
  addToWeekPlan,
  buildComboExercises,
  buildSuggestedWeekPlan,
  clearWeekPlan,
  clearWeekPlanDay,
  cloneWeekPlan,
  getComboGroupNames,
  getTodayDayIndex,
  getWeekDay,
  getWeekPlanSummary,
  moveWeekPlanExercise,
  normalizeWeekPlan,
  removeFromWeekPlan,
} from './plannerLogic.js';

const SAMPLE_GROUPS = [
  {
    id: 'chest',
    label: 'Ngực',
    exercises: [
      { name: 'Chống đẩy cơ bản' },
      { name: 'Chống đẩy rộng tay' },
    ],
  },
  {
    id: 'legs',
    label: 'Chân',
    exercises: [
      { name: 'Squat cơ bản' },
      { name: 'Lunge tại chỗ' },
    ],
  },
  {
    id: 'core',
    label: 'Bụng & Core',
    exercises: [
      { name: 'Plank cơ bản' },
      { name: 'Dead bug' },
    ],
  },
  {
    id: 'back',
    label: 'Lưng',
    exercises: [
      { name: 'Superman hold' },
      { name: 'Bird dog' },
    ],
  },
  {
    id: 'arms',
    label: 'Tay',
    exercises: [
      { name: 'Dip với ghế' },
      { name: 'Curl tay với chai nước' },
    ],
  },
  {
    id: 'shoulders',
    label: 'Vai',
    exercises: [
      { name: 'Pike push-up' },
      { name: 'Nâng tay ngang' },
    ],
  },
];

test('normalizeWeekPlan always returns 7 days and clones safely', () => {
  const plan = normalizeWeekPlan([[{ name: 'Squat cơ bản' }], null, 'Plank cơ bản']);
  assert.equal(plan.days.length, 7);
  assert.equal(plan.days[0][0].name, 'Squat cơ bản');
  assert.deepEqual(plan.days[1], []);
  // Chuỗi trần không phải bài tập hợp lệ nên ngày này rỗng
  assert.deepEqual(plan.days[2], []);

  const cloned = cloneWeekPlan(plan);
  cloned.days[0][0].name = 'Khác';
  assert.equal(plan.days[0][0].name, 'Squat cơ bản');

  const fromObject = normalizeWeekPlan({ days: [{ name: 'Bird dog', exercises: [{ name: 'Bird dog' }] }] });
  assert.equal(fromObject.days[0][0].name, 'Bird dog');
});

test('add / remove / move / clear keep the week plan consistent', () => {
  let plan = normalizeWeekPlan(null);
  plan = addToWeekPlan(plan, 0, [{ name: 'Squat cơ bản' }, { name: 'Plank cơ bản' }]);
  plan = addToWeekPlan(plan, 0, { name: 'Squat cơ bản' }); // không trùng lặp
  assert.equal(plan.days[0].length, 2);
  assert.equal(getWeekDay(plan, 0).length, 2);

  plan = moveWeekPlanExercise(plan, 0, 0, 2);
  assert.equal(plan.days[0].length, 1);
  assert.equal(plan.days[2][0].name, 'Squat cơ bản');

  plan = removeFromWeekPlan(plan, 0, 'Plank cơ bản');
  assert.deepEqual(plan.days[0], []);

  plan = clearWeekPlanDay(plan, 2);
  assert.deepEqual(plan.days[2], []);

  const summary = getWeekPlanSummary(plan);
  assert.equal(summary.activeDays, 0);
  assert.equal(summary.hasPlan, false);

  plan = addToWeekPlan(plan, 1, { name: 'Bird dog' });
  assert.equal(getWeekPlanSummary(plan).activeDays, 1);
  assert.equal(getWeekPlanSummary(clearWeekPlan(plan)).totalExercises, 0);
});

test('combo helpers resolve exercises and muscle groups', () => {
  const combo = WORKOUT_COMBOS.find((item) => item.id === 'core-balance');
  assert.ok(combo.exerciseNames.length >= 4);

  const resolver = (name) => {
    for (const group of SAMPLE_GROUPS) {
      const found = group.exercises.find((exercise) => exercise.name === name);
      if (found) return { ...found, group: group.label };
    }
    return null;
  };
  const exercises = buildComboExercises(combo, resolver);
  assert.equal(exercises.length, 2);
  assert.equal(exercises[0].group, 'Bụng & Core');
  assert.deepEqual(getComboGroupNames(combo, SAMPLE_GROUPS), ['Bụng & Core']);
});

test('buildSuggestedWeekPlan fills the requested number of training days', () => {
  const plan = buildSuggestedWeekPlan(SAMPLE_GROUPS, { daysPerWeek: 4, goal: 'balanced' });
  assert.equal(plan.days.length, 7);
  const activeDays = plan.days.filter((day) => day.length > 0);
  assert.equal(activeDays.length, 4);
  plan.days.forEach((day) => {
    const names = day.map((item) => item.name);
    assert.equal(new Set(names).size, names.length);
  });
});

test('getTodayDayIndex maps Monday to 0 and Sunday to 6', () => {
  assert.equal(getTodayDayIndex(new Date(2026, 0, 5)), 0); // Thứ Hai
  assert.equal(getTodayDayIndex(new Date(2026, 0, 11)), 6); // Chủ Nhật
  assert.equal(DAY_LABELS.length, 7);
});

test('suggested schedule respects requested training days', () => {
  const groups = ['chest', 'arms', 'legs', 'core', 'back', 'shoulders'].map(id => ({
    id, label: id, exercises: [{ name: id }],
  }));
  for (let daysPerWeek = 1; daysPerWeek <= 7; daysPerWeek += 1) {
    const plan = buildSuggestedWeekPlan(groups, { daysPerWeek });
    assert.equal(plan.days.filter(day => day.length).length, daysPerWeek);
  }
});

test('invalid plan positions leave exercises intact', () => {
  const plan = { days: [[{ name: 'Squat' }]] };
  assert.equal(addToWeekPlan(plan, 9, 'Press').days[0].length, 1);
  assert.equal(moveWeekPlanExercise(plan, 0, -1, 1).days[0][0].name, 'Squat');
  assert.equal(moveWeekPlanExercise(plan, 0, 0, 0).days[0][0].name, 'Squat');
});
