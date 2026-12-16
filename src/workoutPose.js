import { getExerciseMotionType } from './exerciseMotionProfiles.js';

const GUIDE_BY_FEATURE = {
  elbow: {
    name: 'Gập và duỗi khuỷu tay',
    cameraPosition: 'Đặt điện thoại chếch bên hông để thấy vai, khuỷu tay và cổ tay.',
    start: 'Duỗi tay có kiểm soát; đường vai–khuỷu–cổ tay gần thành một đường thẳng.',
    end: 'Gập khuỷu tay đến biên độ thoải mái, sau đó duỗi về đúng vị trí bắt đầu.',
  },
  knee: {
    name: 'Gập và duỗi gối',
    cameraPosition: 'Đặt điện thoại chếch phía trước hoặc bên hông, thấy hông, gối và cổ chân.',
    start: 'Đứng vững, bàn chân đặt chắc trên sàn và gối duỗi nhẹ.',
    end: 'Hạ người bằng cách gập gối, sau đó đẩy sàn để trở về tư thế đứng.',
  },
  shoulderRaise: {
    name: 'Nâng và hạ tay',
    cameraPosition: 'Đặt điện thoại phía trước, thấy vai, khuỷu tay và hai bàn tay.',
    start: 'Thả lỏng tay cạnh thân, giữ vai thấp và thân người ổn định.',
    end: 'Nâng tay đến biên độ được hướng dẫn rồi hạ chậm về cạnh thân.',
  },
  wristFlexion: {
    name: 'Gập và duỗi cổ tay',
    cameraPosition: 'Đặt điện thoại chếch phía trước để thấy cẳng tay và bàn tay.',
    start: 'Giữ cẳng tay yên, cổ tay thẳng và không khóa khớp.',
    end: 'Gập hoặc duỗi cổ tay trong tầm thoải mái rồi trở về vị trí trung tính.',
  },
  armSpread: {
    name: 'Mở và khép tay',
    cameraPosition: 'Đặt điện thoại phía trước, thấy hai vai, khuỷu tay và cổ tay.',
    start: 'Đưa hai tay về trước ngực, khuỷu tay hơi cong và vai thả lỏng.',
    end: 'Mở tay sang hai bên trong tầm thoải mái rồi khép về trước ngực.',
  },
  shoulderTap: {
    name: 'Chạm vai luân phiên',
    cameraPosition: 'Đặt điện thoại chếch phía trước để thấy thân người và hai bàn tay.',
    start: 'Vào tư thế plank cao, siết bụng và giữ hông ổn định.',
    end: 'Nhấc một tay chạm vai đối diện, đặt tay xuống rồi đổi bên.',
  },
  legReach: {
    name: 'Duỗi và thu chân',
    cameraPosition: 'Đặt điện thoại chếch bên hông để thấy hông, gối và cổ chân.',
    start: 'Giữ thân người vững, bắt đầu với chân co trong tầm kiểm soát.',
    end: 'Duỗi chân ra sau hoặc ra trước theo hướng dẫn rồi thu về vị trí bắt đầu.',
  },
  hipRaise: {
    name: 'Nâng và hạ hông',
    cameraPosition: 'Đặt điện thoại chếch bên hông, thấy vai, hông và đầu gối.',
    start: 'Nằm vững, co gối và đặt bàn chân chắc trên sàn.',
    end: 'Siết mông nâng hông lên, giữ thân người thẳng rồi hạ xuống có kiểm soát.',
  },
  hipHinge: {
    name: 'Gập và duỗi hông',
    cameraPosition: 'Đặt điện thoại chếch bên hông để thấy đầu, vai, hông và cổ chân.',
    start: 'Đứng cao, giữ lưng trung lập và gối hơi mềm.',
    end: 'Đẩy hông ra sau, nghiêng thân với lưng thẳng rồi siết mông để đứng lên.',
  },
  torsoCurl: {
    name: 'Cuộn và hạ thân người',
    cameraPosition: 'Đặt điện thoại chếch bên hông, để toàn thân nằm gọn trong khung hình.',
    start: 'Nằm vững, giữ cổ thoải mái và siết nhẹ cơ bụng.',
    end: 'Cuộn thân về phía gối trong tầm kiểm soát rồi hạ chậm về vị trí bắt đầu.',
  },
  plank: {
    name: 'Giữ đường thẳng thân người',
    cameraPosition: 'Đặt điện thoại chếch bên hông để thấy vai, hông và cổ chân.',
    start: 'Chống tay hoặc cẳng tay chắc chắn, siết bụng và giữ đầu–vai–hông–gót chân thẳng hàng.',
    end: 'Giữ hông không võng hoặc nhô cao; với bài tĩnh, duy trì tư thế và thở đều.',
  },
  back: {
    name: 'Kéo và thả tay',
    cameraPosition: 'Đặt điện thoại chếch bên hông để thấy vai, khuỷu tay và thân người.',
    start: 'Giữ thân người vững, duỗi tay có kiểm soát mà không khóa khớp.',
    end: 'Kéo khuỷu tay về phía thân, siết nhẹ bả vai rồi đưa tay về vị trí bắt đầu.',
  },
  general: {
    name: 'Di chuyển có kiểm soát',
    cameraPosition: 'Đặt điện thoại phía trước và lùi đủ xa để thấy các khớp đang vận động.',
    start: 'Bắt đầu ở tư thế vững, giữ thân người thẳng và thư giãn.',
    end: 'Thực hiện hết biên độ được hướng dẫn rồi trở về đúng tư thế bắt đầu.',
  },
};

