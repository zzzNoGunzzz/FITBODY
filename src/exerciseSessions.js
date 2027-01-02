// Per-exercise session controllers: combine landmark smoothing, stateless analyzer
// output, adaptive rep/hold state machine, event logging, and debug telemetry.
// Pure logic (unit-testable) used by WorkoutCamera / WorkoutPlayer / FitnessBattle.

import {
  analyzePushup,
  analyzeSquat,
  analyzeLunge,
  analyzePlank,
  analyzeWallSit,
  analyzeBicepCurl,
  analyzeShoulderRaise,
  analyzeShoulderPress,
  analyzeCrunch,
  analyzeGluteBridge,
  analyzeHipHinge,
  analyzeCalfRaise,
  createAdaptiveRepMachine,
  advanceAdaptiveRep,
  createLandmarkSmoother,
  smoothLandmarks,
  clamp,
} from './exerciseAnalyzers.js';

export const EXERCISE_KINDS = {
  'push-up': {
    id: 'push-up',
    label: 'Push-up',
    labelVi: 'Chống đẩy',
    mode: 'reps',
    analyze: analyzePushup,
    machine: {
      upThreshold: 0.70,
      downThreshold: 0.26,
      minCycleMs: 550,
      minPhaseMs: 120,
      edgeHoldMs: 70,
      cooldownMs: 250,
      minRange: 0.42,
      labels: {
        ready: 'READY',
        outgoing: 'DOWN',
        peak: 'BOTTOM',
        returning: 'UP',
        completed: 'REP COMPLETED',
        noPose: 'NO POSE',
      },
    },
    cameraHint: 'Góc ngang bên hông (Side View) hoặc chếch 45°',
  },
  squat: {
    id: 'squat',
    label: 'Squat',
    labelVi: 'Squat',
    mode: 'reps',
    analyze: analyzeSquat,
    machine: {
      upThreshold: 0.68,
      downThreshold: 0.25,
      minCycleMs: 600,
      minPhaseMs: 140,
      edgeHoldMs: 70,
      cooldownMs: 250,
      minRange: 0.40,
      labels: {
        ready: 'READY',
        outgoing: 'DESCENDING',
        peak: 'BOTTOM',
        returning: 'ASCENDING',
        completed: 'REP COMPLETED',
        noPose: 'NO POSE',
      },
    },
    cameraHint: 'Góc ngang hoặc chếch 45°, thấy hông, gối và cổ chân',
  },
  lunge: {
    id: 'lunge',
    label: 'Lunge',
    labelVi: 'Lunge',
    mode: 'reps',
    analyze: analyzeLunge,
    machine: {
      upThreshold: 0.68,
      downThreshold: 0.25,
      minCycleMs: 650,
      minPhaseMs: 150,
      edgeHoldMs: 70,
      cooldownMs: 280,
      minRange: 0.40,
      labels: {
        ready: 'READY',
        outgoing: 'DESCENDING',
        peak: 'BOTTOM',
        returning: 'ASCENDING',
        completed: 'REP COMPLETED',
        noPose: 'NO POSE',
      },
    },
    cameraHint: 'Góc ngang hoặc chếch 45°, thấy cả hai chân',
  },
  'bicep-curl': {
    id: 'bicep-curl',
    label: 'Bicep Curl',
    labelVi: 'Curl tay',
    mode: 'reps',
    analyze: analyzeBicepCurl,
    machine: {
      upThreshold: 0.70,
      downThreshold: 0.24,
      minCycleMs: 550,
      minPhaseMs: 120,
      edgeHoldMs: 65,
      cooldownMs: 240,
      minRange: 0.42,
      labels: {
        ready: 'READY',
        outgoing: 'FLEXING',
        peak: 'CONTRACTED',
        returning: 'EXTENDING',
        completed: 'REP COMPLETED',
        noPose: 'NO POSE',
      },
    },
    cameraHint: 'Chính diện hoặc chếch 45°, thấy vai, khuỷu tay và cổ tay',
  },
  'shoulder-raise': {
    id: 'shoulder-raise',
    label: 'Shoulder Raise',
    labelVi: 'Nâng tay vai',
    mode: 'reps',
    analyze: analyzeShoulderRaise,
    machine: {
      upThreshold: 0.70,
      downThreshold: 0.24,
      minCycleMs: 600,
      minPhaseMs: 130,
      edgeHoldMs: 65,
      cooldownMs: 240,
      minRange: 0.42,
      labels: {
        ready: 'READY',
        outgoing: 'RAISING',
        peak: 'TOP',
        returning: 'LOWERING',
        completed: 'REP COMPLETED',
        noPose: 'NO POSE',
      },
    },
    cameraHint: 'Chính diện, thấy rõ hai vai, hông và hai tay',
  },
  'shoulder-press': {
    id: 'shoulder-press',
    label: 'Shoulder Press',
    labelVi: 'Đẩy vai / Duỗi tay',
    mode: 'reps',
    analyze: analyzeShoulderPress,
    machine: {
      upThreshold: 0.72,
      downThreshold: 0.28,
      minCycleMs: 600,
      minPhaseMs: 130,
      edgeHoldMs: 65,
      cooldownMs: 240,
      minRange: 0.38,
      labels: {
        ready: 'READY',
        outgoing: 'PRESSING',
        peak: 'LOCKOUT',
        returning: 'LOWERING',
        completed: 'REP COMPLETED',
        noPose: 'NO POSE',
      },
    },
    cameraHint: 'Chính diện hoặc chếch 45°, thấy rõ thân trên và hai tay',
  },
  crunch: {
    id: 'crunch',
    label: 'Crunch',
    labelVi: 'Gập bụng',
    mode: 'reps',
    analyze: analyzeCrunch,
    machine: {
      upThreshold: 0.68,
      downThreshold: 0.25,
      minCycleMs: 550,
      minPhaseMs: 120,
      edgeHoldMs: 65,
      cooldownMs: 240,
      minRange: 0.36,
      labels: {
        ready: 'READY',
        outgoing: 'FLEXING',
        peak: 'CONTRACTED',
        returning: 'LOWERING',
        completed: 'REP COMPLETED',
        noPose: 'NO POSE',
      },
    },
    cameraHint: 'Góc ngang sàn, thấy rõ vai, hông và đầu gối',
  },
  'glute-bridge': {
    id: 'glute-bridge',
    label: 'Glute Bridge',
    labelVi: 'Nâng hông',
    mode: 'reps',
    analyze: analyzeGluteBridge,
    machine: {
      upThreshold: 0.70,
      downThreshold: 0.26,
      minCycleMs: 600,
      minPhaseMs: 130,
      edgeHoldMs: 75,
      cooldownMs: 250,
      minRange: 0.36,
      labels: {
        ready: 'READY',
        outgoing: 'LIFTING',
        peak: 'TOP',
        returning: 'LOWERING',
        completed: 'REP COMPLETED',
        noPose: 'NO POSE',
      },
    },
    cameraHint: 'Góc ngang sàn, thấy vai, hông và đầu gối',
  },
  'hip-hinge': {
    id: 'hip-hinge',
    label: 'Hip Hinge',
    labelVi: 'Gập hông',
    mode: 'reps',
    analyze: analyzeHipHinge,
    machine: {
      upThreshold: 0.68,
      downThreshold: 0.24,
      minCycleMs: 650,
      minPhaseMs: 150,
      edgeHoldMs: 75,
      cooldownMs: 260,
      minRange: 0.38,
      labels: {
        ready: 'READY',
        outgoing: 'HINGING',
        peak: 'BOTTOM',
        returning: 'EXTENDING',
        completed: 'REP COMPLETED',
        noPose: 'NO POSE',
      },
    },
    cameraHint: 'Góc ngang bên hông, thấy toàn thân',
  },
  'calf-raise': {
    id: 'calf-raise',
    label: 'Calf Raise',
    labelVi: 'Nhón gót',
    mode: 'reps',
    analyze: analyzeCalfRaise,
    machine: {
      upThreshold: 0.65,
      downThreshold: 0.25,
      minCycleMs: 450,
      minPhaseMs: 100,
      edgeHoldMs: 55,
      cooldownMs: 200,
      minRange: 0.35,
      labels: {
        ready: 'READY',
        outgoing: 'LIFTING',
        peak: 'TOP',
        returning: 'LOWERING',
        completed: 'REP COMPLETED',
        noPose: 'NO POSE',
      },
    },
    cameraHint: 'Góc ngang thấp, thấy rõ gối, gót và mũi chân',
  },
  plank: {
    id: 'plank',
    label: 'Plank',
    labelVi: 'Plank',
    mode: 'hold',
    analyze: analyzePlank,
    machine: null,
    cameraHint: 'Góc ngang bên hông, thấy vai – hông – cổ chân',
  },
  'wall-sit': {
    id: 'wall-sit',
    label: 'Wall Sit',
    labelVi: 'Giữ tư thế chân',
    mode: 'hold',
    analyze: analyzeWallSit,
    machine: null,
    cameraHint: 'Góc ngang bên hông, thấy hông, gối và cổ chân',
  },
};

