import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, CheckCircle2, Pause, Play, SkipForward, X, Settings, RotateCcw, Plus } from 'lucide-react';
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
  const [loopEnabled, setLoopEnabled] = useState(false);
  const [editingSetsIndex, setEditingSetsIndex] = useState(null);
  const [setsInput, setSetsInput] = useState('');
  const [customSets, setCustomSets] = useState({});
  const completionHandled = useRef(false);
  const exercises = session.exercises.map((ex, i) => ({
    ...ex,
    sets: customSets[i] !== undefined ? `${customSets[i]} hiệp × ${getExercisePlan(ex).count} ${getExercisePlan(ex).unit}` : ex.sets,
  }));
  const exercise = exercises[progress.exerciseIndex];
  const plan = useMemo(() => getExercisePlan(exercise), [exercise]);
  const motionProfile = useMemo(() => getExerciseMotionProfile(exercise.name), [exercise.name]);
  const activeMuscleGroups = useMemo(
    () => getMuscleGroups(exercise),
    [exercise.detail, exercise.group],
  );
  const plans = useMemo(() => exercises.map((ex, i) => {
    const base = getExercisePlan(ex);
    return { ...base, sets: customSets[i] !== undefined ? customSets[i] : base.sets };
  }), [exercises, customSets]);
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

  function advanceAfterRep(current) {
    const p = plans[current.exerciseIndex];
    if (current.count + 1 >= p.count) {
      if (current.setIndex < p.sets) {
        return { ...current, count: 0, phase: 'rest', restSeconds: 5, pendingSetIndex: current.setIndex + 1 };
      }
      if (current.exerciseIndex < exercises.length - 1) {
        return { ...current, count: 0, phase: 'rest', restSeconds: 5, pendingExerciseIndex: current.exerciseIndex + 1, pendingSetIndex: 1 };
      }
      return { ...current, count: current.count + 1, phase: 'done' };
    }
    return { ...current, count: current.count + 1, elapsedInRep: 0 };
  }

  function handleIncrementRep() {
    if (paused || progress.phase !== 'exercise') return;
    setProgress(current => advanceAfterRep(current));
  }

  useEffect(() => {
    if (paused || progress.phase === 'done') return undefined;
    const timer = window.setInterval(() => {
      setProgress((current) => {
        if (current.phase === 'rest') {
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
        }

        return advanceAfterRep(current);
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [paused, plans, progress.phase, exercises]);

  useEffect(() => {
    if (progress.phase === 'done' && !completionHandled.current) {
      completionHandled.current = true;
      if (loopEnabled) {
        setProgress(createInitialProgress());
        setEditingSetsIndex(null);
      } else {
        onComplete();
      }
    }
  }, [onComplete, progress.phase, loopEnabled]);

  function skipExercise() {
    if (progress.exerciseIndex >= exercises.length - 1) {
      if (loopEnabled) {
        setProgress(createInitialProgress());
        return;
      }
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
    : exercises[progress.pendingExerciseIndex];

  function startEditingSets() {
    setSetsInput(String(plan.sets));
    setEditingSetsIndex(progress.exerciseIndex);
  }

  function saveSets() {
    const n = Number(setsInput);
    if (!n || n < 1) return;
    setCustomSets((prev) => ({ ...prev, [progress.exerciseIndex]: n }));
    setProgress((current) => ({ ...current, setIndex: 1, count: 0, elapsedInRep: 0 }));
    setEditingSetsIndex(null);
  }

  return <div className="workout-player-backdrop">
    <section className="workout-player" role="dialog" aria-modal="true" aria-labelledby="workout-player-title">
      <header className="workout-player-header">
        <div><span className="section-kicker">BUỔI TẬP CỦA BẠN</span><h2 id="workout-player-title">Nhân vật làm mẫu</h2></div>
        <div className="workout-player-header-controls">
          <button type="button" className="workout-player-icon-button" onClick={() => setLoopEnabled(!loopEnabled)} aria-label={loopEnabled ? 'Tắt lặp lại' : 'Bật lặp lại'} title={loopEnabled ? 'Tắt lặp lại' : 'Bật lặp lại'}>
            <RotateCcw size={17} /> {loopEnabled ? 'Tắt lặp' : 'Bật lặp'}
          </button>
          <button type="button" className="workout-player-icon-button" onClick={onMinimize} aria-label="Thu nhỏ trình tập" title="Thu nhỏ"><X size={18} /></button>
        </div>
      </header>
      <div className="workout-player-progress"><span style={{ width: `${progressPercent}%` }} /></div>
      <div className="workout-player-content">
        <div className="workout-player-model">
          <HumanModel3D
            selected={null}
            outfit={outfit}
            selectable={false}
            animationExercise={exercise.name}
            animationProgress={progress.count + progress.elapsedInRep / plan.secondsPerCount}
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
          <div className="workout-player-step">BÀI {String(progress.exerciseIndex + 1).padStart(2, '0')} / {String(exercises.length).padStart(2, '0')}</div>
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
            {editingSetsIndex === progress.exerciseIndex ? (
              <div className="workout-player-sets-edit">
                <input
                  className="workout-player-sets-input"
                  value={setsInput}
                  onChange={(event) => setSetsInput(event.target.value)}
                  onKeyDown={(event) => event.key === 'Enter' && saveSets()}
                  placeholder="Số hiệp"
                />
                <button type="button" className="workout-player-main-action" onClick={saveSets}>Lưu</button>
                <button type="button" className="workout-player-skip" onClick={() => setEditingSetsIndex(null)}>Hủy</button>
              </div>
            ) : (
              <>
                <button type="button" className="workout-player-main-action workout-player-count-action" onClick={handleIncrementRep} disabled={progress.phase !== 'exercise' || paused}>
                  <Check size={16} /> Đã xong 1 lần
                </button>
                <button type="button" className="workout-player-secondary-action" onClick={() => setPaused((value) => !value)}>
                  {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} />}
                  {paused ? 'Tiếp tục' : 'Tạm dừng'}
                </button>
                <button type="button" className="workout-player-skip" onClick={startEditingSets} aria-label="Chỉnh số hiệp">
                  <Settings size={17} /> Sửa hiệp
                </button>
                <button type="button" className="workout-player-skip" onClick={skipExercise} aria-label="Bỏ qua bài tập" title="Bỏ qua bài tập"><SkipForward size={17} /> Bỏ qua</button>
              </>
            )}
          </div>
          <button type="button" className="workout-player-cancel" onClick={onCancel}>Hủy buổi tập</button>
        </div>
      </div>
      <footer className="workout-player-footer"><CheckCircle2 size={15} /> {loopEnabled ? 'Lặp lại từ đầu khi xong' : 'Nhân vật làm mẫu — bấm “Đã xong 1 lần” sau mỗi lần bạn tập xong'}</footer>
    </section>
  </div>;
}

export default WorkoutPlayer;
