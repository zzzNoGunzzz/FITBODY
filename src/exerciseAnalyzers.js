// Exercise analysis: geometry helpers, landmark smoothing, rep/hold state machines,
// and biomechanical form analyzers for camera-trackable exercises.
// Pure functions only (no DOM / MediaPipe imports) so this module is unit-testable
// in Node and runs identically in the browser.

export const LANDMARK = {
  NOSE: 0,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_ELBOW: 13,
  RIGHT_ELBOW: 14,
  LEFT_WRIST: 15,
  RIGHT_WRIST: 16,
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
  LEFT_KNEE: 25,
  RIGHT_KNEE: 26,
  LEFT_ANKLE: 27,
  RIGHT_ANKLE: 28,
  LEFT_HEEL: 29,
  RIGHT_HEEL: 30,
  LEFT_FOOT_INDEX: 31,
  RIGHT_FOOT_INDEX: 32,
};

export const VISIBILITY_THRESHOLD = 0.5;

// ---------------------------------------------------------------------------
// Geometry & Smoothing
// ---------------------------------------------------------------------------

export function visible(landmarks, index, threshold = VISIBILITY_THRESHOLD) {
  const point = landmarks?.[index];
  return Boolean(point) && (point.visibility ?? 0) >= threshold;
}

/**
 * Real mean visibility across the given landmark indexes (0..1).
 * (Fixes previous bug where visible(..., 0) always returned true.)
 */
export function averageVisibility(landmarks, indexes) {
  if (!Array.isArray(landmarks) || !indexes.length) return 0;
  let sum = 0;
  for (let i = 0; i < indexes.length; i += 1) {
    const point = landmarks[indexes[i]];
    sum += point ? clamp(point.visibility ?? 0, 0, 1) : 0;
  }
  return sum / indexes.length;
}

export function averagePoint(points) {
  const valid = points.filter(Boolean);
  if (!valid.length) return null;
  const sum = valid.reduce(
    (acc, point) => ({
      x: acc.x + point.x,
      y: acc.y + point.y,
      z: acc.z + (point.z || 0),
      visibility: acc.visibility + (point.visibility ?? 1),
    }),
    { x: 0, y: 0, z: 0, visibility: 0 },
  );
  return {
    x: sum.x / valid.length,
    y: sum.y / valid.length,
    z: sum.z / valid.length,
    visibility: sum.visibility / valid.length,
  };
}

/** Interior angle (degrees) at `joint` between `first` and `last`. */
export function angleDeg(first, joint, last) {
  if (!first || !joint || !last) return null;
  const ax = first.x - joint.x;
  const ay = first.y - joint.y;
  const az = (first.z || 0) - (joint.z || 0);
  const bx = last.x - joint.x;
  const by = last.y - joint.y;
  const bz = (last.z || 0) - (joint.z || 0);
  const magA = Math.hypot(ax, ay, az);
  const magB = Math.hypot(bx, by, bz);
  if (magA < 1e-6 || magB < 1e-6) return null;
  const cosine = Math.max(-1, Math.min(1, (ax * bx + ay * by + az * bz) / (magA * magB)));
  return (Math.acos(cosine) * 180) / Math.PI;
}

/** Signed perpendicular deviation from line (a -> b) for point p (2D image coords). */
function expectedLineY(a, b, p) {
  const dx = b.x - a.x;
  if (Math.abs(dx) < 1e-4) {
    // Nearly vertical body (or degenerate x): fall back to midpoint Y.
    return (a.y + b.y) / 2;
  }
  const t = clamp((p.x - a.x) / dx, -0.5, 1.5);
  return a.y + (b.y - a.y) * t;
}

