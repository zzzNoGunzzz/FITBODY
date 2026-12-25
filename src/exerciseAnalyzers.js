// Exercise analysis: geometry helpers + rep/hold state machines with form checks.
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
// Geometry
// ---------------------------------------------------------------------------

export function visible(landmarks, index, threshold = VISIBILITY_THRESHOLD) {
  const point = landmarks?.[index];
  return Boolean(point) && (point.visibility ?? 0) >= threshold;
}

export function averageVisibility(landmarks, indexes) {
  if (!Array.isArray(landmarks) || !indexes.length) return 0;
  return indexes.filter((index) => visible(landmarks, index, 0)).length / indexes.length;
}

export function averagePoint(points) {
  const valid = points.filter(Boolean);
  if (!valid.length) return null;
  const sum = valid.reduce((acc, point) => ({ x: acc.x + point.x, y: acc.y + point.y, z: acc.z + (point.z || 0) }), { x: 0, y: 0, z: 0 });
  return { x: sum.x / valid.length, y: sum.y / valid.length, z: sum.z / valid.length };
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

/** Side pick: use the side where the required landmarks are more visible. */
export function pickSide(landmarks, indexesBySide) {
  function sideScore(indexes) {
    if (!indexes.every((index) => visible(landmarks, index))) return -1;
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

// ---------------------------------------------------------------------------
// Rep/hold state machine
// ---------------------------------------------------------------------------

/**
 * Generic state machine.
 * phases: idle -> ready (start position) -> moving -> bottom/reached -> moving -> rep (back to start)
 * A rep is counted only on a full cycle: start -> oppositeExtreme -> start.
 */
export function createRepMachine({ startExtreme = 'low', upThreshold = 0.72, downThreshold = 0.32, minCycleMs = 600, staleMs = 3000 } = {}) {
  return {
    phase: 'idle', // 'idle' | 'ready' | 'down' | 'up'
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

/**
 * Advance a rep machine.
 * `value` is normalised 0..1 where 0 = start/extended position and 1 = contracted/bottom
 * for most movements; for push-up we pass `1 - value` so that 1 = chest down.
 */
export function advanceRep(machine, value, timestamp) {
  if (value == null || !Number.isFinite(value)) {
    return { machine: { ...machine, lastValue: null }, rep: false, stage: 'no-pose' };
  }
  const stale = timestamp - machine.lastValidAt > machine.staleMs && machine.lastValidAt !== 0;
  let next = { ...machine, lastValidAt: timestamp };
  if (stale) {
    // Pose lost for too long: restart the cycle but never count.
    next = { ...next, phase: 'idle', reachedOtherSide: false, lastExtreme: null };
  }

  const atStart = value <= machine.downThreshold; // extended / top
  const atEnd = value >= machine.upThreshold; // contracted / bottom
  let rep = false;
  let stage = next.phase;

  if (next.phase === 'idle') {
    if (atStart) {
      next = { ...next, phase: 'ready', lastExtreme: 'start', reachedOtherSide: false, lastChangeAt: timestamp };
      stage = 'ready';
    } else if (atEnd) {
      // User began from the bottom position; allow counting once they go up and down again.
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

// ---------------------------------------------------------------------------
// PUSH-UP
// ---------------------------------------------------------------------------

/**
 * Push-up side-view analysis.
 * Landmarks: shoulder, elbow, wrist (arm angle), hip, ankle (body line).
 * Returns a normalised contraction value: 1 when chest near floor (elbow ~90deg).
 */
export function analyzePushup(landmarks) {
  if (!Array.isArray(landmarks)) return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể. Hãy đặt camera ngang bên hông và vào khung hình.')] };
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_SHOULDER, LANDMARK.LEFT_ELBOW, LANDMARK.LEFT_WRIST, LANDMARK.LEFT_HIP, LANDMARK.LEFT_ANKLE],
    right: [LANDMARK.RIGHT_SHOULDER, LANDMARK.RIGHT_ELBOW, LANDMARK.RIGHT_WRIST, LANDMARK.RIGHT_HIP, LANDMARK.RIGHT_ANKLE],
  });
  if (!side) {
    return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện đầy đủ vai, khuỷu tay, hông và cổ chân.')], confidence: 0 };
  }
  const idx = side === 'left'
    ? { shoulder: 11, elbow: 13, wrist: 15, hip: 23, knee: 25, ankle: 27 }
    : { shoulder: 12, elbow: 14, wrist: 16, hip: 24, knee: 26, ankle: 28 };
  const shoulder = landmarks[idx.shoulder];
  const elbow = landmarks[idx.elbow];
  const wrist = landmarks[idx.wrist];
  const hip = landmarks[idx.hip];
  const ankle = landmarks[idx.ankle];
  const confidence = averageVisibility(landmarks, Object.values(idx));

  if (confidence < 0.75) {
    return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Hãy đặt camera ngang bên hông để thấy rõ toàn bộ cơ thể.')] };
  }

  const elbowAngle = angleDeg(shoulder, elbow, wrist);
  if (elbowAngle == null) return { ...EMPTY_RESULT, confidence };

  // contraction: 1 at ~85° (bottom), 0 at >=160° (top)
  const contraction = clamp((160 - elbowAngle) / 75, 0, 1);

  // Body line: shoulder -> hip -> ankle should be ~180°
  const bodyAngle = angleDeg(shoulder, hip, ankle);
  const issues = [];
  if (bodyAngle != null) {
    if (bodyAngle < 155) {
      // Check whether hips sag (hip lower than the line) or pike up (hip higher).
      const lineY = shoulder.y + ((ankle.y - shoulder.y) * (hip.x - shoulder.x)) / Math.max(1e-6, ankle.x - shoulder.x);
      // In image coords y grows downwards. hip.y > lineY => hip is lower (sagging).
      if (hip.y > lineY + 0.035) issues.push(issue('hips-sag', 'error', 'Hông bị võng. Hãy siết bụng và giữ thân người thẳng.'));
      else if (hip.y < lineY - 0.035) issues.push(issue('hips-high', 'error', 'Hông nâng quá cao. Hạ hông xuống ngang vai – cổ chân.'));
      else issues.push(issue('body-unstable', 'error', 'Thân người chưa ổn định. Giữ vai – hông – cổ chân thẳng hàng.'));
    }
  } else {
    issues.push(issue('body-unstable', 'warning', 'Không đủ điểm khớp để kiểm tra độ thẳng thân người.'));
  }

  const formScore = clamp(1 - Math.max(0, 155 - (bodyAngle ?? 180)) / 45, 0, 1);

  return {
    stage: contraction >= 0.75 ? 'down' : contraction <= 0.25 ? 'up' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore,
    confidence,
    issues,
    metrics: { elbowAngle, bodyAngle, contraction },
  };
}

// ---------------------------------------------------------------------------
// SQUAT
// ---------------------------------------------------------------------------

export function analyzeSquat(landmarks) {
  if (!Array.isArray(landmarks)) return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_HIP, LANDMARK.LEFT_KNEE, LANDMARK.LEFT_ANKLE, LANDMARK.LEFT_SHOULDER],
    right: [LANDMARK.RIGHT_HIP, LANDMARK.RIGHT_KNEE, LANDMARK.RIGHT_ANKLE, LANDMARK.RIGHT_SHOULDER],
  });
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
  if (confidence < 0.75) {
    return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Hãy lùi camera để thấy toàn thân từ vai đến bàn chân.')] };
  }

  const kneeAngle = angleDeg(hip, knee, ankle);
  const hipAngle = angleDeg(shoulder, hip, knee);
  if (kneeAngle == null) return { ...EMPTY_RESULT, confidence };

  // contraction: 1 when deep (knee ~90°), 0 when standing (~170°)
  const contraction = clamp((170 - kneeAngle) / 80, 0, 1);
  const issues = [];

  // Knee valgus: knees collapse inward (front view only — both sides visible).
  if (visible(landmarks, 25) && visible(landmarks, 26) && visible(landmarks, 23) && visible(landmarks, 24)) {
    const hipWidth = Math.abs(landmarks[23].x - landmarks[24].x);
    const kneeWidth = Math.abs(landmarks[25].x - landmarks[26].x);
    if (hipWidth > 0.05 && kneeWidth < hipWidth * 0.6 && contraction > 0.4) {
      issues.push(issue('knee-valgus', 'error', 'Đầu gối có xu hướng đổ vào trong. Hãy đẩy gối ra theo hướng mũi chân.'));
    }
  }

  // Torso lean: trunk angle vs vertical should stay near 0..45°
  const trunkAngle = Math.abs(Math.atan2(Math.abs(hip.x - shoulder.x), Math.abs(hip.y - shoulder.y)) * 180 / Math.PI);
  if (trunkAngle > 55 && contraction > 0.4) {
    issues.push(issue('torso-unstable', 'warning', 'Lưng mất sự ổn định. Giữ ngực mở và lưng thẳng hơn.'));
  }

  // Depth: if at bottom contraction is between 0.35 and 0.7, cue depth.
  const metrics = { kneeAngle, hipAngle, contraction, trunkAngle };
  return {
    stage: contraction >= 0.75 ? 'down' : contraction <= 0.25 ? 'up' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore: clamp(1 - (issues.some((i) => i.severity === 'error') ? 0.35 : 0) - Math.max(0, 0.75 - contraction) * 0.2, 0, 1),
    confidence,
    issues,
    metrics,
  };
}

// ---------------------------------------------------------------------------
// PLANK
// ---------------------------------------------------------------------------

export function analyzePlank(landmarks) {
  if (!Array.isArray(landmarks)) return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_SHOULDER, LANDMARK.LEFT_ELBOW, LANDMARK.LEFT_HIP, LANDMARK.LEFT_ANKLE],
    right: [LANDMARK.RIGHT_SHOULDER, LANDMARK.RIGHT_ELBOW, LANDMARK.RIGHT_HIP, LANDMARK.RIGHT_ANKLE],
  });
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
  if (confidence < 0.75) {
    return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Hãy đặt camera ngang để thấy toàn bộ đường nét cơ thể.')] };
  }
  const bodyAngle = angleDeg(shoulder, hip, ankle);
  if (bodyAngle == null) return { ...EMPTY_RESULT, confidence };

  const issues = [];
  const lineY = shoulder.y + ((ankle.y - shoulder.y) * (hip.x - shoulder.x)) / Math.max(1e-6, ankle.x - shoulder.x);
  if (bodyAngle < 155) {
    if (hip.y > lineY + 0.035) issues.push(issue('hips-sag', 'error', 'Hông bị võng xuống. Hãy siết bụng và nâng hông lên ngang vai – cổ chân.'));
    else if (hip.y < lineY - 0.035) issues.push(issue('hips-high', 'error', 'Hông quá cao. Hạ hông xuống để thân người thẳng.'));
    else issues.push(issue('body-unstable', 'error', 'Thân người mất sự ổn định. Hãy siết bụng và giữ thân thẳng.'));
  }
  // Shoulder should be over the elbow (vertical alignment).
  const horizontalOffset = Math.abs((shoulder.x - elbow.x));
  if (horizontalOffset > 0.12) {
    issues.push(issue('shoulder-elbow', 'warning', 'Vai chưa ở trên khuỷu tay. Hãy đặt vai thẳng hàng với khuỷu tay.'));
  }

  const isGood = bodyAngle >= 160 && horizontalOffset <= 0.12;
  return {
    stage: isGood ? 'hold' : 'adjust',
    rep: false,
    holdSeconds: 0,
    formScore: isGood ? 1 : clamp(1 - (160 - bodyAngle) / 40 - Math.max(0, horizontalOffset - 0.12), 0, 1),
    confidence,
    issues,
    metrics: { bodyAngle, horizontalOffset },
    ready: isGood,
  };
}

