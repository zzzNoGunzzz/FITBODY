// Per-exercise session controllers: combine the stateless analyzer output
// with a rep/hold state machine, temporal smoothing and form/coaching state.
// Pure logic (unit-testable) used by the Camera / Battle UI.

import {
  analyzePushup,
  analyzeSquat,
  analyzePlank,
  analyzeBicepCurl,
  createRepMachine,
  advanceRep,
  clamp,
} from './exerciseAnalyzers.js';

export const EXERCISE_KINDS = {
  'push-up': {
    id: 'push-up',
    label: 'Push-up',
    labelVi: 'Chống đẩy',
    mode: 'reps',
    analyze: analyzePushup,
    machine: { upThreshold: 0.72, downThreshold: 0.28, minCycleMs: 500 },
    cameraHint: 'Góc ngang bên hông (Side View), camera thấp ngang sàn',
  },
  plank: {
    id: 'plank',
    label: 'Plank',
    labelVi: 'Plank',
    mode: 'hold',
    analyze: analyzePlank,
    machine: null,
    cameraHint: 'Góc ngang bên hông, thấy toàn bộ đường nét cơ thể',
  },
  squat: {
    id: 'squat',
    label: 'Squat',
    labelVi: 'Squat',
    mode: 'reps',
    analyze: analyzeSquat,
    machine: { upThreshold: 0.72, downThreshold: 0.28, minCycleMs: 500 },
    cameraHint: 'Góc ngang hoặc chếch 45°, thấy hông, gối và bàn chân',
  },
  'bicep-curl': {
    id: 'bicep-curl',
    label: 'Bicep Curl',
    labelVi: 'Cuộn tạ / Curl tay',
    mode: 'reps',
    analyze: analyzeBicepCurl,
    machine: { upThreshold: 0.72, downThreshold: 0.28, minCycleMs: 500 },
    cameraHint: 'Góc chính diện hoặc chếch 45°, thấy vai, khuỷu tay và cổ tay',
  },
};

/** Map an exercise name (Vietnamese or English) to one of the 4 supported kinds. */
export function detectExerciseKind(name = '') {
  const text = String(name).toLocaleLowerCase();
  if (/plank/.test(text) && !/lên xuống|nghiêng|chạm|kéo gối|chạm đầu gối/.test(text)) return 'plank';
  if (/plank/.test(text)) return 'plank';
  if (/chống đẩy|push-?up/.test(text)) return 'push-up';
  if (/squat/.test(text)) return 'squat';
  if (/curl|cuốn tạ|cuốn tay|cuốn búa|cuốn cổ tay/.test(text)) return 'bicep-curl';
  return null;
}

export function createExerciseSession(kindId) {
  const kind = EXERCISE_KINDS[kindId];
  if (!kind) return null;
  return {
    kind,
    machine: kind.machine ? createRepMachine(kind.machine) : null,
    smoothed: 0,
    smoothedAt: 0,
    holdStartedAt: null,
    holdAccumulatedMs: 0,
    lastHoldTick: null,
    lastFrame: null,
    holdCountdown: 0,
  };
}

/**
 * Process one pose frame.
 * @returns {{ rep:boolean, holdSeconds:number, formIssues:Array, stage:string, confidence:number, repValue:number, ready:boolean, metrics:Object }}
 */
export function processFrame(session, landmarks, timestamp) {
  const analysis = session.kind.analyze(landmarks);
  const confidence = analysis.confidence || 0;
  const issues = analysis.issues || [];

  // Smooth the contraction value for rep counting to reduce jitter.
  let value = analysis.metrics?.contraction ?? null;
  if (session.kind.mode === 'reps' && value != null) {
    const dt = Math.max(1, timestamp - (session.smoothedAt || timestamp));
    const alpha = clamp(dt / 120, 0.05, 0.35);
    session.smoothed = session.smoothed + (value - session.smoothed) * alpha;
    session.smoothedAt = timestamp;
    value = session.smoothed;
  }

  let rep = false;
  let holdSeconds = 0;
  let stage = analysis.stage;

  if (session.kind.mode === 'reps') {
    if (confidence >= 0.6 && value != null) {
      const result = advanceRep(session.machine, value, timestamp);
      session.machine = result.machine;
      rep = result.rep;
      stage = result.stage === 'rep' ? 'rep' : result.stage;
    } else {
      stage = 'no-pose';
    }
  } else {
    // hold mode: accumulate time only while posture is valid and confidence is good.
    const ready = Boolean(analysis.ready) && confidence >= 0.6;
    if (ready) {
      if (session.holdStartedAt == null) {
        session.holdStartedAt = timestamp;
        session.lastHoldTick = timestamp;
      }
      const elapsed = timestamp - session.lastHoldTick;
      if (elapsed > 0) {
        session.holdAccumulatedMs += elapsed;
        session.lastHoldTick = timestamp;
      }
      stage = 'hold';
    } else {
      // Reset continuous hold when posture breaks; accumulated time is preserved
      // but the session pauses (requirement: pause timer when not enough confidence).
      session.holdStartedAt = null;
      session.lastHoldTick = null;
      stage = confidence < 0.6 ? 'no-pose' : 'adjust';
    }
    holdSeconds = session.holdAccumulatedMs / 1000;
  }

  session.lastFrame = analysis;
  return {
    rep,
    holdSeconds,
    formIssues: issues,
    stage,
    confidence,
    repValue: value ?? 0,
    ready: analysis.ready ?? (stage === 'ready'),
    metrics: analysis.metrics || {},
  };
}

export function resetExerciseSession(session) {
  if (!session) return;
  session.machine = session.kind.machine ? createRepMachine(session.kind.machine) : null;
  session.smoothed = 0;
  session.smoothedAt = 0;
  session.holdStartedAt = null;
  session.holdAccumulatedMs = 0;
  session.lastHoldTick = null;
  session.lastFrame = null;
}