const HOLD_INSTRUCTION_BY_FEATURE = {
  elbow: 'Giữ khuỷu tay ở vị trí được mô tả, cổ tay thẳng và tiếp tục thở đều.',
  knee: 'Giữ gối gập theo biên độ bài tập, gối hướng cùng mũi chân và bàn chân bám sàn.',
  shoulderRaise: 'Giữ tay ở độ cao được mô tả, thả lỏng cổ và tránh nhún vai.',
  wristFlexion: 'Giữ cổ tay ở vị trí được mô tả, cẳng tay yên và không gồng quá mức.',
  armSpread: 'Giữ hai tay theo vị trí được mô tả, vai thả lỏng và thở đều.',
  shoulderTap: 'Giữ plank ổn định, siết bụng và tránh xoay hông.',
  legReach: 'Giữ chân ở điểm cuối theo hướng dẫn, thân người vững và thở đều.',
  hipRaise: 'Siết mông giữ hông nâng, không ưỡn lưng quá mức.',
  hipHinge: 'Giữ lưng trung lập, hông gập nhẹ và không nín thở.',
  torsoCurl: 'Giữ bụng siết, cổ thư giãn và tiếp tục thở đều.',
  plank: 'Giữ tư thế theo hướng dẫn, siết bụng và thở đều; dừng nếu thấy đau.',
  back: 'Giữ vai và bả vai ổn định, cổ thư giãn và thở đều.',
  general: 'Giữ đúng tư thế theo mô tả của bài tập, thở đều và dừng nếu thấy đau.',
};

