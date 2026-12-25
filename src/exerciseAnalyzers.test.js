import test from 'node:test';
import assert from 'node:assert/strict';
import {
  angleDeg,
  advanceRep,
  createRepMachine,
  analyzePushup,
  analyzeSquat,
  analyzePlank,
  analyzeBicepCurl,
} from './exerciseAnalyzers.js';
import { createExerciseSession, processFrame, detectExerciseKind, resetExerciseSession } from './exerciseSessions.js';
import { pickCoachCue } from './fitnessCoach.js';
import {
  computeOpponentReps,
  computeScore,
  formatCountdown,
  getBattleOutcome,
} from './battleLogic.js';
import { classifyCameraError, describeCameraError, CAMERA_ERROR_CODES } from './cameraService.js';

// --- helpers -------------------------------------------------------------

function makeLandmarks(points, visibility = 0.95) {
  const landmarks = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, z: 0, visibility }));
  Object.entries(points).forEach(([index, value]) => {
    landmarks[Number(index)] = { x: value.x, y: value.y, z: value.z ?? 0, visibility: value.visibility ?? visibility };
  });
  return landmarks;
}

/**
 * Build a synthetic side-view body in a push-up pose.
 * Landmarks: shoulder (11/12) -> elbow (13/14) -> wrist (15/16), hip (23/24), ankle (27/28).
 * `elbowAngleDeg` is the interior shoulder-elbow-wrist angle:
 *   180 = arms straight (top), ~90 = chest near floor (bottom).
 * `hipOffsetY` > 0 lowers the hip (sagging).
 */
function pushupLandmarks(elbowAngleDeg, hipOffsetY = 0) {
  // Horizontal body line shoulder -> hip -> ankle at y = 0.5.
  const shoulder = { x: 0.2, y: 0.5 };
  const hip = { x: 0.5, y: 0.5 + hipOffsetY };
  const ankle = { x: 0.8, y: 0.5 };

  // Shoulder -> elbow points straight down; elbow -> wrist rotated by the desired angle.
  const armLen = 0.14;
  const elbow = { x: shoulder.x, y: shoulder.y + armLen };
  const upper = { x: shoulder.x - elbow.x, y: shoulder.y - elbow.y }; // elbow -> shoulder
  const angle = (elbowAngleDeg * Math.PI) / 180;
  // Rotate direction (elbow->shoulder) by `angle` to get elbow->wrist.
  const wx = elbow.x + (upper.x * Math.cos(angle) - upper.y * Math.sin(angle));
  const wy = elbow.y + (upper.x * Math.sin(angle) + upper.y * Math.cos(angle));
  const wrist = { x: wx, y: wy };

  const mirror = (point) => ({ x: point.x - 0.02, y: point.y });
  return makeLandmarks({
    11: shoulder, 12: mirror(shoulder),
    13: elbow, 14: mirror(elbow),
    15: wrist, 16: mirror(wrist),
    23: hip, 24: mirror(hip),
    25: { x: 0.65, y: 0.5 + hipOffsetY }, 26: { x: 0.63, y: 0.5 + hipOffsetY },
    27: ankle, 28: mirror(ankle),
  }, 0.95);
}

// --- geometry ------------------------------------------------------------

test('angleDeg computes a straight angle (~180) and a right angle (~90)', () => {
  const straight = angleDeg({ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 });
  assert.ok(Math.abs(straight - 180) < 0.01);
  const right = angleDeg({ x: 0, y: 1 }, { x: 0, y: 0 }, { x: 1, y: 0 });
  assert.ok(Math.abs(right - 90) < 0.01);
  assert.equal(angleDeg({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 }), null);
});

// --- rep state machine ----------------------------------------------------

