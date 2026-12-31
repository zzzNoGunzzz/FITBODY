const XP_PER_SESSION = 100;
const XP_PER_EXERCISE = 5;
const XP_PER_LEVEL = 500;
const WEEKLY_GOAL = 4;

const ACHIEVEMENT_DEFINITIONS = [
  {
    id: 'first-workout',
    title: 'Bước đầu vững chắc',
    description: 'Hoàn thành buổi tập đầu tiên.',
    metric: 'sessions',
    target: 1,
    icon: 'sparkles',
    color: 'yellow',
  },
  {
    id: 'four-workouts',
    title: 'Tạo nhịp quen thuộc',
    description: 'Hoàn thành 4 buổi tập trong một tuần.',
    metric: 'bestWeek',
    target: WEEKLY_GOAL,
    icon: 'calendar',
    color: 'blue',
  },
  {
    id: 'three-day-streak',
    title: 'Ba ngày bền bỉ',
    description: 'Tập luyện trong 3 ngày liên tiếp.',
    metric: 'bestStreak',
    target: 3,
    icon: 'flame',
    color: 'orange',
  },
  {
    id: 'one-hour',
    title: 'Một giờ cho bản thân',
    description: 'Tích lũy 60 phút vận động.',
    metric: 'minutes',
    target: 60,
    icon: 'clock',
    color: 'purple',
  },
  {
    id: 'five-workouts',
    title: 'Thói quen đang lớn lên',
    description: 'Hoàn thành 5 buổi tập.',
    metric: 'sessions',
    target: 5,
    icon: 'medal',
    color: 'lime',
  },
  {
    id: 'ten-workouts',
    title: 'Tiến bộ từng ngày',
    description: 'Hoàn thành 10 buổi tập.',
    metric: 'sessions',
    target: 10,
    icon: 'trophy',
    color: 'blue',
  },
];

function localDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function weekStartKey(date) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() + 6) % 7));
  return localDateKey(start);
}

function completedSessions(history) {
  if (!Array.isArray(history)) return [];

  const seen = new Set();
  return history.filter((session) => {
    if (!session || typeof session !== 'object' || (session.status || 'completed') !== 'completed') return false;
    const completedAt = new Date(session.completedAt);
    if (!session.completedAt || Number.isNaN(completedAt.getTime())) return false;

    const identity = session.id
      ? `id:${session.id}`
      : `session:${completedAt.toISOString()}:${session.exerciseCount || session.exercises?.length || 0}`;
    if (seen.has(identity)) return false;
    seen.add(identity);
    return true;
  });
}

function countBestWeek(sessions) {
  const counts = new Map();
  for (const session of sessions) {
    const start = weekStartKey(new Date(session.completedAt));
    counts.set(start, (counts.get(start) || 0) + 1);
  }
  return Math.max(0, ...counts.values());
}

function countBestStreak(sessions) {
  const dates = [...new Set(sessions.map((session) => localDateKey(new Date(session.completedAt))))].sort();
  let best = 0;
  let current = 0;
  let previousDay = null;

  for (const dateKey of dates) {
    const [year, month, day] = dateKey.split('-').map(Number);
    const dayNumber = Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
    current = previousDay === dayNumber - 1 ? current + 1 : 1;
    best = Math.max(best, current);
    previousDay = dayNumber;
  }

  return best;
}

function nonNegativeNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

export function getProgression(history) {
  const sessions = completedSessions(history);
  const minutes = sessions.reduce((total, session) => total + nonNegativeNumber(session.durationMinutes), 0);
  const exercises = sessions.reduce((total, session) => {
    const count = nonNegativeNumber(session.exerciseCount) || (Array.isArray(session.exercises) ? session.exercises.length : 0);
    return total + nonNegativeNumber(count);
  }, 0);
  const totalXp = sessions.length * XP_PER_SESSION + exercises * XP_PER_EXERCISE;
  const bestWeek = countBestWeek(sessions);
  const bestStreak = countBestStreak(sessions);
  const metrics = { sessions: sessions.length, minutes, bestWeek, bestStreak };
  const achievements = ACHIEVEMENT_DEFINITIONS.map((achievement) => {
    const value = metrics[achievement.metric] || 0;
    return {
      ...achievement,
      value,
      progress: Math.min(value, achievement.target),
      unlocked: value >= achievement.target,
    };
  });
  const xpIntoLevel = totalXp % XP_PER_LEVEL;

  return {
    completedSessions: sessions.length,
    totalMinutes: minutes,
    bestWeek,
    bestStreak,
    totalXp,
    level: Math.floor(totalXp / XP_PER_LEVEL) + 1,
    xpIntoLevel,
    xpForNextLevel: XP_PER_LEVEL,
    xpRemaining: XP_PER_LEVEL - xpIntoLevel,
    levelProgress: (xpIntoLevel / XP_PER_LEVEL) * 100,
    achievements,
    unlockedCount: achievements.filter((achievement) => achievement.unlocked).length,
  };
}