function getPoseFeature(name, motion) {
  const exercise = name.toLocaleLowerCase();
  if (/gập cổ tay|duỗi cổ tay|xoay cổ tay/.test(exercise)) return 'wristFlexion';
  if (/chạm vai plank/.test(exercise)) return 'shoulderTap';
  if (/bird dog|đá chân sau|nâng chân sau|nâng chân nằm nghiêng/.test(exercise)) return 'legReach';
  if (/fly ngực|mở tay|dang tay|reverse snow angel|snow angel/.test(exercise)) return 'armSpread';
  if (/glute bridge|nâng hông|hip thrust/.test(exercise)) return 'hipRaise';
  if (/clamshell|mở gối ngang/.test(exercise)) return 'knee';
  if (/mountain climber|leo núi|nâng gối co bụng|dead bug|đạp xe|đá chân/.test(exercise)) return 'knee';
  if (/plank lên xuống|chống đẩy bả vai/.test(exercise)) return 'elbow';
  if (/pike push-up|pike push up/.test(exercise)) return 'elbow';
  if (/plank|pike|ngồi dựa tường|wall sit/.test(exercise)) {
    return /ngồi dựa tường|wall sit/.test(exercise) ? 'knee' : 'plank';
  }
  if (/gập bụng|crunch|chạm mũi chân|chạm gót|hollow|co gối ngồi|gập bụng chữ v/.test(exercise)) return 'torsoCurl';
  if (/squat|lunge|split squat|bước lên|nhón gót/.test(exercise)) return 'knee';
  if (/hip hinge|gập hông|cúi người|romanian deadlift/.test(exercise)) return 'hipHinge';
  if (/nâng tay|raise|wall angel|trượt tay|giữ tay chữ t|đẩy vai|press|kéo khăn qua đầu|xoay vòng|fly ngực|ép ngực|pullover/.test(exercise)) return 'shoulderRaise';
  if (/curl|cuốn|gập cổ tay|duỗi cổ tay|duỗi tay sau|đá tay sau|dip|chống đẩy/.test(exercise)) return 'elbow';
  if (/kéo|row|ép bả vai|snow angel/.test(exercise)) return 'back';

  if (motion === 'pushup' || motion === 'wall-pushup' || motion === 'arms' || motion === 'supine-upper') return 'elbow';
  if (motion === 'legs' || motion === 'supine-legs') return 'knee';
  if (motion === 'hinge') return 'hipHinge';
  if (motion === 'supine-core') return 'torsoCurl';
  if (motion === 'plank' || motion === 'side-plank') return 'plank';
  if (motion === 'back' || motion === 'quadruped' || motion === 'prone' || motion === 'side-lying') return 'back';
  if (motion === 'shoulders') return 'shoulderRaise';
  return 'general';
}

export function getWorkoutPoseGuide(name = '', isHold = false) {
  const motion = getExerciseMotionType(name);
  const feature = getPoseFeature(name, motion);
  const instructions = { ...(GUIDE_BY_FEATURE[feature] || GUIDE_BY_FEATURE.general) };
  const exercise = name.toLocaleLowerCase();
  let holdPose = feature;

  if (/ngồi dựa tường|wall sit/.test(exercise)) {
    holdPose = 'wall-sit';
    instructions.start = 'Tựa lưng vào tường, hai bàn chân đặt chắc và cách tường một khoảng thoải mái.';
    instructions.end = 'Trượt xuống đến độ cao phù hợp, giữ lưng tựa tường và gối hướng cùng mũi chân.';
  } else if (/giữ tư thế pike|pike hold/.test(exercise)) {
    holdPose = 'pike';
    instructions.name = 'Giữ tư thế chữ V ngược';
    instructions.cameraPosition = 'Đặt điện thoại chếch bên hông để thấy vai, hông, gối và cổ chân.';
    instructions.start = 'Chống hai tay và bàn chân chắc trên sàn, nâng hông lên cao.';
    instructions.end = 'Giữ hông cao, lưng dài và phân bố lực đều hai bàn tay; thở đều.';
  } else if (/ép ngực đẳng trường/.test(exercise)) {
    holdPose = 'press';
    instructions.name = 'Ép hai tay trước ngực';
    instructions.cameraPosition = 'Đặt điện thoại phía trước để thấy vai, khuỷu tay và hai bàn tay.';
    instructions.start = 'Đưa hai lòng bàn tay chạm nhau trước ngực, khuỷu tay hướng nhẹ ra ngoài.';
    instructions.end = 'Ép hai lòng bàn tay vào nhau với lực vừa phải, giữ vai thư giãn và thở đều.';
  } else if (/giữ tay chữ t/.test(exercise)) {
    holdPose = 'arms-raised';
    instructions.start = 'Dang hai tay sang hai bên ngang vai, khuỷu tay mềm và lòng bàn tay hướng xuống.';
    instructions.end = 'Giữ hai tay ngang vai, thả lỏng cổ và thở đều.';
  } else if (/giữ cuốn tay đẳng trường/.test(exercise)) {
    holdPose = 'elbow-flexed';
    instructions.start = 'Gập khuỷu tay đến khoảng giữa biên độ, giữ cổ tay thẳng và vai thư giãn.';
    instructions.end = 'Giữ khuỷu tay ở vị trí đã chọn, không đung đưa thân người và thở đều.';
  }

  if (isHold && !/ngồi dựa tường|wall sit|giữ tư thế pike|ép ngực đẳng trường|giữ tay chữ t|giữ cuốn tay đẳng trường/.test(exercise)) {
    instructions.end = HOLD_INSTRUCTION_BY_FEATURE[feature] || HOLD_INSTRUCTION_BY_FEATURE.general;
  }

  if (/chống đẩy|push-up/.test(exercise)) {
    instructions.cameraPosition = 'Đặt điện thoại thấp ngang sàn, phía trước hơi chếch 30–45° để thấy vai, khuỷu tay, hông và chân.';
  }

  return {
    feature,
    motion,
    holdPose,
    title: instructions.name,
    cameraPosition: instructions.cameraPosition,
    stages: [
      { label: 'Vị trí bắt đầu', instruction: instructions.start },
      { label: isHold ? 'Giữ tư thế' : 'Thực hiện động tác', instruction: instructions.end },
    ],
  };
}