const MOVEMENT_ANALYSIS_PROFILES = {
  'push-up': {
    joints: ['Vai', 'Khuỷu tay', 'Cổ tay', 'Hông', 'Cổ chân'],
    angleLabel: 'Góc khuỷu tay',
    angleMetric: 'elbowAngle',
    angleAtContraction: (value) => 162 - 72 * value,
  },
  squat: {
    joints: ['Hông', 'Đầu gối', 'Cổ chân'],
    angleLabel: 'Góc đầu gối',
    angleMetric: 'kneeAngle',
    angleAtContraction: (value) => 168 - 76 * value,
  },
  lunge: {
    joints: ['Hông', 'Đầu gối', 'Cổ chân'],
    angleLabel: 'Góc đầu gối',
    angleMetric: 'kneeAngle',
    angleAtContraction: (value) => 168 - 76 * value,
  },
  'bicep-curl': {
    joints: ['Vai', 'Khuỷu tay', 'Cổ tay'],
    angleLabel: 'Góc khuỷu tay',
    angleMetric: 'elbowAngle',
    angleAtContraction: (value) => 158 - 100 * value,
  },
  'shoulder-raise': {
    joints: ['Vai', 'Cổ tay', 'Hông'],
    angleLabel: 'Góc nâng vai',
    angleMetric: 'shoulderAngle',
    angleAtContraction: (value) => 20 + 68 * value,
  },
  'shoulder-press': {
    joints: ['Vai', 'Khuỷu tay', 'Cổ tay'],
    angleLabel: 'Góc khuỷu tay',
    angleMetric: 'elbowAngle',
  },
  plank: {
    joints: ['Vai', 'Khuỷu tay', 'Hông', 'Cổ chân'],
    angleLabel: 'Góc thân người',
    angleMetric: 'bodyAngle',
  },
  'wall-sit': {
    joints: ['Hông', 'Đầu gối', 'Cổ chân'],
    angleLabel: 'Góc đầu gối',
    angleMetric: 'kneeAngle',
  },
  crunch: {
    joints: ['Vai', 'Hông', 'Đầu gối'],
    angleLabel: 'Góc hông',
    angleMetric: 'hipAngle',
    angleAtContraction: (value) => 135 - 65 * value,
  },
  'glute-bridge': {
    joints: ['Vai', 'Hông', 'Đầu gối'],
    angleLabel: 'Góc hông',
    angleMetric: 'hipAngle',
    angleAtContraction: (value) => 115 + 60 * value,
  },
  'hip-hinge': {
    joints: ['Vai', 'Hông', 'Đầu gối'],
    angleLabel: 'Góc hông',
    angleMetric: 'hipAngle',
    angleAtContraction: (value) => 172 - 77 * value,
  },
  'calf-raise': {
    joints: ['Đầu gối', 'Cổ chân', 'Gót chân'],
    rangeLabel: 'Độ nâng gót',
    rangeMetric: 'heelLift',
    rangeAtContraction: (value) => 0.18 * value,
  },
};

