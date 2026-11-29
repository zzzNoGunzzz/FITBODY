export function getExercisePlan(exercise, configOverride = null) {
  const setsText = exercise?.sets || '';
  const setsMatch = setsText.match(/(\d+)\s*hiệp/i);
  const repsMatch = setsText.match(/[x×]\s*(\d+)/i);
  const holdMatch = setsText.match(/[x×]\s*\d+\s*(?:-|–|to)?\s*\d*\s*giây/i);
  const roundMatch = setsText.match(/vòng/i);
  const stepMatch = setsText.match(/bước/i);
  const perSideMatch = setsText.match(/mỗi bên/i);

  const unit = holdMatch
    ? 'giây'
    : roundMatch
      ? 'vòng'
      : stepMatch
        ? 'bước'
        : 'lần';

  const parsedSets = Math.max(1, Number(setsMatch?.[1]) || 1);
  const parsedCount = Math.max(1, Number(repsMatch?.[1]) || 10);

  const sets = configOverride?.sets != null ? Math.max(1, Number(configOverride.sets) || 1) : parsedSets;
  const count = configOverride?.count != null ? Math.max(1, Number(configOverride.count) || 1) : parsedCount;

  return {
    sets,
    count,
    unit,
    perSide: Boolean(perSideMatch),
    isHold: Boolean(holdMatch),
    secondsPerCount: holdMatch ? 1 : 2,
  };
}

export function formatExerciseSets(exercise, configOverride = null) {
  const plan = getExercisePlan(exercise, configOverride);
  return `${plan.sets} hiệp × ${plan.count} ${plan.unit}${plan.perSide ? ' mỗi bên' : ''}`;
}

export function getRepPresets(plan) {
  if (plan.isHold) return [15, 20, 30, 45, 60];
  return [6, 8, 10, 12, 15, 20];
}

export function normalizeWorkoutProgress(savedProgress, exercises) {
  const count = exercises.length;
  if (!count) {
    return {
      exerciseIndex: 0,
      round: 1,
      items: [],
      phase: 'done',
      totalRepsLogged: 0,
    };
  }

  const safeIndex = Math.max(0, Math.min(count - 1, Number(savedProgress?.exerciseIndex) || 0));

  if (Array.isArray(savedProgress?.items) && savedProgress.items.length === count) {
    return {
      exerciseIndex: safeIndex,
      round: Math.max(1, Number(savedProgress.round) || 1),
      phase: savedProgress.phase === 'done' ? 'done' : 'active',
      totalRepsLogged: Math.max(0, Number(savedProgress.totalRepsLogged) || 0),
      items: savedProgress.items.map((item, index) => {
        const plan = getExercisePlan(exercises[index]);
        const targetSets = Math.max(1, Number(item?.targetSets) || plan.sets);
        const targetCount = Math.max(1, Number(item?.targetCount) || plan.count);
        const completedSets = Math.max(0, Math.min(targetSets, Number(item?.completedSets) || 0));
        const repCount = completedSets >= targetSets
          ? 0
          : Math.max(0, Math.min(targetCount - 1, Number(item?.repCount) || 0));
        return {
          targetSets,
          targetCount,
          unit: item?.unit || plan.unit,
          completedSets,
          repCount,
        };
      }),
    };
  }

  // Migrate legacy { exerciseIndex, setIndex } shape cleanly
  const legacySetIndex = Math.max(1, Number(savedProgress?.setIndex) || 1);
  return {
    exerciseIndex: safeIndex,
    round: 1,
    phase: savedProgress?.phase === 'done' ? 'done' : 'active',
    totalRepsLogged: 0,
    items: exercises.map((exercise, index) => {
      const plan = getExercisePlan(exercise);
      let completedSets = 0;
      if (index < safeIndex) completedSets = plan.sets;
      else if (index === safeIndex) completedSets = Math.min(plan.sets, Math.max(0, legacySetIndex - 1));
      return {
        targetSets: plan.sets,
        targetCount: plan.count,
        unit: plan.unit,
        completedSets,
        repCount: 0,
      };
    }),
  };
}

function findNextIncompleteIndex(items, fromIndex, { includeCurrent = false } = {}) {
  const total = items.length;
  const startOffset = includeCurrent ? 0 : 1;
  for (let step = startOffset; step < total + startOffset; step += 1) {
    const idx = (fromIndex + step) % total;
    if (items[idx].completedSets < items[idx].targetSets) {
      return idx;
    }
  }
  return -1;
}

function completeSetTransition(current, { rotateMode = 'sequential', loopEnabled = false, repsAdded = 1 } = {}) {
  const items = current.items.map((item) => ({ ...item }));
  const idx = current.exerciseIndex;
  const item = items[idx];
  if (!item || item.completedSets >= item.targetSets) return current;

  item.completedSets += 1;
  item.repCount = 0;

  let nextIndex = idx;
  if (rotateMode === 'circuit') {
    const candidate = findNextIncompleteIndex(items, idx, { includeCurrent: false });
    if (candidate !== -1) {
      nextIndex = candidate;
    }
  } else if (item.completedSets >= item.targetSets) {
    const candidate = findNextIncompleteIndex(items, idx, { includeCurrent: false });
    if (candidate !== -1) {
      nextIndex = candidate;
    }
  }

  const allDone = items.every((entry) => entry.completedSets >= entry.targetSets);
  if (allDone) {
    if (loopEnabled) {
      return {
        ...current,
        exerciseIndex: 0,
        round: current.round + 1,
        phase: 'active',
        totalRepsLogged: current.totalRepsLogged + repsAdded,
        items: items.map((entry) => ({
          ...entry,
          completedSets: 0,
          repCount: 0,
        })),
      };
    }
    return {
      ...current,
      items,
      phase: 'done',
      totalRepsLogged: current.totalRepsLogged + repsAdded,
    };
  }

  return {
    ...current,
    exerciseIndex: nextIndex,
    items,
    phase: 'active',
    totalRepsLogged: current.totalRepsLogged + repsAdded,
  };
}