/** Pick the side whose required landmarks are more visible. */
export function pickSide(landmarks, indexesBySide, threshold = VISIBILITY_THRESHOLD) {
  function sideScore(indexes) {
    if (!indexes.every((index) => visible(landmarks, index, threshold))) return -1;
    return indexes.reduce((sum, index) => sum + (landmarks[index].visibility ?? 0), 0);
  }
  const leftScore = sideScore(indexesBySide.left);
  const rightScore = sideScore(indexesBySide.right);
  if (leftScore < 0 && rightScore < 0) return null;
  return leftScore >= rightScore ? 'left' : 'right';
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Exponential Moving Average (EMA) smoother for 33 pose landmarks.
 * Smooths jitter while preserving fast real movements via dt-adaptive alpha.
 */
export function createLandmarkSmoother() {
  return { prev: null, lastAt: 0 };
}

export function smoothLandmarks(smoother, landmarks, timestamp, tauMs = 60) {
  if (!Array.isArray(landmarks) || landmarks.length === 0) {
    smoother.prev = null;
    smoother.lastAt = 0;
    return null;
  }
  if (!smoother.prev || smoother.prev.length !== landmarks.length || timestamp - smoother.lastAt > 500) {
    smoother.prev = landmarks.map((p) => ({ x: p.x, y: p.y, z: p.z || 0, visibility: p.visibility ?? 0 }));
    smoother.lastAt = timestamp;
    return smoother.prev;
  }
  const dt = Math.max(1, timestamp - smoother.lastAt);
  const baseAlpha = clamp(dt / (tauMs + dt), 0.18, 0.72);
  const out = new Array(landmarks.length);
  for (let i = 0; i < landmarks.length; i += 1) {
    const cur = landmarks[i];
    const prv = smoother.prev[i];
    // Speed-aware alpha: move faster during rapid motion, smooth harder when still.
    const dist = Math.hypot(cur.x - prv.x, cur.y - prv.y);
    const alpha = clamp(baseAlpha + dist * 2.5, 0.18, 0.9);
    out[i] = {
      x: prv.x + (cur.x - prv.x) * alpha,
      y: prv.y + (cur.y - prv.y) * alpha,
      z: prv.z + ((cur.z || 0) - prv.z) * alpha,
      visibility: cur.visibility ?? 0,
    };
  }
  smoother.prev = out;
  smoother.lastAt = timestamp;
  return out;
}

// ---------------------------------------------------------------------------
// Legacy generic rep state machine (kept exported for unit tests & compatibility)
// ---------------------------------------------------------------------------

export function createRepMachine({
  startExtreme = 'low',
  upThreshold = 0.72,
  downThreshold = 0.32,
  minCycleMs = 600,
  staleMs = 3000,
} = {}) {
  return {
    phase: 'idle',
    lastExtreme: null,
    lastValue: null,
    lastValidAt: 0,
    lastChangeAt: 0,
    lastRepAt: 0,
    reachedOtherSide: false,
    rep: false,
    upThreshold,
    downThreshold,
    minCycleMs,
    staleMs,
    startExtreme,
  };
}

export function advanceRep(machine, value, timestamp) {
  if (value == null || !Number.isFinite(value)) {
    return { machine: { ...machine, lastValue: null }, rep: false, stage: 'no-pose' };
  }
  const stale = timestamp - machine.lastValidAt > machine.staleMs && machine.lastValidAt !== 0;
  let next = { ...machine, lastValidAt: timestamp };
  if (stale) {
    next = { ...next, phase: 'idle', reachedOtherSide: false, lastExtreme: null };
  }

  const atStart = value <= machine.downThreshold;
  const atEnd = value >= machine.upThreshold;
  let rep = false;
  let stage = next.phase;

  if (next.phase === 'idle') {
    if (atStart) {
      next = { ...next, phase: 'ready', lastExtreme: 'start', reachedOtherSide: false, lastChangeAt: timestamp };
      stage = 'ready';
    } else if (atEnd) {
      next = { ...next, phase: 'ready', lastExtreme: 'end', reachedOtherSide: false, lastChangeAt: timestamp };
      stage = 'ready';
    } else {
      stage = 'moving';
    }
  } else if (next.phase === 'ready') {
    if (next.lastExtreme === 'start' && atEnd) {
      next = { ...next, phase: 'end-reached', reachedOtherSide: true, lastChangeAt: timestamp };
      stage = 'end-reached';
    } else if (next.lastExtreme === 'end' && atStart) {
      next = { ...next, phase: 'end-reached', reachedOtherSide: true, lastChangeAt: timestamp };
      stage = 'end-reached';
    } else {
      stage = 'moving';
    }
  } else if (next.phase === 'end-reached') {
    const back = next.lastExtreme === 'start' ? atStart : atEnd;
    if (back && timestamp - next.lastChangeAt >= machine.minCycleMs) {
      rep = timestamp - next.lastRepAt >= machine.minCycleMs;
      next = {
        ...next,
        phase: 'ready',
        reachedOtherSide: false,
        lastChangeAt: timestamp,
        lastRepAt: rep ? timestamp : next.lastRepAt,
      };
      stage = rep ? 'rep' : 'ready';
    } else {
      stage = 'moving';
    }
  }

  next.lastValue = value;
  return { machine: next, rep, stage };
}

// ---------------------------------------------------------------------------
// Production Adaptive Rep Detection State Machine
// ---------------------------------------------------------------------------
//
// Explicit cycle stages (configurable labels per exercise):
//   READY -> DESCENDING (or FLEXING) -> BOTTOM (or CONTRACTED) -> ASCENDING (or EXTENDING) -> REP_COMPLETED
//
// Anti-noise & anti-duplicate guarantees:
//  - Hysteresis bands: leaving start requires crossing `startExitThreshold`,
//    entering peak requires crossing `upThreshold`, leaving peak requires
//    dropping below `peakExitThreshold`, returning to start requires `downThreshold`.
//  - `edgeHoldMs`: brief hold confirmation at the peak/start extreme prevents
//    single-frame glitches from completing a phase.
//  - `minCycleMs`: minimum full-cycle duration (rejects rapid jitter/bouncing).
//  - `cooldownMs`: minimum gap after a completed rep before the next rep counts.
//  - `minRange`: minimum observed contraction span (rejects partial movements).
//  - `staleMs`: pose loss longer than staleMs resets the cycle cleanly without counting.
//  - Emits explicit `event` objects so Debug Mode & tests can verify every transition!

const DEFAULT_PHASE_LABELS = {
  ready: 'READY',
  outgoing: 'DESCENDING',
  peak: 'BOTTOM',
  returning: 'ASCENDING',
  completed: 'REP_COMPLETED',
  noPose: 'NO_POSE',
};

export function createAdaptiveRepMachine(config = {}) {
  const downThreshold = config.downThreshold ?? 0.25;
  const upThreshold = config.upThreshold ?? 0.72;
  const hysteresis = config.hysteresis ?? 0.08;
  return {
    baseDownThreshold: downThreshold,
    baseUpThreshold: upThreshold,
    downThreshold,
    upThreshold,
    startExitThreshold: config.startExitThreshold ?? Math.min(0.42, downThreshold + hysteresis),
    peakExitThreshold: config.peakExitThreshold ?? Math.max(0.58, upThreshold - hysteresis),
    minCycleMs: config.minCycleMs ?? 550,
    minPhaseMs: config.minPhaseMs ?? 120,
    cooldownMs: config.cooldownMs ?? 250,
    edgeHoldMs: config.edgeHoldMs ?? 80,
    minRange: config.minRange ?? 0.45,
    staleMs: config.staleMs ?? 3000,
    labels: { ...DEFAULT_PHASE_LABELS, ...(config.labels || {}) },

    // Dynamic state
    phase: 'idle', // 'idle' | 'ready' | 'outgoing' | 'peak' | 'returning'
    cycleStartedAt: 0,
    peakEnteredAt: 0,
    peakConfirmedAt: 0,
    startHoldSince: 0,
    peakHoldSince: 0,
    lastValidAt: 0,
    lastRepAt: -100000,
    cycleMin: 1,
    cycleMax: 0,
    lastValue: null,

    // Adaptive calibration across completed reps (never corrupted by a single outlier)
    completedCycleRanges: [],
    totalReps: 0,
  };
}

function updateAdaptiveRange(machine, minVal, maxVal) {
  const span = maxVal - minVal;
  if (span < machine.minRange) return;
  const nextRanges = [...machine.completedCycleRanges, { minVal, maxVal }];
  if (nextRanges.length > 6) nextRanges.shift();
  machine.completedCycleRanges = nextRanges;
  if (nextRanges.length >= 2) {
    const avgMin = nextRanges.reduce((s, r) => s + r.minVal, 0) / nextRanges.length;
    const avgMax = nextRanges.reduce((s, r) => s + r.maxVal, 0) / nextRanges.length;
    const avgSpan = avgMax - avgMin;
    if (avgSpan >= machine.minRange) {
      // Blend conservatively with base thresholds so partial reps can never shrink the bar too much.
      const adaptedDown = clamp(avgMin + avgSpan * 0.22, machine.baseDownThreshold - 0.05, 0.35);
      const adaptedUp = clamp(avgMax - avgSpan * 0.20, 0.62, machine.baseUpThreshold + 0.08);
      machine.downThreshold = adaptedDown;
      machine.upThreshold = Math.max(adaptedDown + 0.32, adaptedUp);
      machine.startExitThreshold = Math.min(0.45, machine.downThreshold + 0.08);
      machine.peakExitThreshold = Math.max(0.55, machine.upThreshold - 0.08);
    }
  }
}

export function advanceAdaptiveRep(machine, value, timestamp) {
  if (value == null || !Number.isFinite(value)) {
    return {
      machine: {
        ...machine,
        phase: 'idle',
        startHoldSince: 0,
        peakHoldSince: 0,
        lastValue: null,
      },
      rep: false,
      stage: 'no-pose',
      stateLabel: machine.labels.noPose,
      event: null,
    };
  }

  const next = { ...machine };
  let event = null;
  let rep = false;
  let stage = next.phase;

  // Reset cycle cleanly if pose was lost for too long.
  if (next.lastValidAt !== 0 && timestamp - next.lastValidAt > next.staleMs) {
    next.phase = 'idle';
    next.cycleStartedAt = 0;
    next.peakEnteredAt = 0;
    next.peakConfirmedAt = 0;
    next.startHoldSince = 0;
    next.peakHoldSince = 0;
    next.cycleMin = value;
    next.cycleMax = value;
    event = { type: 'stale-reset', timestamp, reason: 'pose-lost' };
  }
  next.lastValidAt = timestamp;
  next.lastValue = value;

  const atStart = value <= next.downThreshold;
  const pastStartExit = value >= next.startExitThreshold;
  const atPeak = value >= next.upThreshold;
  const pastPeakExit = value <= next.peakExitThreshold;

  // Track edge hold timers.
  if (atStart) {
    if (!next.startHoldSince) next.startHoldSince = timestamp;
  } else {
    next.startHoldSince = 0;
  }
  if (atPeak) {
    if (!next.peakHoldSince) next.peakHoldSince = timestamp;
  } else {
    next.peakHoldSince = 0;
  }

  const startHeld = atStart && timestamp - next.startHoldSince >= next.edgeHoldMs;
  const peakHeld = atPeak && timestamp - next.peakHoldSince >= next.edgeHoldMs;

  if (next.phase === 'idle') {
    // Establish initial start position before counting begins.
    if (startHeld || (atStart && next.edgeHoldMs === 0)) {
      next.phase = 'ready';
      next.cycleMin = value;
      next.cycleMax = value;
      next.cycleStartedAt = 0;
      stage = 'ready';
      event = { type: 'ready', timestamp, value };
    } else {
      stage = 'adjust';
    }
  } else if (next.phase === 'ready') {
    next.cycleMin = Math.min(next.cycleMin, value);
    next.cycleMax = Math.max(next.cycleMax, value);
    if (pastStartExit) {
      next.phase = 'outgoing';
      next.cycleStartedAt = timestamp;
      next.peakEnteredAt = 0;
      next.peakConfirmedAt = 0;
      stage = 'moving';
      event = { type: 'movement-start', timestamp, value };
    } else {
      stage = 'ready';
    }
  } else if (next.phase === 'outgoing') {
    next.cycleMin = Math.min(next.cycleMin, value);
    next.cycleMax = Math.max(next.cycleMax, value);
    if (peakHeld) {
      const phaseDuration = timestamp - next.cycleStartedAt;
      if (phaseDuration >= next.minPhaseMs) {
        next.phase = 'peak';
        next.peakEnteredAt = next.peakHoldSince || timestamp;
        next.peakConfirmedAt = timestamp;
        stage = 'down';
        event = { type: 'peak-reached', timestamp, value, phaseDuration };
      } else {
        stage = 'moving';
      }
    } else if (atStart && !atPeak) {
      // Returned to start without reaching peak -> partial rep rejected.
      const span = next.cycleMax - next.cycleMin;
      event = span > 0.18
        ? { type: 'rep-rejected', timestamp, reason: 'partial-range', range: span }
        : null;
      next.phase = 'ready';
      next.cycleMin = value;
      next.cycleMax = value;
      next.cycleStartedAt = 0;
      stage = 'ready';
    } else {
      stage = 'moving';
    }
  } else if (next.phase === 'peak') {
    next.cycleMax = Math.max(next.cycleMax, value);
    if (pastPeakExit) {
      next.phase = 'returning';
      stage = 'moving';
      event = { type: 'returning', timestamp, value };
    } else {
      stage = 'down';
    }
  } else if (next.phase === 'returning') {
    next.cycleMin = Math.min(next.cycleMin, value);
    next.cycleMax = Math.max(next.cycleMax, value);

    if (atPeak && !atStart) {
      // Reversed back down before finishing ascent -> stay in peak.
      next.phase = 'peak';
      stage = 'down';
    } else if (startHeld) {
      const cycleDuration = timestamp - next.cycleStartedAt;
      const sinceLastRep = timestamp - next.lastRepAt;
      const range = next.cycleMax - next.cycleMin;

      if (cycleDuration < next.minCycleMs) {
        event = { type: 'rep-rejected', timestamp, reason: 'too-fast', duration: cycleDuration };
      } else if (sinceLastRep < next.cooldownMs) {
        event = { type: 'rep-rejected', timestamp, reason: 'cooldown', sinceLastRep };
      } else if (range < next.minRange) {
        event = { type: 'rep-rejected', timestamp, reason: 'partial-range', range };
      } else {
        rep = true;
        next.totalReps += 1;
        next.lastRepAt = timestamp;
        updateAdaptiveRange(next, next.cycleMin, next.cycleMax);
        event = {
          type: 'rep-completed',
          timestamp,
          repNumber: next.totalReps,
          duration: cycleDuration,
          range,
        };
      }

      next.phase = 'ready';
      next.cycleStartedAt = 0;
      next.peakEnteredAt = 0;
      next.peakConfirmedAt = 0;
      next.cycleMin = value;
      next.cycleMax = value;
      stage = rep ? 'rep' : 'ready';
    } else {
      stage = 'moving';
    }
  }

  let stateLabel = next.labels.ready;
  if (rep) stateLabel = next.labels.completed;
  else if (next.phase === 'idle') stateLabel = 'ADJUSTING';
  else if (next.phase === 'ready') stateLabel = next.labels.ready;
  else if (next.phase === 'outgoing') stateLabel = next.labels.outgoing;
  else if (next.phase === 'peak') stateLabel = next.labels.peak;
  else if (next.phase === 'returning') stateLabel = next.labels.returning;

  return { machine: next, rep, stage, stateLabel, event };
}

// ---------------------------------------------------------------------------
// Form analysis result helper
// ---------------------------------------------------------------------------

const EMPTY_RESULT = {
  stage: 'no-pose',
  rep: false,
  holdSeconds: 0,
  formScore: 0,
  confidence: 0,
  issues: [],
  metrics: {},
};

function issue(code, severity, message) {
  return { code, severity, message };
}

function bodyLineIssue(shoulder, hip, ankle) {
  const bodyAngle = angleDeg(shoulder, hip, ankle);
  if (bodyAngle == null) {
    return { bodyAngle: null, issueItem: issue('body-unstable', 'warning', 'Không đủ điểm khớp để kiểm tra độ thẳng thân người.') };
  }
  if (bodyAngle < 155) {
    const lineY = expectedLineY(shoulder, ankle, hip);
    if (hip.y > lineY + 0.03) {
      return { bodyAngle, issueItem: issue('hips-sag', 'error', 'Hông đang bị võng xuống. Hãy siết bụng giữ thân thẳng.') };
    }
    if (hip.y < lineY - 0.03) {
      return { bodyAngle, issueItem: issue('hips-high', 'error', 'Bạn đang nâng hông quá cao. Hạ hông ngang vai – cổ chân.') };
    }
    return { bodyAngle, issueItem: issue('body-unstable', 'error', 'Thân người chưa ổn định. Giữ vai – hông – cổ chân thẳng hàng.') };
  }
  return { bodyAngle, issueItem: null };
}

// ---------------------------------------------------------------------------
// PUSH-UP (side or 45° view)
// ---------------------------------------------------------------------------

export function analyzePushup(landmarks) {
  if (!Array.isArray(landmarks)) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể. Hãy đặt camera ngang bên hông.')] };
  }
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_SHOULDER, LANDMARK.LEFT_ELBOW, LANDMARK.LEFT_WRIST, LANDMARK.LEFT_HIP],
    right: [LANDMARK.RIGHT_SHOULDER, LANDMARK.RIGHT_ELBOW, LANDMARK.RIGHT_WRIST, LANDMARK.RIGHT_HIP],
  }, 0.4);
  if (!side) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa thấy đủ vai, khuỷu tay và hông.')], confidence: 0 };
  }
  const idx = side === 'left'
    ? { shoulder: 11, elbow: 13, wrist: 15, hip: 23, ankle: 27 }
    : { shoulder: 12, elbow: 14, wrist: 16, hip: 24, ankle: 28 };
  const shoulder = landmarks[idx.shoulder];
  const elbow = landmarks[idx.elbow];
  const wrist = landmarks[idx.wrist];
  const hip = landmarks[idx.hip];
  const ankle = landmarks[idx.ankle];
  const armConfidence = averageVisibility(landmarks, [idx.shoulder, idx.elbow, idx.wrist]);
  const fullConfidence = averageVisibility(landmarks, Object.values(idx));
  const confidence = visible(landmarks, idx.ankle, 0.4) ? fullConfidence : armConfidence * 0.9;

  if (armConfidence < 0.5) {
    return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Hãy điều chỉnh góc quay để thấy rõ vai, khuỷu tay và cổ tay.')] };
  }

  const elbowAngle = angleDeg(shoulder, elbow, wrist);
  if (elbowAngle == null) return { ...EMPTY_RESULT, confidence };

  // contraction: 1 when elbow <= 90° (bottom), 0 when elbow >= 162° (top)
  const contraction = clamp((162 - elbowAngle) / 72, 0, 1);

  const issues = [];
  let bodyAngle = null;
  if (visible(landmarks, idx.hip, 0.45) && visible(landmarks, idx.ankle, 0.45)) {
    const check = bodyLineIssue(shoulder, hip, ankle);
    bodyAngle = check.bodyAngle;
    if (check.issueItem) issues.push(check.issueItem);
  }

  const formScore = clamp(
    1 - (bodyAngle != null ? Math.max(0, 155 - bodyAngle) / 45 : 0),
    0,
    1,
  );

  return {
    stage: contraction >= 0.72 ? 'down' : contraction <= 0.25 ? 'up' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore,
    confidence,
    issues,
    metrics: { elbowAngle, bodyAngle, contraction },
  };
}