export function getPoseLandmarkVisibility(landmarks, indexes) {
  if (!Array.isArray(landmarks)) return 0;
  const visible = indexes.filter((index) => (landmarks[index]?.visibility ?? 0) >= 0.55);
  return visible.length / indexes.length;
}

function angleAtJoint(first, joint, last) {
  if (!first || !joint || !last) return null;
  const a = { x: first.x - joint.x, y: first.y - joint.y };
  const b = { x: last.x - joint.x, y: last.y - joint.y };
  const denominator = Math.hypot(a.x, a.y) * Math.hypot(b.x, b.y);
  if (denominator < 0.0001) return null;
  const cosine = Math.max(-1, Math.min(1, (a.x * b.x + a.y * b.y) / denominator));
  return (Math.acos(cosine) * 180) / Math.PI;
}

function average(values) {
  const valid = values.filter(Number.isFinite);
  return valid.length ? valid.reduce((total, value) => total + value, 0) / valid.length : null;
}

function maximum(values) {
  const valid = values.filter(Number.isFinite);
  return valid.length ? Math.max(...valid) : null;
}

function getElbowFlexion(landmarks) {
  return maximum([
    getPoseLandmarkVisibility(landmarks, [11, 13, 15]) === 1 ? angleAtJoint(landmarks[11], landmarks[13], landmarks[15]) : null,
    getPoseLandmarkVisibility(landmarks, [12, 14, 16]) === 1 ? angleAtJoint(landmarks[12], landmarks[14], landmarks[16]) : null,
  ]);
}

function getKneeFlexion(landmarks) {
  return maximum([
    getPoseLandmarkVisibility(landmarks, [23, 25, 27]) === 1 ? angleAtJoint(landmarks[23], landmarks[25], landmarks[27]) : null,
    getPoseLandmarkVisibility(landmarks, [24, 26, 28]) === 1 ? angleAtJoint(landmarks[24], landmarks[26], landmarks[28]) : null,
  ]);
}

function normalizeFlexion(angle, maxFlexion = 125) {
  return angle == null ? null : Math.max(0, Math.min(1, (180 - angle) / maxFlexion));
}