test('rep machine does not count while holding a pose (no duplicate reps)', () => {
  let machine = createRepMachine({});
  let total = 0;
  // Hold at start (0.0) for a long time — must not count.
  for (let t = 0; t < 3000; t += 33) {
    const { machine: next, rep } = advanceRep(machine, 0.05, t);
    machine = next;
    if (rep) total += 1;
  }
  // Hold at bottom (1.0) for a long time — must not count.
  for (let t = 3000; t < 6000; t += 33) {
    const { machine: next, rep } = advanceRep(machine, 0.95, t);
    machine = next;
    if (rep) total += 1;
  }
  assert.equal(total, 0);
});

test('rep machine counts exactly one rep for a full down-up cycle', () => {
  let machine = createRepMachine({});
  const values = [0.0, 0.2, 0.5, 0.8, 1.0, 1.0, 0.8, 0.5, 0.2, 0.0, 0.0];
  let reps = 0;
  values.forEach((value, index) => {
    const { machine: next, rep } = advanceRep(machine, value, index * 100);
    machine = next;
    if (rep) reps += 1;
  });
  assert.equal(reps, 1);
});

test('rep machine does not double count if user oscillates quickly (< minCycleMs)', () => {
  let machine = createRepMachine({ minCycleMs: 600 });
  const values = [0.0, 1.0, 0.0, 1.0, 0.0];
  let reps = 0;
  values.forEach((value, index) => {
    const { machine: next, rep } = advanceRep(machine, value, index * 100);
    machine = next;
    if (rep) reps += 1;
  });
  // Full cycles at 100ms spacing should be rejected by the minCycleMs guard.
  assert.equal(reps, 0);
});

test('rep machine resets after a long pose-loss gap without counting', () => {
  let machine = createRepMachine({ staleMs: 1000 });
  // Start position, go to bottom, then lose pose for 2 seconds, then return to start.
  let result = advanceRep(machine, 0.0, 0); machine = result.machine;
  result = advanceRep(machine, 1.0, 300); machine = result.machine;
  result = advanceRep(machine, null, 600); machine = result.machine;
  assert.equal(result.stage, 'no-pose');
  result = advanceRep(machine, 0.0, 2200); machine = result.machine;
  assert.equal(result.rep, false);
});

// --- push-up analyzer ------------------------------------------------------

test('push-up analyzer reports "up" with straight arms and "down" with bent arms', () => {
  const top = analyzePushup(pushupLandmarks(170));
  assert.equal(top.stage, 'up');
  assert.ok(top.metrics.contraction <= 0.25, `expected contraction low, got ${top.metrics.contraction}`);

  const bottom = analyzePushup(pushupLandmarks(90));
  assert.equal(bottom.stage, 'down');
  assert.ok(bottom.metrics.contraction >= 0.75, `expected contraction high, got ${bottom.metrics.contraction}`);
});

test('push-up analyzer detects sagging hips', () => {
  const sagging = analyzePushup(pushupLandmarks(170, 0.1));
  assert.ok(sagging.issues.some((item) => item.code === 'hips-sag'), 'should flag hips-sag');
});

test('push-up analyzer warns when body landmarks are not visible', () => {
  const empty = analyzePushup(null);
  assert.equal(empty.confidence, 0);
  assert.ok(empty.issues.some((item) => item.code === 'no-body'));
});

// --- squat analyzer --------------------------------------------------------

test('squat analyzer measures knee angle depth (standing vs deep)', () => {
  const standing = makeLandmarks({
    11: { x: 0.5, y: 0.2 }, 12: { x: 0.52, y: 0.2 },
    23: { x: 0.5, y: 0.45 }, 24: { x: 0.52, y: 0.45 },
    25: { x: 0.5, y: 0.62 }, 26: { x: 0.52, y: 0.62 },
    27: { x: 0.5, y: 0.8 }, 28: { x: 0.52, y: 0.8 },
  });
  const deep = makeLandmarks({
    11: { x: 0.5, y: 0.35 }, 12: { x: 0.52, y: 0.35 },
    23: { x: 0.5, y: 0.58 }, 24: { x: 0.52, y: 0.58 },
    25: { x: 0.62, y: 0.62 }, 26: { x: 0.64, y: 0.62 },
    27: { x: 0.5, y: 0.8 }, 28: { x: 0.52, y: 0.8 },
  });
  const standingResult = analyzeSquat(standing);
  const deepResult = analyzeSquat(deep);
  assert.equal(standingResult.stage, 'up');
  assert.ok(standingResult.metrics.kneeAngle > 150);
  assert.ok(deepResult.metrics.contraction > standingResult.metrics.contraction);
});

