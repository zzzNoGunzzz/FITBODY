import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, CheckCircle2, Pause, Play, SkipForward, X } from 'lucide-react';
import HumanModel3D from './HumanModel3D.jsx';
import { getExerciseMotionProfile } from './exerciseMotionProfiles.js';

function getExercisePlan(exercise) {
  const setsMatch = exercise.sets?.match(/(\d+)\s*hiệp/i);
  const repsMatch = exercise.sets?.match(/[x×]\s*(\d+)/i);
  const holdMatch = exercise.sets?.match(/[x×]\s*\d+\s*(?:-|–|to)?\s*\d*\s*giây/i);
  return {
    sets: Number(setsMatch?.[1]) || 1,
    count: Number(repsMatch?.[1]) || 10,
    unit: holdMatch ? 'giây' : 'lần',
    secondsPerCount: holdMatch ? 1 : 2,
  };
}

function createInitialProgress() {
  return {
    exerciseIndex: 0,
    setIndex: 1,
    count: 0,
    elapsedInRep: 0,
    phase: 'exercise',
    restSeconds: 0,
    pendingExerciseIndex: null,
    pendingSetIndex: null,
  };
}

function getMuscleGroups(exercise) {
  const description = `${exercise.group || ''} ${exercise.detail || ''}`.toLocaleLowerCase();
  return [...new Set([
    ['ngực', 'chest'],
    ['vai', 'shoulders'],
    ['tay', 'arms'],
    ['lưng', 'back'],
    ['bụng', 'core'],
    ['core', 'core'],
    ['chân', 'legs'],
    ['đùi', 'legs'],
    ['mông', 'legs'],
    ['bắp chân', 'legs'],
  ].filter(([label]) => description.includes(label)).map(([, group]) => group))];
}