export function getExerciseAnalysisProfile(kindId) {
  return MOVEMENT_ANALYSIS_PROFILES[kindId] || null;
}

/**
 * Describe AI support metadata for display in the Exercise Selection Screen.
 */
export function getExerciseAiSupport(name = '') {
  const kindId = detectExerciseKind(name);
  if (!kindId) {
    return { supported: false, kindId: null, mode: 'tracking', label: 'Theo dõi thủ công' };
  }
  const kind = EXERCISE_KINDS[kindId];
  return {
    supported: true,
    kindId,
    mode: kind.mode,
    label: kind.mode === 'hold' ? 'AI Đếm Giờ Giữ' : 'AI Đếm Rep',
  };
}

/**
 * Map an exercise name (Vietnamese or English) to its camera analyzer kind.
 * Returns null for exercises that cannot be accurately tracked with a webcam
 * (so the UI uses honest timer/manual tracking instead of fake counting).
 */
export function detectExerciseKind(name = '') {
  const text = String(name).toLocaleLowerCase();
  if (!text) return null;

  // Hold / isometric exercises first
  if (/ngồi dựa tường|wall sit|squat giữ tĩnh/.test(text)) return 'wall-sit';
  if (/plank/.test(text)) return 'plank';
  if (/hollow hold|superman hold|bear plank|giữ tư thế pike/.test(text)) return 'plank';

  // Push-up variations (exclude pure wall-only isometric holds)
  if (/chống đẩy|push-?up|dip với ghế/.test(text) && !/tường|wall|bả vai/.test(text)) return 'push-up';
  if (/chống đẩy.*tường|wall push-?up/.test(text)) return 'push-up';

  // Lower body
  if (/squat/.test(text)) return 'squat';
  if (/lunge|split squat|bước lên bục/.test(text)) return 'lunge';
  if (/glute bridge/.test(text)) return 'glute-bridge';
  if (/nhón gót/.test(text)) return 'calf-raise';
  if (/gập hông|hip hinge/.test(text)) return 'hip-hinge';

  // Arms & Shoulders
  if (/cuốn cổ tay|duỗi cổ tay|gập cổ tay|kẹp khăn|đẳng trường/.test(text)) return null;
  if (/curl|cuốn tạ|cuốn tay|cuốn búa|cuốn zottman/.test(text)) return 'bicep-curl';
  if (/đẩy vai|duỗi tay sau qua đầu|duỗi một tay sau qua đầu/.test(text)) return 'shoulder-press';
  if (/nâng tay ngang|nâng tay trước|nâng tay chữ y|dang tay sau|wall angel|trượt tay trên tường|nâng tay chéo chữ x/.test(text)) return 'shoulder-raise';

  // Core dynamic
  if (/gập bụng|chạm mũi chân/.test(text) && !/nghiêng đứng/.test(text)) return 'crunch';

  return null;
}

