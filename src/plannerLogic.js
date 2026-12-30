export const DAY_LABELS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
export const DAY_FULL_LABELS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];

function hashText(value = '') {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 100003;
  }
  return hash;
}

/**
 * Combo = danh sách bài tập soạn sẵn theo chủ đề.
 * Mỗi bài được tham chiếu bằng tên (trùng với tên bài trong GROUPS) để luôn dùng
 * được cấu hình rep/hiệp hiện tại của người dùng.
 */
export const WORKOUT_COMBOS = [
  {
    id: 'quick-start',
    name: 'Khởi động nhanh',
    subtitle: 'Làm nóng toàn thân, mở khóa khớp và đánh thức cơ bụng.',
    level: 'Dễ',
    minutes: 12,
    icon: 'spark',
    exerciseNames: [
      'Chống đẩy tì tường',
      'Nâng tay ngang',
      'Squat cơ bản',
      'Plank cơ bản',
      'Glute bridge',
    ],
  },
  {
    id: 'chest-arm-pump',
    name: 'Ngực & Tay bơm máu',
    subtitle: 'Đẩy ngực và cuốn tay với thời gian nghỉ ngắn cho cảm giác căng đầy.',
    level: 'Cơ bản',
    minutes: 22,
    icon: 'flame',
    exerciseNames: [
      'Chống đẩy cơ bản',
      'Chống đẩy rộng tay',
      'Chống đẩy dốc lên',
      'Dip với ghế',
      'Curl tay với chai nước',
    ],
  },
  {
    id: 'legs-glutes',
    name: 'Chân & Mông vững chãi',
    subtitle: 'Chuỗi bài cho đùi trước, đùi sau và mông, kết thúc bằng giãn gân kheo.',
    level: 'Cơ bản',
    minutes: 24,
    icon: 'mountain',
    exerciseNames: [
      'Squat cơ bản',
      'Lunge tại chỗ',
      'Glute bridge',
      'Sumo squat',
      'Nhón gót đứng',
    ],
  },
  {
    id: 'core-balance',
    name: 'Core thép · Bụng phẳng',
    subtitle: 'Tăng độ ổn định thân người, hỗ trợ lưng dưới và giữ dáng.',
    level: 'Cơ bản',
    minutes: 18,
    icon: 'shield',
    exerciseNames: [
      'Plank cơ bản',
      'Dead bug',
      'Gập bụng',
      'Plank nghiêng',
      'Mountain climber',
    ],
  },
  {
    id: 'back-posture',
    name: 'Lưng khỏe · Dáng đẹp',
    subtitle: 'Mở vai, siết lưng giữa và chỉnh tư thế cho những ngày làm việc lâu.',
    level: 'Cơ bản',
    minutes: 20,
    icon: 'feather',
    exerciseNames: [
      'Superman hold',
      'Bird dog',
      'Reverse snow angel',
      'Kéo ba lô cúi người',
      'Mèo-bò',
    ],
  },
  {
    id: 'full-body-burn',
    name: 'Toàn thân đốt mỡ',
    subtitle: 'Buổi tập cường độ vừa, kết hợp sức mạnh và tim mạch toàn thân.',
    level: 'Trung bình',
    minutes: 28,
    icon: 'zap',
    exerciseNames: [
      'Chống đẩy cơ bản',
      'Squat cơ bản',
      'Lunge tại chỗ',
      'Plank cơ bản',
      'Mountain climber',
      'Nhón gót đứng',
    ],
  },
  {
    id: 'arms-shoulders',
    name: 'Vai & Tay chắc khỏe',
    subtitle: 'Vai tròn, tay gọn với các động tác không cần tạ nặng.',
    level: 'Trung bình',
    minutes: 26,
    icon: 'dumbbell',
    exerciseNames: [
      'Pike push-up',
      'Nâng tay ngang',
      'Nâng tay trước',
      'Dip với ghế',
      'Duỗi tay sau qua đầu',
      'Cuốn búa với chai nước',
    ],
  },
];