// ---------------------------------------------------------------------------
// BICEP CURL
// ---------------------------------------------------------------------------

export function analyzeBicepCurl(landmarks) {
  if (!Array.isArray(landmarks)) return { ...EMPTY_RESULT, issues: [issue('no-body', 'warning', 'Camera chưa nhận diện được cơ thể.')] };
  const side = pickSide(landmarks, {
    left: [LANDMARK.LEFT_SHOULDER, LANDMARK.LEFT_ELBOW, LANDMARK.LEFT_WRIST, LANDMARK.LEFT_HIP],
    right: [LANDMARK.RIGHT_SHOULDER, LANDMARK.RIGHT_ELBOW, LANDMARK.RIGHT_WRIST, LANDMARK.RIGHT_HIP],
  });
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
  if (confidence < 0.75) {
    return { ...EMPTY_RESULT, confidence, issues: [issue('low-visibility', 'warning', 'Hãy đặt camera chính diện hoặc chếch 45° để thấy vai, khuỷu tay và cổ tay.')] };
  }
  const elbowAngle = angleDeg(shoulder, elbow, wrist);
  if (elbowAngle == null) return { ...EMPTY_RESULT, confidence };
  const contraction = clamp((160 - elbowAngle) / 95, 0, 1);

  const issues = [];
  // Swinging: monitor shoulder/hip horizontal shift between frames is handled by caller;
  // here check if the elbow is far away from torso (elbow drifts forward).
  const torsoAngle = angleDeg(shoulder, hip, { x: hip.x, y: shoulder.y, z: hip.z });
  const elbowOffset = Math.abs(elbow.x - shoulder.x);
  if (elbowOffset > 0.16) {
    issues.push(issue('elbow-drift', 'warning', 'Khuỷu tay di chuyển quá nhiều. Hãy giữ khuỷu tay gần thân người.'));
  }
  if (torsoAngle != null && torsoAngle > 25) {
    issues.push(issue('swing', 'warning', 'Người tập đang dùng thân người để tạo đà. Hãy đứng vững và cuốn tay bằng tay trước.'));
  }
  return {
    stage: contraction >= 0.75 ? 'up' : contraction <= 0.25 ? 'down' : 'moving',
    rep: false,
    holdSeconds: 0,
    formScore: clamp(1 - (issues.length ? 0.2 : 0) - Math.max(0, 0.75 - contraction) * 0.2, 0, 1),
    confidence,
    issues,
    metrics: { elbowAngle, contraction, torsoAngle, elbowOffset },
  };
}