// ---------------------------------------------------------------------------
// SQUAT / LUNGE
// ---------------------------------------------------------------------------

export function analyzeSquat(landmarks) {
  if (!Array.isArray(landmarks)) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  }
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_HIP, LANDMARK.LEFT_KNEE, LANDMARK.LEFT_ANKLE, LANDMARK.LEFT_SHOULDER],
    right: [LANDMARK.RIGHT_HIP, LANDMARK.RIGHT_KNEE, LANDMARK.RIGHT_ANKLE, LANDMARK.RIGHT_SHOULDER],
  }, 0.4);
  if (!side) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa thấy hông, đầu gối và cổ chân.')], confidence: 0 };
  }
  const idx = side === 'left'
    ? { shoulder: 11, hip: 23, knee: 25, ankle: 27 }
    : { shoulder: 12, hip: 24, knee: 26, ankle: 28 };
  const shoulder = landmarks[idx.shoulder];
  const hip = landmarks[idx.hip];
  const knee = landmarks[idx.knee];
  const ankle = landmarks[idx.ankle];
  const confidence = averageVisibility(landmarks, Object.values(idx));
  if (confidence < 0.5) {
    return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Hãy lùi camera để thấy toàn thân từ vai đến bàn chân.')] };
  }

  const kneeAngle = angleDeg(hip, knee, ankle);
  const hipAngle = angleDeg(shoulder, hip, knee);
  if (kneeAngle == null) return { ...EMPTY_RESULT, confidence };

  // contraction: 1 when deep (knee ~92°), 0 when standing (~168°)
  const contraction = clamp((168 - kneeAngle) / 76, 0, 1);
  const issues = [];

  // Knee valgus (front view when both hips & knees are clearly visible).
  if (visible(landmarks, 25, 0.5) && visible(landmarks, 26, 0.5) && visible(landmarks, 23, 0.5) && visible(landmarks, 24, 0.5)) {
    const hipWidth = Math.abs(landmarks[23].x - landmarks[24].x);
    const kneeWidth = Math.abs(landmarks[25].x - landmarks[26].x);
    if (hipWidth > 0.05 && kneeWidth < hipWidth * 0.62 && contraction > 0.35) {
      issues.push(issue('knee-valgus', 'error', 'Hãy kiểm soát đầu gối, đẩy gối theo hướng mũi chân.'));
    }
  }

  const trunkAngle = Math.abs(Math.atan2(Math.abs(hip.x - shoulder.x), Math.max(1e-4, Math.abs(hip.y - shoulder.y))) * 180 / Math.PI);
  if (trunkAngle > 52 && contraction > 0.35) {
    issues.push(issue('torso-unstable', 'warning', 'Hãy giữ lưng ổn định và mở ngực khi hạ người.'));
  }

  const metrics = { kneeAngle, hipAngle, contraction, trunkAngle };
  return {
    stage: contraction >= 0.72 ? 'down' : contraction <= 0.25 ? 'up' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore: clamp(1 - (issues.some((i) => i.severity === 'error') ? 0.35 : 0) - (issues.some((i) => i.severity === 'warning') ? 0.15 : 0), 0, 1),
    confidence,
    issues,
    metrics,
  };
}