test('squat analyzer flags knees caving inward on front view', () => {
  // Front view: hips wide, knees close together.
  const valgus = makeLandmarks({
    11: { x: 0.4, y: 0.2 }, 12: { x: 0.6, y: 0.2 },
    23: { x: 0.36, y: 0.5 }, 24: { x: 0.64, y: 0.5 },
    25: { x: 0.47, y: 0.65 }, 26: { x: 0.53, y: 0.65 },
    27: { x: 0.4, y: 0.85 }, 28: { x: 0.6, y: 0.85 },
  });
  const result = analyzeSquat(valgus);
  assert.ok(result.issues.some((item) => item.code === 'knee-valgus'), `issues: ${JSON.stringify(result.issues)}`);
});

// --- plank analyzer ---------------------------------------------------------

test('plank analyzer marks a straight body as ready and detects sag', () => {
  const good = analyzePlank(makeLandmarks({
    11: { x: 0.2, y: 0.5 }, 12: { x: 0.2, y: 0.52 },
    13: { x: 0.2, y: 0.72 }, 14: { x: 0.2, y: 0.74 },
    23: { x: 0.5, y: 0.5 }, 24: { x: 0.5, y: 0.52 },
    27: { x: 0.8, y: 0.5 }, 28: { x: 0.8, y: 0.52 },
  }));
  assert.equal(good.ready, true);
  assert.equal(good.stage, 'hold');

  const sag = analyzePlank(makeLandmarks({
    11: { x: 0.2, y: 0.5 }, 12: { x: 0.2, y: 0.52 },
    13: { x: 0.2, y: 0.72 }, 14: { x: 0.2, y: 0.74 },
    23: { x: 0.5, y: 0.62 }, 24: { x: 0.5, y: 0.64 },
    27: { x: 0.8, y: 0.5 }, 28: { x: 0.8, y: 0.52 },
  }));
  assert.equal(sag.ready, false);
  assert.ok(sag.issues.some((item) => item.code === 'hips-sag'));
});

// --- curl analyzer -----------------------------------------------------------

test('curl analyzer distinguishes extended and flexed elbow angles', () => {
  const extended = makeLandmarks({
    11: { x: 0.5, y: 0.2 }, 12: { x: 0.52, y: 0.2 },
    13: { x: 0.5, y: 0.4 }, 14: { x: 0.52, y: 0.4 },
    15: { x: 0.5, y: 0.6 }, 16: { x: 0.52, y: 0.6 },
    23: { x: 0.5, y: 0.55 }, 24: { x: 0.52, y: 0.55 },
  });
  const flexed = makeLandmarks({
    11: { x: 0.5, y: 0.2 }, 12: { x: 0.52, y: 0.2 },
    13: { x: 0.5, y: 0.4 }, 14: { x: 0.52, y: 0.4 },
    15: { x: 0.3, y: 0.36 }, 16: { x: 0.32, y: 0.36 },
    23: { x: 0.5, y: 0.55 }, 24: { x: 0.52, y: 0.55 },
  });
  const extendedResult = analyzeBicepCurl(extended);
  const flexedResult = analyzeBicepCurl(flexed);
  assert.equal(extendedResult.stage, 'down');
  assert.equal(flexedResult.stage, 'up');
  assert.ok(flexedResult.metrics.contraction > extendedResult.metrics.contraction);
});

// --- exercise session integration ------------------------------------------

