const PUSHUP_REFERENCE = 'https://www.acefitness.org/resources/everyone/exercise-library/41/push-up/';

const PROFILE_BY_MOTION = {
  'wall-pushup': {
    angles: {
      elbowTopDegrees: 5,
      elbowBottomDegrees: 82,
      elbowFlareDegrees: 38,
      bodyFloorDegrees: 82,
      shoulderFlexionDegrees: 45,
    },
    validation: {
      elbowTopRange: [0, 10],
      elbowBottomRange: [77, 87],
      bodyFloorRange: [75, 90],
    },
    reference: null,
  },
  pushup: {
    angles: {
      elbowTopDegrees: 5,
      elbowBottomDegrees: 85,
      elbowFlareDegrees: 40,
      shoulderFlexionDegrees: 90,
      bodyFloorDegrees: 6,
    },
    validation: {
      elbowTopRange: [0, 10],
      elbowBottomRange: [80, 90],
      bodyFloorRange: [0, 12],
    },
    reference: PUSHUP_REFERENCE,
  },
  legs: {
    angles: {
      hipFlexionBottomDegrees: 70,
      kneeFlexionBottomDegrees: 90,
      lungeHipFrontDegrees: 65,
      lungeKneeFrontDegrees: 90,
      lungeHipRearDegrees: 15,
      lungeKneeRearDegrees: 20,
      torsoFlexionDegrees: 7,
    },
    validation: null,
    reference: null,
  },
  hinge: {
    angles: {
      torsoFlexionDegrees: 40,
      hipExtensionDegrees: -9,
      elbowFlexionDegrees: 8,
    },
    validation: null,
    reference: null,
  },
  arms: {
    angles: {
      curlElbowFlexionDegrees: 110,
      extensionElbowFlexionDegrees: 53,
      overheadShoulderFlexionDegrees: 132,
      tricepsShoulderFlexionDegrees: 41,
      shoulderFlexionDegrees: 26,
    },
    validation: null,
    reference: null,
  },
  shoulders: {
    angles: {
      pressShoulderAbductionDegrees: 120,
      frontRaiseShoulderAbductionDegrees: 47,
      lateralRaiseShoulderAbductionDegrees: 57,
      pressElbowFlexionDegrees: 37,
      shoulderFlexionDegrees: 26,
    },
    validation: null,
    reference: null,
  },
  back: {
    angles: {
      rowShoulderExtensionDegrees: 24,
      rowElbowFlexionDegrees: 90,
      torsoFlexionDegrees: 30,
    },
    validation: null,
    reference: null,
  },
  standing: {
    angles: {
      shoulderFlexionDegrees: 26,
      elbowFlexionDegrees: 0,
      torsoFlexionDegrees: 0,
    },
    validation: null,
    reference: null,
  },
};

const DEFAULT_CYCLE = Object.freeze({ eccentricFraction: 0.55 });

export function getExerciseMotionType(name = '') {
  const exercise = name.toLocaleLowerCase();
  if (/chống đẩy.*tường|wall push-up/.test(exercise)) return 'wall-pushup';
  if (/pike push-up|giữ tư thế pike/.test(exercise)) return 'pike';
  if (/plank nghiêng|side plank/.test(exercise)) return 'side-plank';
  if (/clamshell|nâng chân nằm nghiêng/.test(exercise)) return 'side-lying';
  if (/xoay ngoài vai nằm nghiêng/.test(exercise)) return 'side-lying';
  if (/chống đẩy|push-up/.test(exercise)) return 'pushup';
  if (/plank|mountain climber|bear plank|chạm vai plank|plank lên xuống/.test(exercise)) return 'plank';
  if (/ép ngực nằm|fly ngực nằm|pullover nằm|duỗi tay sau nằm/.test(exercise)) return 'supine-upper';
  if (/gập bụng|dead bug|chạm mũi chân|chạm gót|đá chân|hollow|co gối ngồi|gập bụng chữ v/.test(exercise)) return 'supine-core';
  if (/glute bridge|cuộn gân kheo|nằm nghiêng/.test(exercise)) return 'supine-legs';
  if (/bird dog|mèo-bò|đá chân sau|mở gối ngang|tư thế em bé/.test(exercise)) return 'quadruped';
  if (/superman|reverse snow angel|nằm sấp|prone cobra|bơi trên sàn|kéo khuỷu nằm sấp/.test(exercise)) return 'prone';
  if (/squat|lunge|split squat|bước lên|ngồi dựa tường|nhón gót|đi bộ gót/.test(exercise)) return 'legs';
  if (/hip hinge|gập hông|kéo .* cúi người|kéo ba lô|kéo chai nước cúi/.test(exercise)) return 'hinge';
  if (/curl|cuốn|gập cổ tay|duỗi cổ tay|đá tay sau|duỗi tay sau|dip/.test(exercise)) return 'arms';
  if (/vai|nâng tay|đẩy vai|wall angel|trượt tay|giữ tay chữ t|xoay vòng|kéo khăn qua đầu/.test(exercise)) return 'shoulders';
  if (/kéo khăn|kéo ba lô|ép bả vai|kéo chai nước|kéo khuỷu/.test(exercise)) return 'back';
  return 'standing';
}

export function getExerciseMotionProfile(name = '') {
  const motion = getExerciseMotionType(name);
  return {
    motion,
    cycle: DEFAULT_CYCLE,
    angles: PROFILE_BY_MOTION[motion]?.angles || {},
    validation: PROFILE_BY_MOTION[motion]?.validation || null,
    reference: PROFILE_BY_MOTION[motion]?.reference || null,
  };
}

export function getMovementProgress(phase, eccentricFraction = DEFAULT_CYCLE.eccentricFraction) {
  const normalizedPhase = ((phase % 1) + 1) % 1;
  const eccentricEnd = Math.min(0.9, Math.max(0.1, eccentricFraction));
  const isLowering = normalizedPhase <= eccentricEnd;
  const phaseProgress = isLowering
    ? normalizedPhase / eccentricEnd
    : (normalizedPhase - eccentricEnd) / (1 - eccentricEnd);
  const easedProgress = phaseProgress * phaseProgress * (3 - 2 * phaseProgress);
  return isLowering ? easedProgress : 1 - easedProgress;
}