export function createExerciseSession(kindId) {
  const kind = EXERCISE_KINDS[kindId];
  if (!kind) return null;
  return {
    kind,
    landmarkSmoother: createLandmarkSmoother(),
    machine: kind.machine ? createAdaptiveRepMachine(kind.machine) : null,
    smoothed: null, // initialized on first valid sample (fixes slow ramp from 0!)
    smoothedAt: 0,
    angleHistory: [],
    holdStartedAt: null,
    holdAccumulatedMs: 0,
    lastHoldTick: null,
    lastFrame: null,
    debug: {
      fps: 0,
      lastFrameAt: 0,
      detections: 0,
      misses: 0,
      repCount: 0,
      lastEvent: null,
      events: [],
    },
  };
}

function recordEvent(session, event) {
  if (!event) return;
  session.debug.lastEvent = event;
  session.debug.events.push(event);
  if (session.debug.events.length > 8) session.debug.events.shift();
}

function trackAngle(session, timestamp, value) {
  session.angleHistory.push({ t: timestamp, v: value });
  const cutoff = timestamp - 5000;
  while (session.angleHistory.length && session.angleHistory[0].t < cutoff) {
    session.angleHistory.shift();
  }
}

function updateDebugFps(session, timestamp) {
  const last = session.debug.lastFrameAt;
  session.debug.lastFrameAt = timestamp;
  if (last > 0) {
    const dt = timestamp - last;
    if (dt > 0 && dt < 2000) {
      const instant = 1000 / dt;
      session.debug.fps = session.debug.fps ? session.debug.fps * 0.85 + instant * 0.15 : instant;
    }
  }
}

/**
 * Process one pose frame through smoothing -> analyzer -> state machine.
 */