test('detectExerciseKind maps Vietnamese/English exercise names', () => {
  assert.equal(detectExerciseKind('Chống đẩy cơ bản'), 'push-up');
  assert.equal(detectExerciseKind('Plank cơ bản'), 'plank');
  assert.equal(detectExerciseKind('Squat cơ bản'), 'squat');
  assert.equal(detectExerciseKind('Curl tay với chai nước'), 'bicep-curl');
  assert.equal(detectExerciseKind('Chạm vai plank'), 'plank');
  assert.equal(detectExerciseKind('Nâng tay ngang'), null);
});

test('exercise session counts one push-up rep only after a full cycle', () => {
  const session = createExerciseSession('push-up');
  let reps = 0;
  // Simulate ~30fps: hold top, descend to bottom, hold, push back up.
  const timeline = [
    [170, 600], [90, 500], [170, 600],
  ];
  let t = 0;
  let currentAngle = 170;
  // Initial top position frames
  for (let i = 0; i < 10; i += 1) {
    const result = processFrame(session, pushupLandmarks(currentAngle), t);
    if (result.rep) reps += 1;
    t += 33;
  }
  timeline.forEach(([angle, durationMs]) => {
    currentAngle = angle;
    for (let elapsed = 0; elapsed < durationMs; elapsed += 33) {
      const result = processFrame(session, pushupLandmarks(currentAngle), t);
      if (result.rep) reps += 1;
      t += 33;
    }
  });
  assert.equal(reps, 1);
});

test('plank session accumulates hold time only while posture is valid', () => {
  const session = createExerciseSession('plank');
  const good = makeLandmarks({
    11: { x: 0.2, y: 0.5 }, 12: { x: 0.2, y: 0.52 },
    13: { x: 0.2, y: 0.72 }, 14: { x: 0.2, y: 0.74 },
    23: { x: 0.5, y: 0.5 }, 24: { x: 0.5, y: 0.52 },
    27: { x: 0.8, y: 0.5 }, 28: { x: 0.8, y: 0.52 },
  });
  const bad = makeLandmarks({
    11: { x: 0.2, y: 0.5 }, 12: { x: 0.2, y: 0.52 },
    13: { x: 0.2, y: 0.72 }, 14: { x: 0.2, y: 0.74 },
    23: { x: 0.5, y: 0.62 }, 24: { x: 0.5, y: 0.64 },
    27: { x: 0.8, y: 0.5 }, 28: { x: 0.8, y: 0.52 },
  });
  let result = processFrame(session, good, 0);
  result = processFrame(session, good, 1000);
  assert.ok(result.holdSeconds >= 0.9 && result.holdSeconds <= 1.1, `hold=${result.holdSeconds}`);
  // Bad posture pauses the timer (does not add more time).
  const before = result.holdSeconds;
  result = processFrame(session, bad, 2000);
  assert.equal(result.holdSeconds, before);
});

test('resetExerciseSession clears counters and hold time', () => {
  const session = createExerciseSession('plank');
  const good = makeLandmarks({
    11: { x: 0.2, y: 0.5 }, 12: { x: 0.2, y: 0.52 },
    13: { x: 0.2, y: 0.72 }, 14: { x: 0.2, y: 0.74 },
    23: { x: 0.5, y: 0.5 }, 24: { x: 0.5, y: 0.52 },
    27: { x: 0.8, y: 0.5 }, 28: { x: 0.8, y: 0.52 },
  });
  processFrame(session, good, 0);
  processFrame(session, good, 1000);
  resetExerciseSession(session);
  assert.equal(session.holdAccumulatedMs, 0);
  assert.equal(session.machine, null);
});

// --- coach -------------------------------------------------------------------

test('coach stays silent about form when confidence is low', () => {
  const cue = pickCoachCue({
    kindId: 'push-up',
    analysis: { formIssues: [{ code: 'hips-sag', severity: 'error', message: 'Hông bị võng.' }] },
    confidence: 0.3,
  });
  assert.equal(cue.code, 'no-pose');
  assert.match(cue.text, /chưa nhận diện đầy đủ/i);
});