export function getPoseMotionValue(landmarks, feature) {
  if (!Array.isArray(landmarks) || landmarks.length < 29) return null;

  if (feature === 'elbow') {
    if (
      getPoseLandmarkVisibility(landmarks, [11, 13, 15]) < 1
      && getPoseLandmarkVisibility(landmarks, [12, 14, 16]) < 1
    ) return null;
    return normalizeFlexion(getElbowFlexion(landmarks));
  }

  if (feature === 'knee') {
    if (
      getPoseLandmarkVisibility(landmarks, [23, 25, 27]) < 1
      && getPoseLandmarkVisibility(landmarks, [24, 26, 28]) < 1
    ) return null;
    return normalizeFlexion(getKneeFlexion(landmarks));
  }

  if (feature === 'shoulderRaise') {
    if (getPoseLandmarkVisibility(landmarks, [11, 12, 15, 16, 23, 24]) < 0.75) return null;
    const torsoLength = Math.max(0.08, Math.abs(((landmarks[23].y + landmarks[24].y) / 2) - ((landmarks[11].y + landmarks[12].y) / 2)));
    const handHeight = Math.min(landmarks[15].y, landmarks[16].y);
    const shoulderHeight = (landmarks[11].y + landmarks[12].y) / 2;
    return Math.max(0, Math.min(1, ((shoulderHeight - handHeight) / torsoLength + 0.55) / 0.7));
  }

  if (feature === 'wristFlexion') {
    if (getPoseLandmarkVisibility(landmarks, [13, 14, 15, 16, 19, 20]) < 0.75) return null;
    const wristAngles = [
      angleAtJoint(landmarks[13], landmarks[15], landmarks[19]),
      angleAtJoint(landmarks[14], landmarks[16], landmarks[20]),
    ];
    const angle = maximum(wristAngles.map((wristAngle) => wristAngle == null ? null : Math.abs(180 - wristAngle)));
    return angle == null ? null : Math.max(0, Math.min(1, angle / 55));
  }

  if (feature === 'armSpread') {
    if (getPoseLandmarkVisibility(landmarks, [11, 12, 15, 16]) < 1) return null;
    const shoulderWidth = Math.max(0.08, Math.abs(landmarks[11].x - landmarks[12].x));
    const handDistance = Math.abs(landmarks[15].x - landmarks[16].x);
    return Math.max(0, Math.min(1, (handDistance / shoulderWidth - 0.7) / 1.8));
  }

  if (feature === 'shoulderTap') {
    if (getPoseLandmarkVisibility(landmarks, [11, 12, 15, 16]) < 1) return null;
    const shoulderWidth = Math.max(0.08, Math.abs(landmarks[11].x - landmarks[12].x));
    const leftCrossDistance = Math.hypot(landmarks[15].x - landmarks[12].x, landmarks[15].y - landmarks[12].y);
    const rightCrossDistance = Math.hypot(landmarks[16].x - landmarks[11].x, landmarks[16].y - landmarks[11].y);
    return Math.max(0, Math.min(1, 1 - Math.min(leftCrossDistance, rightCrossDistance) / shoulderWidth));
  }

  if (feature === 'legReach') {
    if (getPoseLandmarkVisibility(landmarks, [23, 24, 25, 26, 27, 28]) < 0.75) return null;
    const reach = maximum([
      Math.hypot(landmarks[27].x - landmarks[23].x, landmarks[27].y - landmarks[23].y),
      Math.hypot(landmarks[28].x - landmarks[24].x, landmarks[28].y - landmarks[24].y),
    ]);
    return reach == null ? null : Math.max(0, Math.min(1, (reach - 0.25) / 0.65));
  }

  if (feature === 'hipHinge') {
    if (getPoseLandmarkVisibility(landmarks, [11, 12, 23, 24]) < 0.75) return null;
    const shoulderX = (landmarks[11].x + landmarks[12].x) / 2;
    const shoulderY = (landmarks[11].y + landmarks[12].y) / 2;
    const hipX = (landmarks[23].x + landmarks[24].x) / 2;
    const hipY = (landmarks[23].y + landmarks[24].y) / 2;
    const tilt = Math.atan2(Math.abs(shoulderX - hipX), Math.abs(shoulderY - hipY)) * (180 / Math.PI);
    return Math.max(0, Math.min(1, tilt / 65));
  }

  if (feature === 'hipRaise') {
    if (getPoseLandmarkVisibility(landmarks, [11, 12, 23, 24, 25, 26]) < 0.75) return null;
    const hipAngles = [
      angleAtJoint(landmarks[11], landmarks[23], landmarks[25]),
      angleAtJoint(landmarks[12], landmarks[24], landmarks[26]),
    ];
    const angle = average(hipAngles);
    return angle == null ? null : Math.max(0, Math.min(1, (angle - 70) / 110));
  }

  if (feature === 'torsoCurl') {
    if (getPoseLandmarkVisibility(landmarks, [11, 12, 23, 24, 25, 26]) < 0.75) return null;
    const hipAngle = average([
      angleAtJoint(landmarks[11], landmarks[23], landmarks[25]),
      angleAtJoint(landmarks[12], landmarks[24], landmarks[26]),
    ]);
    return normalizeFlexion(hipAngle, 100);
  }

  if (feature === 'plank') {
    if (getPoseLandmarkVisibility(landmarks, [11, 12, 23, 24, 27, 28]) < 0.75) return null;
    const shoulderY = (landmarks[11].y + landmarks[12].y) / 2;
    const hipY = (landmarks[23].y + landmarks[24].y) / 2;
    const ankleY = (landmarks[27].y + landmarks[28].y) / 2;
    return Math.max(0, Math.min(1, 1 - Math.abs(shoulderY - hipY) / Math.max(0.1, Math.abs(ankleY - shoulderY))));
  }

  if (feature === 'back') {
    if (getPoseLandmarkVisibility(landmarks, [11, 12, 13, 14, 15, 16]) < 0.75) return null;
    return normalizeFlexion(getElbowFlexion(landmarks));
  }

  return getPoseMotionValue(landmarks, 'shoulderRaise');
}

