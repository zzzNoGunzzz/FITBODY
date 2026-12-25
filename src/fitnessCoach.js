// AI Fitness Coach: turns analyzer output into a single, prioritised, friendly cue.
// Rules:
//  - Never comment when detection confidence is low.
//  - Show only the single most important cue at a time.
//  - Avoid medical/diagnostic language.
//  - Provide positive reinforcement when form is good.

const SEVERITY_ORDER = { error: 0, warning: 1, info: 2 };

const GENERIC_GOOD = {
  'push-up': 'Tư thế hiện tại đã đạt yêu cầu. Giữ thân người thẳng và tiếp tục.',
  plank: 'Tư thế plank ổn định. Siết bụng và thở đều.',
  squat: 'Tư thế tốt. Hãy hạ sâu có kiểm soát và đẩy sàn để đứng lên.',
  'bicep-curl': 'Tư thế ổn định. Giữ khuỷu tay gần thân và cuốn tay chậm.',
};

const STAGE_CUES = {
  'no-pose': 'Camera chưa nhận diện đầy đủ cơ thể. Hãy vào giữa khung hình.',
  ready: 'Đã nhận diện. Bắt đầu chuyển động khi bạn sẵn sàng.',
  moving: 'Tiếp tục chuyển động có kiểm soát.',
  'end-reached': 'Đã đến cuối biên độ. Từ từ trở về vị trí bắt đầu.',
  adjust: 'Điều chỉnh tư thế theo hướng dẫn.',
  hold: 'Giữ tư thế ổn định và thở đều.',
  rep: 'Hoàn thành một lần hợp lệ!',
};

const SPEED_CUE = {
  'push-up': 'Hãy kiểm soát chuyển động chậm hơn.',
  squat: 'Hạ người chậm và có kiểm soát.',
  'bicep-curl': 'Chuyển động quá nhanh. Hãy cuốn chậm và đều hơn.',
};

export function pickCoachCue({ kindId, analysis, confidence, stage, lastRepAt, now, formScore }) {
  const minConfidence = 0.6;
  if (!analysis || confidence == null || confidence < minConfidence) {
    return { tone: 'warning', text: STAGE_CUES['no-pose'], code: 'no-pose' };
  }

  const issues = [...(analysis.formIssues || [])].sort(
    (a, b) => (SEVERITY_ORDER[a.severity] ?? 9) - (SEVERITY_ORDER[b.severity] ?? 9),
  );

  if (issues.length) {
    const top = issues[0];
    return { tone: top.severity === 'error' ? 'error' : 'warning', text: top.message, code: top.code };
  }

  // Detect overly fast reps (rep happened too soon after previous).
  if (lastRepAt && now && lastRepAt > 0 && now - lastRepAt < 450 && SPEED_CUE[kindId]) {
    return { tone: 'warning', text: SPEED_CUE[kindId], code: 'too-fast' };
  }

  if (stage === 'rep') {
    return { tone: 'success', text: STAGE_CUES.rep, code: 'rep' };
  }

  if (formScore != null && formScore >= 0.8 && stage !== 'no-pose') {
    return { tone: 'success', text: GENERIC_GOOD[kindId] || 'Tư thế hiện tại đã đạt yêu cầu.', code: 'good-form' };
  }

  return { tone: 'info', text: STAGE_CUES[stage] || STAGE_CUES.moving, code: stage || 'moving' };
}