test('coach prioritises the most severe issue and returns only one cue', () => {
  const cue = pickCoachCue({
    kindId: 'push-up',
    analysis: {
      formIssues: [
        { code: 'body-unstable', severity: 'warning', message: 'Thân chưa ổn định.' },
        { code: 'hips-sag', severity: 'error', message: 'Hông bị võng.' },
      ],
    },
    confidence: 0.9,
  });
  assert.equal(cue.code, 'hips-sag');
  assert.equal(cue.tone, 'error');
});

test('coach gives positive reinforcement when form is good', () => {
  const cue = pickCoachCue({
    kindId: 'squat',
    analysis: { formIssues: [] },
    confidence: 0.9,
    stage: 'moving',
    formScore: 0.9,
  });
  assert.equal(cue.tone, 'success');
});

// --- battle logic --------------------------------------------------------------

test('opponent model is deterministic and bounded by target', () => {
  assert.equal(computeOpponentReps({ elapsedMs: 0, levelId: 'normal', targetReps: 20, durationMs: 60000 }), 0);
  assert.equal(computeOpponentReps({ elapsedMs: 10000, levelId: 'normal', targetReps: 20, durationMs: 60000 }), 4);
  assert.equal(computeOpponentReps({ elapsedMs: 60000, levelId: 'normal', targetReps: 5, durationMs: 60000 }), 5);
});

test('score gives points per rep and completion bonus', () => {
  const base = computeScore({ reps: 10, targetReps: 10, formScore: 1, completed: false });
  const full = computeScore({ reps: 10, targetReps: 10, formScore: 1, completed: true });
  assert.equal(base, 130); // 100 + 30% form bonus
  assert.equal(full, 180);
  assert.equal(computeScore({ reps: 0, targetReps: 10, formScore: 1, completed: false }), 0);
});

test('formatCountdown pads minutes and seconds', () => {
  assert.equal(formatCountdown(60000), '01:00');
  assert.equal(formatCountdown(5900), '00:06');
  assert.equal(formatCountdown(-100), '00:00');
});

test('battle outcome compares player vs AI opponent', () => {
  assert.equal(getBattleOutcome({ mode: 'battle', reps: 12, targetReps: 10, opponentReps: 10 }).result, 'win');
  assert.equal(getBattleOutcome({ mode: 'battle', reps: 8, targetReps: 10, opponentReps: 10 }).result, 'lose');
  assert.equal(getBattleOutcome({ mode: 'battle', reps: 10, targetReps: 10, opponentReps: 10 }).result, 'draw');
  assert.equal(getBattleOutcome({ mode: 'solo', reps: 10, targetReps: 10, opponentReps: 0 }).result, 'complete');
});

// --- camera error classification ------------------------------------------------

test('camera errors are classified into actionable codes', () => {
  assert.equal(classifyCameraError({ name: 'NotAllowedError' }), CAMERA_ERROR_CODES.PERMISSION_DENIED);
  assert.equal(classifyCameraError({ name: 'NotFoundError' }), CAMERA_ERROR_CODES.NOT_FOUND);
  assert.equal(classifyCameraError({ name: 'NotReadableError' }), CAMERA_ERROR_CODES.IN_USE);
  assert.equal(classifyCameraError({ name: 'OverconstrainedError' }), CAMERA_ERROR_CODES.OVERCONSTRAINED);
  assert.equal(classifyCameraError({ name: 'SecurityError' }), CAMERA_ERROR_CODES.SECURITY);
  assert.equal(classifyCameraError(new Error('weird')), CAMERA_ERROR_CODES.UNKNOWN);
  assert.match(describeCameraError({ name: 'NotAllowedError' }).message, /từ chối quyền truy cập camera/i);
});