export function advanceRep(current, options = {}) {
  if (!current || current.phase === 'done') return current;
  const idx = current.exerciseIndex;
  const currentItem = current.items[idx];
  if (!currentItem) return current;

  if (currentItem.completedSets >= currentItem.targetSets) {
    const nextIncomplete = findNextIncompleteIndex(current.items, idx, { includeCurrent: false });
    if (nextIncomplete !== -1) {
      return { ...current, exerciseIndex: nextIncomplete };
    }
    return current;
  }

  const nextRep = currentItem.repCount + 1;
  if (nextRep >= currentItem.targetCount) {
    return completeSetTransition(current, { ...options, repsAdded: 1 });
  }

  const items = current.items.map((item, i) => (
    i === idx ? { ...item, repCount: nextRep } : item
  ));
  return {
    ...current,
    items,
    totalRepsLogged: current.totalRepsLogged + 1,
  };
}

export function completeCurrentSet(current, options = {}) {
  if (!current || current.phase === 'done') return current;
  const idx = current.exerciseIndex;
  const currentItem = current.items[idx];
  if (!currentItem || currentItem.completedSets >= currentItem.targetSets) return current;
  const remainingReps = Math.max(1, currentItem.targetCount - currentItem.repCount);
  return completeSetTransition(current, { ...options, repsAdded: remainingReps });
}

export function undoRep(current) {
  if (!current || current.phase === 'done') return current;
  const idx = current.exerciseIndex;
  const currentItem = current.items[idx];
  if (!currentItem) return current;

  if (currentItem.repCount > 0) {
    const items = current.items.map((item, i) => (
      i === idx ? { ...item, repCount: item.repCount - 1 } : item
    ));
    return {
      ...current,
      items,
      totalRepsLogged: Math.max(0, current.totalRepsLogged - 1),
    };
  }

  if (currentItem.completedSets > 0) {
    const items = current.items.map((item, i) => (
      i === idx
        ? {
            ...item,
            completedSets: item.completedSets - 1,
            repCount: Math.max(0, item.targetCount - 1),
          }
        : item
    ));
    return {
      ...current,
      items,
      totalRepsLogged: Math.max(0, current.totalRepsLogged - 1),
    };
  }

  return current;
}

export function rotateExercise(current, target) {
  if (!current || !current.items.length) return current;
  const total = current.items.length;
  let nextIndex = current.exerciseIndex;
  if (typeof target === 'number') {
    nextIndex = ((target % total) + total) % total;
  } else if (target === 'next') {
    nextIndex = (current.exerciseIndex + 1) % total;
  } else if (target === 'prev') {
    nextIndex = (current.exerciseIndex - 1 + total) % total;
  }
  return {
    ...current,
    exerciseIndex: nextIndex,
    phase: 'active',
  };
}

export function updateExerciseTarget(current, exerciseIndex, { targetSets, targetCount }) {
  if (!current || !current.items[exerciseIndex]) return current;
  const items = current.items.map((item, idx) => {
    if (idx !== exerciseIndex) return item;
    const nextSets = targetSets != null ? Math.max(1, Number(targetSets) || 1) : item.targetSets;
    const nextCount = targetCount != null ? Math.max(1, Number(targetCount) || 1) : item.targetCount;
    const nextCompletedSets = Math.min(item.completedSets, nextSets);
    const nextRepCount = nextCompletedSets >= nextSets
      ? 0
      : Math.min(item.repCount, nextCount - 1);
    return {
      ...item,
      targetSets: nextSets,
      targetCount: nextCount,
      completedSets: nextCompletedSets,
      repCount: nextRepCount,
    };
  });
  return { ...current, items };
}

export function getNextStepPreview(current, exercises, { rotateMode = 'sequential', loopEnabled = false } = {}) {
  if (!current || !current.items.length) return null;
  const idx = current.exerciseIndex;
  const item = current.items[idx];
  if (!item) return null;

  const isSetFinishedAfterThis = item.repCount + 1 >= item.targetCount;
  if (!isSetFinishedAfterThis) {
    return {
      label: `Rep ${item.repCount + 2} / ${item.targetCount} · ${exercises[idx]?.name || ''}`,
      type: 'rep',
    };
  }

  const simulated = completeSetTransition(current, { rotateMode, loopEnabled, repsAdded: 1 });
  if (simulated.phase === 'done') {
    return { label: 'Hoàn thành toàn bộ buổi tập!', type: 'done' };
  }
  const nextEx = exercises[simulated.exerciseIndex];
  const nextItem = simulated.items[simulated.exerciseIndex];
  const roundPrefix = simulated.round > current.round ? `Vòng ${simulated.round} · ` : '';
  return {
    label: `${roundPrefix}${nextEx?.name || ''} · Hiệp ${nextItem.completedSets + 1}/${nextItem.targetSets}`,
    type: simulated.exerciseIndex === idx ? 'set' : 'exercise',
  };
}