export function analyzeLunge(landmarks) {
  const base = analyzeSquat(landmarks);
  if (base.stage === 'no-pose') return base;
  // Use the deeper (more bent) knee when both legs are visible.
  const leftKnee = visible(landmarks, 23, 0.4) && visible(landmarks, 25, 0.4) && visible(landmarks, 27, 0.4)
    ? angleDeg(landmarks[23], landmarks[25], landmarks[27])
    : null;
  const rightKnee = visible(landmarks, 24, 0.4) && visible(landmarks, 26, 0.4) && visible(landmarks, 28, 0.4)
    ? angleDeg(landmarks[24], landmarks[26], landmarks[28])
    : null;
  const angles = [leftKnee, rightKnee].filter((a) => a != null);
  if (!angles.length) return base;
  const kneeAngle = Math.min(...angles);
  const contraction = clamp((168 - kneeAngle) / 76, 0, 1);
  return {
    ...base,
    stage: contraction >= 0.7 ? 'down' : contraction <= 0.25 ? 'up' : 'moving',
    metrics: { ...base.metrics, kneeAngle, contraction },
  };
}

// ---------------------------------------------------------------------------
// PLANK / WALL SIT (hold mode)
// ---------------------------------------------------------------------------

export function analyzePlank(landmarks) {
  if (!Array.isArray(landmarks)) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  }
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_SHOULDER, LANDMARK.LEFT_ELBOW, LANDMARK.LEFT_HIP, LANDMARK.LEFT_ANKLE],
    right: [LANDMARK.RIGHT_SHOULDER, LANDMARK.RIGHT_ELBOW, LANDMARK.RIGHT_HIP, LANDMARK.RIGHT_ANKLE],
  }, 0.4);
  if (!side) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện đủ vai, hông và cổ chân.')], confidence: 0 };
  }
  const idx = side === 'left'
    ? { shoulder: 11, elbow: 13, hip: 23, ankle: 27 }
    : { shoulder: 12, elbow: 14, hip: 24, ankle: 28 };
  const shoulder = landmarks[idx.shoulder];
  const elbow = landmarks[idx.elbow];
  const hip = landmarks[idx.hip];
  const ankle = landmarks[idx.ankle];
  const confidence = averageVisibility(landmarks, Object.values(idx));
  if (confidence < 0.5) {
    return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Hãy đặt camera ngang để thấy toàn bộ đường nét cơ thể.')] };
  }

  const issues = [];
  const { bodyAngle, issueItem } = bodyLineIssue(shoulder, hip, ankle);
  if (bodyAngle == null) return { ...EMPTY_RESULT, confidence };
  if (issueItem) issues.push(issueItem);

  const horizontalOffset = Math.abs(shoulder.x - elbow.x);
  if (horizontalOffset > 0.14) {
    issues.push(issue('shoulder-elbow', 'warning', 'Hãy đặt vai thẳng hàng phía trên khuỷu tay.'));
  }

  const isGood = bodyAngle >= 158 && horizontalOffset <= 0.14;
  return {
    stage: isGood ? 'hold' : 'adjust',
    rep: false,
    holdSeconds: 0,
    formScore: isGood ? 1 : clamp(1 - Math.max(0, 158 - bodyAngle) / 40 - Math.max(0, horizontalOffset - 0.14), 0, 1),
    confidence,
    issues,
    metrics: { bodyAngle, horizontalOffset },
    ready: isGood,
  };
}

