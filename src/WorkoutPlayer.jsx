import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FastForward,
  Minus,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  Undo2,
  X,
} from 'lucide-react';
import HumanModel3D from './HumanModel3D.jsx';
import { WorkoutMusicStrip } from './MusicPlayerBar.jsx';
import { getExerciseMotionProfile } from './exerciseMotionProfiles.js';
import {
  advanceRep,
  completeCurrentSet,
  getExercisePlan,
  getNextStepPreview,
  getRepPresets,
  normalizeWorkoutProgress,
  rotateExercise,
  undoRep,
  updateExerciseTarget,
} from './workoutLogic.js';

const RING_RADIUS = 52;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function WorkoutPlayer({ session, outfit, music, onProgress, onComplete, onCancel, onMinimize }) {
  const exercises = session.exercises || [];
  const [progress, setProgress] = useState(() => normalizeWorkoutProgress(session.progress, exercises));
  const [paused, setPaused] = useState(false);
  const [rotateMode, setRotateMode] = useState('sequential');
  const [loopEnabled, setLoopEnabled] = useState(false);
  const [showTargetEditor, setShowTargetEditor] = useState(false);
  const [repPulse, setRepPulse] = useState(0);
  const completionHandled = useRef(false);

  const safeExerciseIndex = Math.max(0, Math.min(exercises.length - 1, progress.exerciseIndex || 0));
  const exercise = exercises[safeExerciseIndex];
  const currentItem = progress.items[safeExerciseIndex] || {
    targetSets: 1,
    targetCount: 10,
    unit: 'lần',
    completedSets: 0,
    repCount: 0,
  };
  const plan = useMemo(() => getExercisePlan(exercise, {
    sets: currentItem.targetSets,
    count: currentItem.targetCount,
  }), [exercise, currentItem.targetSets, currentItem.targetCount]);
  const motionProfile = useMemo(() => getExerciseMotionProfile(exercise?.name || ''), [exercise?.name]);

  const totalSets = progress.items.reduce((sum, item) => sum + item.targetSets, 0);
  const completedSetsTotal = progress.items.reduce((sum, item) => sum + item.completedSets, 0);
  const currentSetFraction = currentItem.completedSets < currentItem.targetSets
    ? currentItem.repCount / Math.max(1, currentItem.targetCount)
    : 0;
  const overallPercent = Math.min(
    100,
    ((completedSetsTotal + currentSetFraction) / Math.max(1, totalSets)) * 100,
  );

  const isCurrentExerciseDone = currentItem.completedSets >= currentItem.targetSets;
  const activeSetNumber = Math.min(currentItem.targetSets, currentItem.completedSets + 1);
  const repRatio = isCurrentExerciseDone
    ? 1
    : Math.min(1, currentItem.repCount / Math.max(1, currentItem.targetCount));
  const ringOffset = RING_CIRCUMFERENCE * (1 - repRatio);

  const nextPreview = useMemo(
    () => getNextStepPreview(progress, exercises, { rotateMode, loopEnabled }),
    [progress, exercises, rotateMode, loopEnabled],
  );

  useEffect(() => {
    onProgress(progress);
  }, [onProgress, progress]);

  useEffect(() => {
    if (progress.phase === 'done' && !completionHandled.current) {
      completionHandled.current = true;
      onComplete();
    } else if (progress.phase !== 'done') {
      completionHandled.current = false;
    }
  }, [onComplete, progress.phase]);

  function handleAddRep() {
    if (paused || progress.phase === 'done') return;
    setRepPulse((value) => value + 1);
    setProgress((current) => advanceRep(current, { rotateMode, loopEnabled }));
  }

  function handleUndoRep() {
    if (paused || progress.phase === 'done') return;
    setProgress((current) => undoRep(current));
  }

  function handleCompleteSet() {
    if (paused || progress.phase === 'done') return;
    setRepPulse((value) => value + 1);
    setProgress((current) => completeCurrentSet(current, { rotateMode, loopEnabled }));
  }

  function handleRotate(target) {
    setProgress((current) => rotateExercise(current, target));
  }

  function handleTargetUpdate(patch) {
    setProgress((current) => updateExerciseTarget(current, safeExerciseIndex, {
      targetSets: patch.sets,
      targetCount: patch.count,
    }));
  }

  useEffect(() => {
    function onKeyDown(event) {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'Escape') {
        onMinimize();
        return;
      }
      if (event.code === 'Space' && tag !== 'BUTTON') {
        event.preventDefault();
        if (!paused && progress.phase !== 'done') {
          setRepPulse((value) => value + 1);
          setProgress((current) => advanceRep(current, { rotateMode, loopEnabled }));
        }
        return;
      }
      if (event.key === 'ArrowLeft' && exercises.length > 1) {
        event.preventDefault();
        setProgress((current) => rotateExercise(current, 'prev'));
      } else if (event.key === 'ArrowRight' && exercises.length > 1) {
        event.preventDefault();
        setProgress((current) => rotateExercise(current, 'next'));
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exercises.length, loopEnabled, onMinimize, paused, progress.phase, rotateMode]);

  if (!exercise) return null;

  const canUndo = currentItem.repCount > 0 || currentItem.completedSets > 0;
  const presets = getRepPresets(plan);

  return (
    <div className="workout-player-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onMinimize(); }}>
      <section className="workout-player" role="dialog" aria-modal="true" aria-labelledby="workout-player-title">
        <header className="workout-player-header">
          <div className="workout-player-title-wrap">
            <div className="workout-player-kicker-row">
              <span className="section-kicker">BUỔI TẬP CỦA BẠN</span>
              {progress.round > 1 && <span className="workout-round-badge">Vòng {progress.round}</span>}
              <span className="workout-reps-total-badge">{progress.totalRepsLogged} {currentItem.unit} đã bấm</span>
            </div>
            <h2 id="workout-player-title">Hướng dẫn &amp; Đếm rep</h2>
          </div>
          <div className="workout-player-header-controls">
            {exercises.length > 1 && (
              <button
                type="button"
                className={`workout-player-pill-toggle ${rotateMode === 'circuit' ? 'active' : ''}`}
                onClick={() => setRotateMode((mode) => (mode === 'circuit' ? 'sequential' : 'circuit'))}
                title="Xoay vòng: hoàn thành 1 hiệp rồi tự động chuyển sang bài kế tiếp"
              >
                <RefreshCw size={14} />
                <span>{rotateMode === 'circuit' ? 'Xoay vòng: Bật' : 'Xoay vòng: Tắt'}</span>
              </button>
            )}
            <button
              type="button"
              className={`workout-player-pill-toggle ${loopEnabled ? 'active' : ''}`}
              onClick={() => setLoopEnabled((value) => !value)}
              title="Lặp lại từ đầu khi hoàn thành tất cả bài tập"
            >
              <RotateCcw size={14} />
              <span>{loopEnabled ? 'Lặp: Bật' : 'Lặp: Tắt'}</span>
            </button>
            <button type="button" className="workout-player-icon-button" onClick={onMinimize} aria-label="Thu nhỏ">
              <X size={18} />
            </button>
          </div>
        </header>

        <div className="workout-player-progress" aria-label="Tiến độ tổng buổi tập">
          <span style={{ width: `${overallPercent}%` }} />
        </div>

        <div className="workout-rotation-bar" aria-label="Chuyển đổi giữa các bài tập">
          <button
            type="button"
            className="workout-rotation-arrow"
            onClick={() => handleRotate('prev')}
            disabled={exercises.length <= 1}
            aria-label="Bài trước"
            title="Xoay về bài trước (←)"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="workout-rotation-pills">
            {exercises.map((item, idx) => {
              const itemState = progress.items[idx];
              const done = itemState && itemState.completedSets >= itemState.targetSets;
              const isActive = idx === safeExerciseIndex;
              return (
                <button
                  key={`${item.name}-${idx}`}
                  type="button"
                  className={`workout-rotation-pill ${isActive ? 'active' : ''} ${done ? 'done' : ''}`}
                  onClick={() => handleRotate(idx)}
                >
                  <span className="workout-rotation-num">{done ? <Check size={11} /> : String(idx + 1).padStart(2, '0')}</span>
                  <span className="workout-rotation-name">{item.name}</span>
                  <span className="workout-rotation-sets">{itemState ? `${itemState.completedSets}/${itemState.targetSets}` : ''}</span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="workout-rotation-arrow"
            onClick={() => handleRotate('next')}
            disabled={exercises.length <= 1}
            aria-label="Bài tiếp theo"
            title="Xoay sang bài tiếp theo (→)"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="workout-player-content">
          <div className="workout-player-model">
            <HumanModel3D
              selected={null}
              outfit={outfit}
              selectable={false}
              animationExercise={exercise.name}
              animationProgress={currentItem.repCount}
              animationEnabled={true}
              animationPlaying={!paused}
              animationHold={plan.isHold}
              animationCycleDuration={plan.secondsPerCount}
              animationMuscleGroups={[]}
              animationConfig={motionProfile}
            />
            <span className={`workout-model-status ${paused ? 'is-paused' : ''}`}>
              {paused ? 'Đang tạm dừng' : plan.isHold ? 'Giữ tư thế' : 'Đang làm mẫu'}
            </span>
            <button
              type="button"
              className="workout-model-play-fab"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? 'Tiếp tục mô hình' : 'Tạm dừng mô hình'}
              title={paused ? 'Tiếp tục' : 'Tạm dừng'}
            >
              {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} />}
            </button>
          </div>

          <div className="workout-player-details">
            <div className="workout-player-meta-top">
              <span className="workout-player-step">
                BÀI {String(safeExerciseIndex + 1).padStart(2, '0')} / {String(exercises.length).padStart(2, '0')}
              </span>
              {exercise.group && <span className="workout-player-group-tag">{exercise.group}</span>}
              <button
                type="button"
                className={`workout-target-toggle ${showTargetEditor ? 'active' : ''}`}
                onClick={() => setShowTargetEditor((value) => !value)}
              >
                <SlidersHorizontal size={12} />
                <span>{currentItem.targetSets} hiệp × {currentItem.targetCount} {currentItem.unit}</span>
              </button>
            </div>

            <h3>{exercise.name}</h3>
            <p className="workout-player-subtitle">{exercise.detail || exercise.equipment}</p>

            {showTargetEditor && (
              <div className="workout-inline-config">
                <div className="workout-inline-config-row">
                  <div className="workout-inline-stepper">
                    <span>Số hiệp</span>
                    <div>
                      <button type="button" onClick={() => handleTargetUpdate({ sets: Math.max(1, currentItem.targetSets - 1) })} aria-label="Giảm số hiệp"><Minus size={13} /></button>
                      <strong>{currentItem.targetSets}</strong>
                      <button type="button" onClick={() => handleTargetUpdate({ sets: Math.min(20, currentItem.targetSets + 1) })} aria-label="Tăng số hiệp"><Plus size={13} /></button>
                    </div>
                  </div>
                  <div className="workout-inline-stepper">
                    <span>Số {currentItem.unit}/hiệp</span>
                    <div>
                      <button type="button" onClick={() => handleTargetUpdate({ count: Math.max(1, currentItem.targetCount - 1) })} aria-label="Giảm số rep"><Minus size={13} /></button>
                      <strong>{currentItem.targetCount}</strong>
                      <button type="button" onClick={() => handleTargetUpdate({ count: Math.min(300, currentItem.targetCount + 1) })} aria-label="Tăng số rep"><Plus size={13} /></button>
                    </div>
                  </div>
                </div>
                <div className="workout-inline-presets">
                  {presets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={currentItem.targetCount === preset ? 'active' : ''}
                      onClick={() => handleTargetUpdate({ count: preset })}
                    >
                      {preset} {currentItem.unit}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="workout-counter-hero">
              <div className={`workout-rep-ring ${isCurrentExerciseDone ? 'is-done' : ''}`} key={repPulse}>
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <circle className="workout-rep-ring-track" cx="60" cy="60" r={RING_RADIUS} />
                  <circle
                    className="workout-rep-ring-fill"
                    cx="60"
                    cy="60"
                    r={RING_RADIUS}
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <div className="workout-rep-ring-center">
                  <strong>{isCurrentExerciseDone ? currentItem.targetCount : currentItem.repCount}</strong>
                  <span>/ {currentItem.targetCount} {currentItem.unit}</span>
                </div>
              </div>

              <div className="workout-set-tracker">
                <div className="workout-set-label">
                  {isCurrentExerciseDone ? (
                    <span className="workout-set-complete-text"><CheckCircle2 size={15} /> Đã xong bài này</span>
                  ) : (
                    <>Hiệp <strong>{activeSetNumber}</strong> / {currentItem.targetSets}</>
                  )}
                </div>
                <div className="workout-set-dots" aria-label="Tiến độ các hiệp">
                  {Array.from({ length: currentItem.targetSets }).map((_, setIdx) => {
                    const completed = setIdx < currentItem.completedSets;
                    const active = !isCurrentExerciseDone && setIdx === currentItem.completedSets;
                    return (
                      <span
                        key={setIdx}
                        className={`workout-set-pill ${completed ? 'done' : active ? 'active' : ''}`}
                      >
                        {completed ? <Check size={11} /> : setIdx + 1}
                      </span>
                    );
                  })}
                </div>
                {nextPreview && !isCurrentExerciseDone && (
                  <div className="workout-next-hint">
                    <span>Tiếp theo:</span> <strong>{nextPreview.label}</strong>
                  </div>
                )}
              </div>
            </div>

            <div className="workout-primary-tap-row">
              {isCurrentExerciseDone ? (
                <button
                  type="button"
                  className="workout-player-main-action is-complete-cta"
                  onClick={() => handleRotate('next')}
                  disabled={exercises.length <= 1}
                >
                  <ChevronRight size={18} />
                  <span>{exercises.length > 1 ? 'Chuyển sang bài tiếp theo' : 'Đã hoàn thành tất cả hiệp'}</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="workout-player-main-action"
                    onClick={handleAddRep}
                    disabled={paused || progress.phase === 'done'}
                  >
                    <Plus size={19} strokeWidth={2.8} />
                    <span className="workout-main-action-copy">
                      <strong>Xong 1 {currentItem.unit}</strong>
                      <small>Bấm mỗi khi hoàn thành · Space</small>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="workout-player-undo"
                    onClick={handleUndoRep}
                    disabled={paused || !canUndo}
                    title="Lùi lại 1 rep"
                    aria-label="Lùi lại 1 rep"
                  >
                    <Undo2 size={17} />
                  </button>
                </>
              )}
            </div>

            <div className="workout-player-actions">
              {!isCurrentExerciseDone && (
                <button
                  type="button"
                  className="workout-player-secondary-action"
                  onClick={handleCompleteSet}
                  disabled={paused}
                >
                  <FastForward size={15} />
                  <span>Xong cả hiệp</span>
                </button>
              )}
              <button
                type="button"
                className="workout-player-secondary-action"
                onClick={() => setPaused((value) => !value)}
              >
                {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} />}
                <span>{paused ? 'Tiếp tục' : 'Tạm dừng'}</span>
              </button>
              {exercises.length > 1 && (
                <button
                  type="button"
                  className="workout-player-skip"
                  onClick={() => handleRotate('next')}
                  aria-label="Xoay sang bài tiếp theo"
                >
                  <RefreshCw size={15} />
                  <span>Xoay bài</span>
                </button>
              )}
            </div>

            <div className="workout-player-bottom-links">
              <button type="button" className="workout-player-finish-early" onClick={onComplete}>
                <CheckCircle2 size={14} /> Hoàn thành &amp; lưu buổi tập
              </button>
              <button type="button" className="workout-player-cancel" onClick={onCancel}>
                Hủy buổi tập
              </button>
            </div>
          </div>
        </div>

        <WorkoutMusicStrip music={music} />

        <footer className="workout-player-footer">
          <CheckCircle2 size={15} />
          <span>
            {rotateMode === 'circuit'
              ? 'Chế độ xoay vòng đang bật: xong mỗi hiệp sẽ tự động chuyển sang bài kế tiếp.'
              : 'Bấm “Xong 1 lần” (hoặc phím Space) sau mỗi rep, hoặc chạm vào tên bài để xoay vòng bất kỳ lúc nào.'}
          </span>
        </footer>
      </section>
    </div>
  );
}

export default WorkoutPlayer;