export function processFrame(session, rawLandmarks, timestamp) {
  updateDebugFps(session, timestamp);

  // Smooth raw landmarks before computing joint angles.
  const landmarks = rawLandmarks
    ? smoothLandmarks(session.landmarkSmoother, rawLandmarks, timestamp)
    : smoothLandmarks(session.landmarkSmoother, null, timestamp);

  const analysis = session.kind.analyze(landmarks);
  const confidence = analysis.confidence || 0;
  const issues = analysis.issues || [];

  let value = analysis.metrics?.contraction ?? null;
  if (session.kind.mode === 'reps' && value != null && Number.isFinite(value)) {
    if (session.smoothed == null || timestamp - session.smoothedAt > 500) {
      // Snap cleanly on first frame or after a pose gap.
      session.smoothed = value;
    } else {
      const dt = Math.max(1, timestamp - session.smoothedAt);
      const alpha = clamp(dt / (45 + dt), 0.25, 0.75);
      session.smoothed += (value - session.smoothed) * alpha;
    }
    session.smoothedAt = timestamp;
    value = session.smoothed;
    trackAngle(session, timestamp, value);
  }

  let rep = false;
  let holdSeconds = 0;
  let stage = analysis.stage;
  let stateLabel = session.kind.mode === 'hold' ? 'READY' : 'NO POSE';
  let event = null;

  if (session.kind.mode === 'reps') {
    const formBlocked = issues.some((item) => item.severity === 'error');
    if (confidence >= 0.5 && value != null && !formBlocked) {
      session.debug.detections += 1;
      const result = advanceAdaptiveRep(session.machine, value, timestamp);
      session.machine = result.machine;
      rep = result.rep;
      stage = result.stage;
      stateLabel = result.stateLabel;
      event = result.event;
      if (rep) {
        session.debug.repCount += 1;
      }
      if (event) recordEvent(session, event);
    } else {
      session.debug.misses += 1;
      const result = advanceAdaptiveRep(session.machine, null, timestamp);
      session.machine = result.machine;
      stage = formBlocked && confidence >= 0.5 ? 'adjust' : 'no-pose';
      stateLabel = formBlocked && confidence >= 0.5 ? 'ADJUSTING' : 'NO POSE';
    }
  } else {
    // Hold mode: timer runs ONLY while posture is valid and confidence is sufficient.
    const ready = Boolean(analysis.ready) && confidence >= 0.5;
    if (ready) {
      if (session.holdStartedAt == null) {
        session.holdStartedAt = timestamp;
        session.lastHoldTick = timestamp;
        recordEvent(session, { type: 'hold-start', timestamp });
      }
      const elapsed = timestamp - session.lastHoldTick;
      if (elapsed > 0 && elapsed < 2000) {
        session.holdAccumulatedMs += elapsed;
      }
      session.lastHoldTick = timestamp;
      stage = 'hold';
      stateLabel = 'HOLDING';
      session.debug.detections += 1;
    } else {
      if (session.holdStartedAt != null) {
        recordEvent(session, { type: 'hold-paused', timestamp, reason: confidence < 0.5 ? 'low-confidence' : 'form' });
      }
      session.holdStartedAt = null;
      session.lastHoldTick = null;
      stage = confidence < 0.5 ? 'no-pose' : 'adjust';
      stateLabel = confidence < 0.5 ? 'NO POSE' : 'ADJUSTING';
      session.debug.misses += 1;
    }
    holdSeconds = session.holdAccumulatedMs / 1000;
  }

  session.lastFrame = analysis;
  return {
    rep,
    holdSeconds,
    formIssues: issues,
    stage,
    stateLabel,
    event,
    confidence,
    formScore: Number.isFinite(analysis.formScore) ? analysis.formScore : null,
    repValue: value ?? 0,
    ready: analysis.ready ?? (stage === 'ready'),
    metrics: analysis.metrics || {},
    movementPhase: session.machine?.phase ?? null,
    thresholds: session.machine
      ? {
          down: session.machine.downThreshold,
          up: session.machine.upThreshold,
          totalReps: session.machine.totalReps,
        }
      : null,
    debug: {
      ...session.debug,
      events: [...session.debug.events],
    },
  };
}

export function resetExerciseSession(session) {
  if (!session) return;
  session.landmarkSmoother = createLandmarkSmoother();
  session.machine = session.kind.machine ? createAdaptiveRepMachine(session.kind.machine) : null;
  session.smoothed = null;
  session.smoothedAt = 0;
  session.angleHistory = [];
  session.holdStartedAt = null;
  session.holdAccumulatedMs = 0;
  session.lastHoldTick = null;
  session.lastFrame = null;
  session.debug = {
    fps: 0,
    lastFrameAt: 0,
    detections: 0,
    misses: 0,
    repCount: 0,
    lastEvent: null,
    events: [],
  };
}