export function analyzeWallSit(landmarks) {
  const squat = analyzeSquat(landmarks);
  if (squat.stage === 'no-pose') return { ...squat, ready: false };
  const kneeAngle = squat.metrics?.kneeAngle;
  const isGood = kneeAngle != null && kneeAngle >= 70 && kneeAngle <= 125;
  const issues = [...squat.issues];
  if (kneeAngle != null && kneeAngle > 125) {
    issues.push(issue('shallow-depth', 'warning', 'Hãy hạ hông thấp hơn đến khi gối gần vuông góc.'));
  }
  return {
    ...squat,
    stage: isGood ? 'hold' : 'adjust',
    ready: isGood,
    issues,
    formScore: isGood ? Math.max(0.85, squat.formScore) : squat.formScore * 0.7,
  };
}

// ---------------------------------------------------------------------------
// BICEP CURL
// ---------------------------------------------------------------------------

export function analyzeBicepCurl(landmarks) {
  if (!Array.isArray(landmarks)) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  }
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_SHOULDER, LANDMARK.LEFT_ELBOW, LANDMARK.LEFT_WRIST, LANDMARK.LEFT_HIP],
    right: [LANDMARK.RIGHT_SHOULDER, LANDMARK.RIGHT_ELBOW, LANDMARK.RIGHT_WRIST, LANDMARK.RIGHT_HIP],
  }, 0.4);
  if (!side) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa thấy vai, khuỷu tay và cổ tay.')], confidence: 0 };
  }
  const idx = side === 'left'
    ? { shoulder: 11, elbow: 13, wrist: 15, hip: 23 }
    : { shoulder: 12, elbow: 14, wrist: 16, hip: 24 };
  const shoulder = landmarks[idx.shoulder];
  const elbow = landmarks[idx.elbow];
  const wrist = landmarks[idx.wrist];
  const hip = landmarks[idx.hip];
  const confidence = averageVisibility(landmarks, Object.values(idx));
  if (confidence < 0.5) {
    return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Hãy đặt camera chính diện hoặc chếch 45° để thấy rõ tay.')] };
  }
  const elbowAngle = angleDeg(shoulder, elbow, wrist);
  if (elbowAngle == null) return { ...EMPTY_RESULT, confidence };
  // contraction: 1 at ~55° (fully curled), 0 at >=158° (arm extended)
  const contraction = clamp((158 - elbowAngle) / 100, 0, 1);

  const issues = [];
  const torsoAngle = angleDeg(shoulder, hip, { x: hip.x, y: hip.y - 0.25, z: hip.z || 0 });
  const elbowOffset = Math.abs(elbow.x - shoulder.x);
  if (elbowOffset > 0.16) {
    issues.push(issue('elbow-drift', 'warning', 'Giữ khuỷu tay cố định gần thân người.'));
  }
  if (torsoAngle != null && torsoAngle > 22) {
    issues.push(issue('swing', 'warning', 'Hạn chế dùng lưng lấy đà khi cuốn tay.'));
  }
  return {
    stage: contraction >= 0.72 ? 'up' : contraction <= 0.25 ? 'down' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore: clamp(1 - (issues.length ? 0.2 : 0), 0, 1),
    confidence,
    issues,
    metrics: { elbowAngle, contraction, torsoAngle, elbowOffset },
  };
}