export function getComboGroupNames(combo, groups = []) {
  const names = new Set(combo?.exerciseNames || []);
  const labels = [];
  groups.forEach((group) => {
    if (group.exercises.some((exercise) => names.has(exercise.name))) labels.push(group.label);
  });
  return labels;
}

export function countComboSets(combo, getPlan) {
  return (combo?.exerciseNames || []).reduce((total, name) => total + (getPlan?.(name)?.sets || 0), 0);
}

export function buildComboExercises(combo, findExercise) {
  return (combo?.exerciseNames || [])
    .map((name) => findExercise?.(name))
    .filter(Boolean);
}

export function getTodayDayIndex(date = new Date()) {
  return (date.getDay() + 6) % 7;
}

function normalizeItem(item) {
  if (!item) return null;
  if (typeof item === 'string') return { name: item };
  if (typeof item !== 'object') return null;
  return { ...item };
}

function toDayArray(value) {
  if (Array.isArray(value)) {
    return value.map(normalizeItem).filter(Boolean);
  }
  if (value && typeof value === 'object') {
    // Hỗ trợ dữ liệu dạng { name, exercises: [...] }
    if (Array.isArray(value.exercises)) {
      return value.exercises.map(normalizeItem).filter(Boolean);
    }
    const single = normalizeItem(value);
    return single?.name ? [single] : [];
  }
  return [];
}

/**
 * Chuẩn hóa lịch tập tuần từ nhiều dạng dữ liệu khác nhau về 7 ngày T2 → CN.
 * Mỗi ngày là mảng bài tập (có thể rỗng) và luôn trả về đủ 7 phần tử.
 */
export function normalizeWeekPlan(rawPlan) {
  const source = Array.isArray(rawPlan) ? rawPlan : Array.isArray(rawPlan?.days) ? rawPlan.days : [];
  const days = Array.from({ length: 7 }, (_, index) => toDayArray(source[index]));
  return {
    days,
    updatedAt: rawPlan?.updatedAt || null,
  };
}

export function cloneWeekPlan(plan) {
  const normalized = normalizeWeekPlan(plan);
  return {
    days: normalized.days.map((day) => day.map((item) => ({ ...item }))),
    updatedAt: normalized.updatedAt,
  };
}

export function getWeekDay(plan, dayIndex) {
  return normalizeWeekPlan(plan).days[dayIndex] || [];
}

export function addToWeekPlan(plan, dayIndex, exercises) {
  const next = cloneWeekPlan(plan);
  if (!Number.isInteger(dayIndex) || !next.days[dayIndex]) return next;
  const list = Array.isArray(exercises) ? exercises : [exercises];
  const existing = new Set(next.days[dayIndex]?.map((item) => item.name) || []);
  list.map(normalizeItem).filter(Boolean).forEach((item) => {
    if (!existing.has(item.name)) {
      next.days[dayIndex].push(item);
      existing.add(item.name);
    }
  });
  next.updatedAt = Date.now();
  return next;
}

export function removeFromWeekPlan(plan, dayIndex, exerciseName) {
  const next = cloneWeekPlan(plan);
  if (!next.days[dayIndex]) return next;
  next.days[dayIndex] = next.days[dayIndex].filter((item) => item.name !== exerciseName);
  next.updatedAt = Date.now();
  return next;
}

export function moveWeekPlanExercise(plan, fromDay, index, toDay) {
  const next = cloneWeekPlan(plan);
  if (!Number.isInteger(fromDay) || !Number.isInteger(toDay) || !Number.isInteger(index)
    || index < 0 || !next.days[fromDay] || !next.days[toDay] || index >= next.days[fromDay].length) return next;
  if (fromDay === toDay) return next;
  const [item] = next.days[fromDay].splice(index, 1);
  if (!item) return next;
  const exists = next.days[toDay].some((entry) => entry.name === item.name);
  if (!exists) next.days[toDay].push(item);
  next.updatedAt = Date.now();
  return next;
}

export function clearWeekPlanDay(plan, dayIndex) {
  const next = cloneWeekPlan(plan);
  if (next.days[dayIndex]) next.days[dayIndex] = [];
  next.updatedAt = Date.now();
  return next;
}

