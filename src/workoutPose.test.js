import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advancePoseRepState,
  getPoseMotionValue,
  getWorkoutPoseGuide,
} from './workoutPose.js';

function makePose({ elbowAngle = 180 } = {}) {
  const landmarks = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 1 }));
  landmarks[11] = { x: 0.25, y: 0.35, visibility: 1 };
  landmarks[12] = { x: 0.75, y: 0.35, visibility: 1 };
  landmarks[13] = { x: 0.25, y: 0.5, visibility: 1 };
  landmarks[14] = { x: 0.75, y: 0.5, visibility: 1 };
  const angleRadians = (elbowAngle * Math.PI) / 180;
  landmarks[15] = { x: 0.25 + Math.sin(angleRadians) * 0.15, y: 0.5 - Math.cos(angleRadians) * 0.15, visibility: 1 };
  landmarks[16] = { x: 0.75 - Math.sin(angleRadians) * 0.15, y: 0.5 - Math.cos(angleRadians) * 0.15, visibility: 1 };
  return landmarks;
}

test('workout pose guides describe camera placement and both movement stages', () => {
  const guide = getWorkoutPoseGuide('Chống đẩy cơ bản');
  assert.equal(guide.feature, 'elbow');
  assert.match(guide.cameraPosition, /điện thoại/i);
  assert.equal(guide.stages.length, 2);
  assert.match(guide.stages[0].instruction, /duỗi/i);
  assert.match(guide.stages[1].instruction, /gập/i);
});

test('pose rep counter requires a complete movement cycle before counting', () => {
  let state = null;
  let result = advancePoseRepState(state, 0.05, 1000);
  state = result.state;
  assert.equal(result.rep, false);

  result = advancePoseRepState(state, 0.8, 1500);
  state = result.state;
  assert.equal(result.rep, false);

  result = advancePoseRepState(state, 0.05, 2000);
  assert.equal(result.rep, true);
  assert.equal(result.stage, 'Rep hợp lệ');
});

test('pose detector measures extended and flexed elbows and ignores missing landmarks', () => {
  const extended = getPoseMotionValue(makePose(), 'elbow');
  const flexed = getPoseMotionValue(makePose({ elbowAngle: 85 }), 'elbow');
  assert.ok(extended < 0.1);
  assert.ok(flexed > 0.68);

  const sideView = makePose({ elbowAngle: 85 });
  [12, 14, 16].forEach((index) => { sideView[index].visibility = 0; });
  assert.ok(getPoseMotionValue(sideView, 'elbow') > 0.68);

  const incompletePose = makePose();
  [11, 12, 13, 14, 15, 16].forEach((index) => { incompletePose[index].visibility = 0; });
  assert.equal(getPoseMotionValue(incompletePose, 'elbow'), null);
});