// ---------------------------------------------------------------------------
// SHOULDER RAISE (lateral / front / Y raise)
// ---------------------------------------------------------------------------

export function analyzeShoulderRaise(landmarks) {
  if (!Array.isArray(landmarks)) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  }
  const leftOk = visible(landmarks, 11, 0.4) && visible(landmarks, 15, 0.4) && visible(landmarks, 23, 0.4);
  const rightOk = visible(landmarks, 12, 0.4) && visible(landmarks, 16, 0.4) && visible(landmarks, 24, 0.4);
  if (!leftOk && !rightOk) {
    return { ...EMPTY_RESULT, confidence: 0, issues: [issue('no-body', 'warning', 'Hãy đứng chính diện để thấy hai vai, hông và cổ tay.')] };
  }
  const used = [];
  const angles = [];
  if (leftOk) {
    used.push(11, 13, 15, 23);
    const a = angleDeg(landmarks[23], landmarks[11], landmarks[15]);
    if (a != null) angles.push(a);
  }
  if (rightOk) {
    used.push(12, 14, 16, 24);
    const a = angleDeg(landmarks[24], landmarks[12], landmarks[16]);
    if (a != null) angles.push(a);
  }
  if (!angles.length) return { ...EMPTY_RESULT, confidence: 0 };
  const confidence = averageVisibility(landmarks, used);
  if (confidence < 0.5) {
    return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Đứng lùi lại để camera thấy rõ vai, tay và hông.')] };
  }
  const shoulderAngle = Math.max(...angles);
  // 0 at ~20° (arms down by sides), 1 at ~88° (arms raised to shoulder height)
  const contraction = clamp((shoulderAngle - 20) / 68, 0, 1);

  const issues = [];
  if (shoulderAngle > 125) {
    issues.push(issue('shoulder-shrug', 'warning', 'Nâng tay ngang vai là đủ, tránh nhún vai quá cao.'));
  }
  return {
    stage: contraction >= 0.72 ? 'up' : contraction <= 0.22 ? 'down' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore: clamp(1 - (issues.length ? 0.15 : 0), 0, 1),
    confidence,
    issues,
    metrics: { shoulderAngle, contraction },
  };
}

