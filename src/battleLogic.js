// Fitness Battle mode definitions and helper logic.
// Battle Mode vs an AI sparring partner is explicitly a COMPUTER-GENERATED
// opponent (clearly labelled "Đối thủ ảo / AI"), never presented as real player data.
// Real asynchronous battles against other players are not implemented here
// because there is no matchmaking backend.

export const BATTLE_MODES = [
  { id: 'solo', label: 'Solo', desc: 'Tập một mình, tự đặt mục tiêu.' },
  { id: 'challenge', label: 'Challenge', desc: 'Thử thách hoàn thành mục tiêu trong thời gian quy định.' },
  { id: 'battle', label: 'Battle', desc: 'Thi đấu với đối thủ ảo (AI) theo nhịp độ ước tính.', badge: 'ĐỐI THỦ ẢO' },
];

export const OPPONENT_LEVELS = [
  { id: 'easy', label: 'Dễ', pacePerRepMs: 3200 },
  { id: 'normal', label: 'Thường', pacePerRepMs: 2400 },
  { id: 'hard', label: 'Khó', pacePerRepMs: 1700 },
];

export function getBattleMode(modeId) {
  return BATTLE_MODES.find((mode) => mode.id === modeId) || BATTLE_MODES[0];
}

export function getOpponentLevel(levelId) {
  return OPPONENT_LEVELS.find((level) => level.id === levelId) || OPPONENT_LEVELS[1];
}

/**
 * Deterministic, transparent AI opponent model.
 * The opponent performs reps at its configured pace; it only advances while
 * the battle clock is running. This is a stated estimate (not real data).
 */
export function computeOpponentReps({ elapsedMs, levelId, targetReps = 20, durationMs = 60000 }) {
  const level = getOpponentLevel(levelId);
  const safeElapsed = Math.max(0, Math.min(durationMs, elapsedMs));
  const raw = Math.floor(safeElapsed / level.pacePerRepMs);
  return Math.min(targetReps, Math.max(0, raw));
}

/**
 * Score: 10 points per valid rep, plus form bonus (up to 30%) and a small
 * completion bonus when reaching the target inside the time limit.
 * Invalid reps (not counted by AI) earn 0 points.
 */
export function computeScore({ reps, targetReps, formScore = 1, completed = false }) {
  const base = reps * 10;
  const formBonus = Math.round(base * Math.max(0, Math.min(1, formScore)) * 0.3);
  const completionBonus = completed ? 50 : 0;
  return base + formBonus + completionBonus;
}

export function formatCountdown(msRemaining) {
  const totalSeconds = Math.max(0, Math.ceil(msRemaining / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function getBattleOutcome({ mode, reps, targetReps, opponentReps }) {
  if (mode === 'battle') {
    if (reps > opponentReps) return { result: 'win', label: 'Bạn thắng' };
    if (reps < opponentReps) return { result: 'lose', label: 'Bạn thua' };
    return { result: 'draw', label: 'Hòa' };
  }
  if (reps >= targetReps) return { result: 'complete', label: 'Hoàn thành mục tiêu!' };
  return { result: 'incomplete', label: 'Chưa đạt mục tiêu' };
}