function WorkoutPlayer({ session, outfit, onProgress, onComplete, onCancel, onMinimize }) {
  const [progress, setProgress] = useState(() => {
    const savedProgress = session.progress || createInitialProgress();
    return savedProgress.phase === 'guide' ? { ...savedProgress, phase: 'exercise' } : savedProgress;
  });
  const [paused, setPaused] = useState(false);
  const completionHandled = useRef(false);
  const exercise = session.exercises[progress.exerciseIndex];
  const plan = getExercisePlan(exercise);
  const motionProfile = useMemo(() => getExerciseMotionProfile(exercise.name), [exercise.name]);
  const activeMuscleGroups = useMemo(
    () => getMuscleGroups(exercise),
    [exercise.detail, exercise.group],
  );
  const plans = useMemo(() => session.exercises.map(getExercisePlan), [session.exercises]);
  const totalCounts = plans.reduce((total, item) => total + item.count * item.sets, 0);
  const completedCounts = plans.reduce((total, item, index) => {
    if (index < progress.exerciseIndex) return total + item.count * item.sets;
    if (index > progress.exerciseIndex) return total;
    return total + item.count * (progress.setIndex - 1) + progress.count;
  }, 0);
  const progressPercent = Math.min(100, (completedCounts / totalCounts) * 100);

  useEffect(() => {
    onProgress(progress);
  }, [onProgress, progress]);

  useEffect(() => {
    if (progress.phase !== 'rest') return undefined;
    const timer = window.setInterval(() => {
      setProgress((current) => {
        if (current.restSeconds > 1) return { ...current, restSeconds: current.restSeconds - 1 };
        const nextExerciseIndex = current.pendingExerciseIndex ?? current.exerciseIndex;
        return {
          ...current,
          exerciseIndex: nextExerciseIndex,
          setIndex: current.pendingSetIndex ?? current.setIndex,
          count: 0,
          elapsedInRep: 0,
          phase: 'exercise',
          restSeconds: 0,
          pendingExerciseIndex: null,
          pendingSetIndex: null,
        };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [progress.phase, progress.restSeconds]);

  function completeRep() {
    if (paused || progress.phase !== 'exercise') return;
    setProgress((current) => {
      const currentPlan = plans[current.exerciseIndex];
      const count = current.count + 1;
      if (count < currentPlan.count) return { ...current, count, elapsedInRep: 0 };

      if (current.setIndex < currentPlan.sets) {
        return { ...current, count, elapsedInRep: 0, phase: 'rest', restSeconds: 5, pendingSetIndex: current.setIndex + 1 };
      }
      if (current.exerciseIndex < session.exercises.length - 1) {
        return { ...current, count, elapsedInRep: 0, phase: 'rest', restSeconds: 5, pendingExerciseIndex: current.exerciseIndex + 1, pendingSetIndex: 1 };
      }
      return { ...current, count, elapsedInRep: 0, phase: 'done' };
    });
  }

  useEffect(() => {
    if (progress.phase === 'done' && !completionHandled.current) {
      completionHandled.current = true;
      onComplete();
    }
  }, [onComplete, progress.phase]);

  function skipExercise() {
    if (progress.exerciseIndex >= session.exercises.length - 1) {
      setProgress((current) => ({ ...current, phase: 'done' }));
      return;
    }
    setProgress((current) => ({
      ...current,
      phase: 'rest',
      restSeconds: 3,
      pendingExerciseIndex: current.exerciseIndex + 1,
      pendingSetIndex: 1,
      count: 0,
      elapsedInRep: 0,
    }));
  }

  const nextExercise = progress.pendingExerciseIndex === null
    ? null
    : session.exercises[progress.pendingExerciseIndex];

  return <div className="workout-player-backdrop">
    <section className="workout-player" role="dialog" aria-modal="true" aria-labelledby="workout-player-title">
      <header className="workout-player-header">
        <div><span className="section-kicker">BUỔI TẬP CỦA BẠN</span><h2 id="workout-player-title">Nhân vật làm mẫu</h2></div>
        <button type="button" className="workout-player-icon-button" onClick={onMinimize} aria-label="Thu nhỏ trình tập" title="Thu nhỏ"><X size={18} /></button>
      </header>
      <div className="workout-player-progress"><span style={{ width: `${progressPercent}%` }} /></div>
      <div className="workout-player-content">
        <div className="workout-player-model">
          <HumanModel3D
            selected={null}
            outfit={outfit}
            selectable={false}
            animationExercise={exercise.name}
            animationProgress={progress.count}
            animationEnabled={progress.phase === 'exercise'}
            animationPlaying={!paused && progress.phase === 'exercise'}
            animationHold={plan.unit === 'giây'}
            animationCycleDuration={plan.secondsPerCount}
            animationMuscleGroups={activeMuscleGroups}
            animationConfig={motionProfile}
          />
          <span className={`workout-model-status ${progress.phase === 'rest' ? 'is-resting' : ''}`}>
            {progress.phase === 'rest' ? `Nghỉ ${progress.restSeconds} giây` : paused ? 'Đang tạm dừng' : 'Nhân vật làm mẫu — bạn tự tập theo'}
          </span>
        </div>
        <div className="workout-player-details">
          <div className="workout-player-step">BÀI {String(progress.exerciseIndex + 1).padStart(2, '0')} / {String(session.exercises.length).padStart(2, '0')}</div>
          <h3>{exercise.name}</h3>
          <div className="workout-player-count">
            <strong>{String(progress.phase === 'rest' ? 0 : progress.count).padStart(2, '0')}</strong>
            <span>{plan.unit} <i>·</i> {plan.count} mỗi hiệp</span>
          </div>
          <div className="workout-player-set">Hiệp <strong>{progress.setIndex}</strong> / {plan.sets}</div>
          {progress.phase === 'rest' && <div className="workout-player-next">
            {nextExercise ? <>Tiếp theo <strong>{nextExercise.name}</strong></> : <>Chuẩn bị cho hiệp tiếp theo</>}
          </div>}
          <div className="workout-player-actions">
            <button type="button" className="workout-player-main-action workout-player-count-action" onClick={completeRep} disabled={progress.phase !== 'exercise' || paused}>
              <Check size={16} /> Đã xong 1 lần
            </button>
            <button type="button" className="workout-player-secondary-action" onClick={() => setPaused((value) => !value)}>
              {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} />}
              {paused ? 'Tiếp tục' : 'Tạm dừng'}
            </button>
            <button type="button" className="workout-player-skip" onClick={skipExercise} aria-label="Bỏ qua bài tập" title="Bỏ qua bài tập"><SkipForward size={17} /> Bỏ qua</button>
          </div>
          <button type="button" className="workout-player-cancel" onClick={onCancel}>Hủy buổi tập</button>
        </div>
      </div>
      <footer className="workout-player-footer"><CheckCircle2 size={15} /> Nhân vật làm mẫu — bấm “Đã xong 1 lần” sau mỗi lần bạn tập xong</footer>
    </section>
  </div>;
}

export default WorkoutPlayer;