// ---------------------------------------------------------------------------
// SHOULDER PRESS / OVERHEAD EXTENSION
// ---------------------------------------------------------------------------

export function analyzeShoulderPress(landmarks) {
  if (!Array.isArray(landmarks)) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  }
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_SHOULDER, LANDMARK.LEFT_ELBOW, LANDMARK.LEFT_WRIST],
    right: [LANDMARK.RIGHT_SHOULDER, LANDMARK.RIGHT_ELBOW, LANDMARK.RIGHT_WRIST],
  }, 0.4);
  if (!side) {
    return { ...EMPTY_RESULT, confidence: 0, issues: [issue('no-body', 'warning', 'Camera chưa thấy vai, khuỷu tay và cổ tay.')] };
  }
  const idx = side === 'left' ? { shoulder: 11, elbow: 13, wrist: 15 } : { shoulder: 12, elbow: 14, wrist: 16 };
  const confidence = averageVisibility(landmarks, Object.values(idx));
  if (confidence < 0.5) return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Chỉnh góc camera để thấy rõ phần thân trên và tay.')] };

  const shoulder = landmarks[idx.shoulder];
  const elbow = landmarks[idx.elbow];
  const wrist = landmarks[idx.wrist];
  const elbowAngle = angleDeg(shoulder, elbow, wrist);
  if (elbowAngle == null) return { ...EMPTY_RESULT, confidence };
  // Combined signal: arm extending up (wrist above shoulder & elbow opening)
  const heightNorm = clamp((shoulder.y - wrist.y) / 0.22, 0, 1);
  const extNorm = clamp((elbowAngle - 85) / 85, 0, 1);
  const contraction = clamp(heightNorm * 0.55 + extNorm * 0.45, 0, 1);

  return {
    stage: contraction >= 0.72 ? 'up' : contraction <= 0.25 ? 'down' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore: 1,
    confidence,
    issues: [],
    metrics: { elbowAngle, heightNorm, contraction },
  };
}

// ---------------------------------------------------------------------------
// CRUNCH / CORE FLEXION
// ---------------------------------------------------------------------------

export function analyzeCrunch(landmarks) {
  if (!Array.isArray(landmarks)) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  }
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_SHOULDER, LANDMARK.LEFT_HIP, LANDMARK.LEFT_KNEE],
    right: [LANDMARK.RIGHT_SHOULDER, LANDMARK.RIGHT_HIP, LANDMARK.RIGHT_KNEE],
  }, 0.4);
  if (!side) return { ...EMPTY_RESULT, confidence: 0, issues: [issue('no-body', 'warning', 'Đặt camera ngang để thấy vai, hông và đầu gối.')] };
  const idx = side === 'left' ? { shoulder: 11, hip: 23, knee: 25 } : { shoulder: 12, hip: 24, knee: 26 };
  const confidence = averageVisibility(landmarks, Object.values(idx));
  if (confidence < 0.5) return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Hãy điều chỉnh camera thấy rõ vai, hông và gối.')] };

  const hipAngle = angleDeg(landmarks[idx.shoulder], landmarks[idx.hip], landmarks[idx.knee]);
  if (hipAngle == null) return { ...EMPTY_RESULT, confidence };
  // 0 when torso open (~135°+), 1 when flexed tightly (~70°)
  const contraction = clamp((135 - hipAngle) / 65, 0, 1);

  return {
    stage: contraction >= 0.7 ? 'up' : contraction <= 0.25 ? 'down' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore: 1,
    confidence,
    issues: [],
    metrics: { hipAngle, contraction },
  };
}