export function clearWeekPlan(plan) {
  return { days: Array.from({ length: 7 }, () => []), updatedAt: Date.now() };
}

export function getWeekPlanSummary(plan) {
  const normalized = normalizeWeekPlan(plan);
  const activeDays = normalized.days.filter((day) => day.length > 0).length;
  const totalExercises = normalized.days.reduce((sum, day) => sum + day.length, 0);
  return { activeDays, totalExercises, restDays: 7 - activeDays, hasPlan: totalExercises > 0 };
}

export function getWeekPlanGroups(plan) {
  const normalized = normalizeWeekPlan(plan);
  const labels = new Set();
  normalized.days.forEach((day) => day.forEach((item) => {
    if (item.group) labels.add(item.group);
  }));
  return [...labels];
}

const TEMPLATE_BY_GOAL = {
  balanced: [
    ['chest', 'arms'],
    ['legs'],
    ['core'],
    ['back', 'shoulders'],
    ['chest', 'core'],
    ['legs', 'core'],
    ['arms', 'core'],
  ],
  muscle: [
    ['chest'],
    ['back'],
    ['legs'],
    ['shoulders', 'arms'],
    ['chest', 'arms'],
    ['legs', 'core'],
    ['back', 'core'],
  ],
  fatloss: [
    ['chest', 'core'],
    ['legs', 'core'],
    ['back', 'shoulders'],
    ['legs', 'arms'],
    ['core'],
    ['chest', 'legs'],
    ['core', 'shoulders'],
  ],
};

/**
 * Tạo nhanh một lịch tập 7 ngày từ danh sách nhóm cơ khả dụng.
 * - daysPerWeek: 3, 4, 5 hoặc 7 (số ngày tập).
 * - goal: 'balanced' | 'muscle' | 'fatloss'.
 */
export function buildSuggestedWeekPlan(groups, { daysPerWeek = 4, goal = 'balanced' } = {}) {
  const available = (groups || []).filter((group) => group?.exercises?.length);
  const groupById = new Map(available.map((group) => [group.id, group]));
  const templates = TEMPLATE_BY_GOAL[goal] || TEMPLATE_BY_GOAL.balanced;
  const trainingDays = Math.max(1, Math.min(7, Math.floor(Number(daysPerWeek) || 4)));

  // Keep the established schedules for four, five and seven days.
  const schedules = {
    1: [0], 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 5],
    5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5], 7: [0, 1, 2, 3, 4, 5, 6],
  };
  const dayOrder = schedules[trainingDays];

  const days = Array.from({ length: 7 }, () => []);
  const usage = new Map();

  dayOrder.forEach((dayIndex, position) => {
    const template = templates[position % templates.length];
    const chosenGroups = template
      .map((id) => groupById.get(id))
      .filter(Boolean);

    if (!chosenGroups.length) return;

    chosenGroups.forEach((group) => {
      const pool = [...group.exercises]
        .map((exercise, index) => ({ exercise, index, score: (hashText(exercise.name + ':' + dayIndex) + index * 7) % 97 }))
        .sort((first, second) => first.score - second.score);
      const used = usage.get(group.id) || 0;
      const pickCount = chosenGroups.length > 1 ? 2 : 3;
      const picks = [];
      for (let offset = 0; offset < pickCount && offset < pool.length; offset += 1) {
        picks.push(pool[(used + offset) % pool.length].exercise);
      }
      usage.set(group.id, used + pickCount);
      picks.forEach((exercise) => {
        const exists = days[dayIndex].some((item) => item.name === exercise.name);
        if (!exists) days[dayIndex].push({ ...exercise, group: group.label });
      });
    });
  });

  return { days, updatedAt: Date.now() };
}

/**
 * Nhãn cho ô ngày trên lịch: trạng thái hôm nay & ngày đã qua trong tuần.
 */
export function getDayMeta(date = new Date()) {
  const today = getTodayDayIndex(date);
  return Array.from({ length: 7 }, (_, index) => ({
    index,
    label: DAY_LABELS[index],
    fullLabel: DAY_FULL_LABELS[index],
    isToday: index === today,
    isPast: index < today,
    isFuture: index > today,
  }));
}