export function advancePoseRepState(previousState, value, timestamp) {
  const state = previousState || { origin: null, reachedOtherEnd: false, lastTransitionAt: 0 };
  if (value == null) return { state: { ...state, origin: null, reachedOtherEnd: false }, rep: false, stage: 'Hãy vào khung hình' };

  const edgeLow = value <= 0.22;
  const edgeHigh = value >= 0.68;
  const canTransition = timestamp - state.lastTransitionAt >= 350;

  if (!state.origin) {
    if (edgeLow) return { state: { origin: 'low', reachedOtherEnd: false, lastTransitionAt: timestamp }, rep: false, stage: 'Vị trí bắt đầu' };
    if (edgeHigh) return { state: { origin: 'high', reachedOtherEnd: false, lastTransitionAt: timestamp }, rep: false, stage: 'Vị trí bắt đầu' };
    return { state, rep: false, stage: 'Đưa cơ thể về vị trí bắt đầu' };
  }

  if (state.origin === 'low') {
    if (!state.reachedOtherEnd && edgeHigh && canTransition) {
      return { state: { ...state, reachedOtherEnd: true, lastTransitionAt: timestamp }, rep: false, stage: 'Đã đến cuối biên độ' };
    }
    if (state.reachedOtherEnd && edgeLow && canTransition) {
      return { state: { origin: 'low', reachedOtherEnd: false, lastTransitionAt: timestamp }, rep: true, stage: 'Rep hợp lệ' };
    }
    return { state, rep: false, stage: state.reachedOtherEnd ? 'Trở về vị trí bắt đầu' : 'Thực hiện động tác' };
  }

  if (!state.reachedOtherEnd && edgeLow && canTransition) {
    return { state: { ...state, reachedOtherEnd: true, lastTransitionAt: timestamp }, rep: false, stage: 'Đã đến cuối biên độ' };
  }
  if (state.reachedOtherEnd && edgeHigh && canTransition) {
    return { state: { origin: 'high', reachedOtherEnd: false, lastTransitionAt: timestamp }, rep: true, stage: 'Rep hợp lệ' };
  }
  return { state, rep: false, stage: state.reachedOtherEnd ? 'Trở về vị trí bắt đầu' : 'Thực hiện động tác' };
}