// ---------------------------------------------------------------------------
// GLUTE BRIDGE
// ---------------------------------------------------------------------------

export function analyzeGluteBridge(landmarks) {
  if (!Array.isArray(landmarks)) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  }
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_SHOULDER, LANDMARK.LEFT_HIP, LANDMARK.LEFT_KNEE],
    right: [LANDMARK.RIGHT_SHOULDER, LANDMARK.RIGHT_HIP, LANDMARK.RIGHT_KNEE],
  }, 0.4);
  if (!side) return { ...EMPTY_RESULT, confidence: 0, issues: [issue('no-body', 'warning', 'Đặt camera ngang bên hông để thấy vai, hông và gối.')] };
  const idx = side === 'left' ? { shoulder: 11, hip: 23, knee: 25 } : { shoulder: 12, hip: 24, knee: 26 };
  const confidence = averageVisibility(landmarks, Object.values(idx));
  if (confidence < 0.5) return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Điều chỉnh camera để thấy vai, hông và đầu gối.')] };

  const hipAngle = angleDeg(landmarks[idx.shoulder], landmarks[idx.hip], landmarks[idx.knee]);
  if (hipAngle == null) return { ...EMPTY_RESULT, confidence };
  // 0 when resting on floor (~115°), 1 when hip extended straight (~175°)
  const contraction = clamp((hipAngle - 115) / 60, 0, 1);
  const issues = [];
  if (hipAngle > 192) {
    issues.push(issue('body-unstable', 'warning', 'Không ưỡn thắt lưng quá cao, siết mông giữ thẳng.'));
  }

  return {
    stage: contraction >= 0.72 ? 'up' : contraction <= 0.25 ? 'down' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore: clamp(1 - (issues.length ? 0.2 : 0), 0, 1),
    confidence,
    issues,
    metrics: { hipAngle, contraction },
  };
}

// ---------------------------------------------------------------------------
// HIP HINGE
// ---------------------------------------------------------------------------

export function analyzeHipHinge(landmarks) {
  if (!Array.isArray(landmarks)) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  }
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_SHOULDER, LANDMARK.LEFT_HIP, LANDMARK.LEFT_KNEE],
    right: [LANDMARK.RIGHT_SHOULDER, LANDMARK.RIGHT_HIP, LANDMARK.RIGHT_KNEE],
  }, 0.4);
  if (!side) return { ...EMPTY_RESULT, confidence: 0, issues: [issue('no-body', 'warning', 'Đặt camera ngang để thấy vai, hông và gối.')] };
  const idx = side === 'left' ? { shoulder: 11, hip: 23, knee: 25 } : { shoulder: 12, hip: 24, knee: 26 };
  const confidence = averageVisibility(landmarks, Object.values(idx));
  if (confidence < 0.5) return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Điều chỉnh camera để thấy toàn thân từ vai đến chân.')] };

  const hipAngle = angleDeg(landmarks[idx.shoulder], landmarks[idx.hip], landmarks[idx.knee]);
  if (hipAngle == null) return { ...EMPTY_RESULT, confidence };
  // 0 when standing tall (~172°), 1 when hinged (~95°)
  const contraction = clamp((172 - hipAngle) / 77, 0, 1);

  return {
    stage: contraction >= 0.7 ? 'down' : contraction <= 0.25 ? 'up' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore: 1,
    confidence,
    issues: [],
    metrics: { hipAngle, contraction },
  };
}

// ---------------------------------------------------------------------------
// CALF RAISE
// ---------------------------------------------------------------------------

export function analyzeCalfRaise(landmarks) {
  if (!Array.isArray(landmarks)) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  }
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_KNEE, LANDMARK.LEFT_ANKLE, LANDMARK.LEFT_HEEL, LANDMARK.LEFT_FOOT_INDEX],
    right: [LANDMARK.RIGHT_KNEE, LANDMARK.RIGHT_ANKLE, LANDMARK.RIGHT_HEEL, LANDMARK.RIGHT_FOOT_INDEX],
  }, 0.4);
  if (!side) return { ...EMPTY_RESULT, confidence: 0, issues: [issue('no-body', 'warning', 'Đặt camera ngang thấy rõ gối, cổ chân và bàn chân.')] };
  const idx = side === 'left'
    ? { knee: 25, ankle: 27, heel: 29, toe: 31 }
    : { knee: 26, ankle: 28, heel: 30, toe: 32 };
  const confidence = averageVisibility(landmarks, Object.values(idx));
  if (confidence < 0.5) return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Đặt camera thấp hơn để thấy rõ gót chân và mũi chân.')] };

  const heel = landmarks[idx.heel];
  const toe = landmarks[idx.toe];
  const shinLen = Math.max(0.08, Math.hypot(landmarks[idx.knee].x - landmarks[idx.ankle].x, landmarks[idx.knee].y - landmarks[idx.ankle].y));
  const heelLift = (toe.y - heel.y) / shinLen;
  // 0 when heel flat, 1 when lifted clearly
  const contraction = clamp((heelLift - 0.0) / 0.18, 0, 1);

  return {
    stage: contraction >= 0.65 ? 'up' : contraction <= 0.25 ? 'down' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore: 1,
    confidence,
    issues: [],
    metrics: { heelLift, contraction },
  };
}
