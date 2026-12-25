import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus,
  Square,
  Timer,
  Undo2,
  X,
  Zap,
} from 'lucide-react';
import WorkoutCamera from './WorkoutCamera.jsx';
import FitnessBattle from './FitnessBattle.jsx';
import { WorkoutMusicStrip } from './MusicPlayerBar.jsx';
import { detectExerciseKind, EXERCISE_KINDS } from './exerciseSessions.js';
import {
  advanceRep,
  completeCurrentSet,
  getExercisePlan,
  normalizeWorkoutProgress,
  rotateExercise,
  undoRep,
} from './workoutLogic.js';

function formatTimer(seconds = 0) {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Clean, distraction-free Workout Camera Screen.
 * Prioritizes:
 *  - Live Camera + Skeleton Overlay
 *  - Rep Counter (or Hold Timer for plank / wall-sit / isometric exercises)
 *  - Progress indicator
 *  - AI Status badge
 *  - Pause & End Workout buttons
 *  - Smart AI Form Reminder icon & Coach Panel (inside WorkoutCamera)
 *
 * No repeated exercise descriptions, muscle articles, or instructional essays here!
 */
function WorkoutPlayer({ session, music, onProgress, onComplete, onCancel, onMinimize }) {
  const exercises = session.exercises || [];
  const [progress, setProgress] = useState(() => normalizeWorkoutProgress(session.progress, exercises));
  const [paused, setPaused] = useState(false);
  const [repPulse, setRepPulse] = useState(0);
  const [battleOpen, setBattleOpen] = useState(false);
  const [aiStatus, setAiStatus] = useState({ status: 'loading', label: 'Đang khởi tạo AI…' });
  const [holdSeconds, setHoldSeconds] = useState(0);
  const [manualTimerSec, setManualTimerSec] = useState(0);

  const completionHandled = useRef(false);
  const lastHoldFloorRef = useRef(0);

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

  // Real AI mapping — null means honest manual/timer tracking (never fake push-up!).
  const aiKindId = useMemo(() => detectExerciseKind(exercise?.name || ''), [exercise?.name]);
  const aiKind = aiKindId ? EXERCISE_KINDS[aiKindId] : null;
  const isHoldMode = Boolean(aiKind?.mode === 'hold' || plan.isHold);
  const isManualTracking = !aiKind;

  const isCurrentExerciseDone = currentItem.completedSets >= currentItem.targetSets;
  const activeSetNumber = Math.min(currentItem.targetSets, currentItem.completedSets + 1);

  const totalSets = progress.items.reduce((sum, item) => sum + item.targetSets, 0);
  const completedSetsTotal = progress.items.reduce((sum, item) => sum + item.completedSets, 0);
  const currentSetFraction = !isCurrentExerciseDone
    ? (isHoldMode ? holdSeconds : currentItem.repCount) / Math.max(1, currentItem.targetCount)
    : 0;
  const overallPercent = Math.min(
    100,
    ((completedSetsTotal + Math.min(1, currentSetFraction)) / Math.max(1, totalSets)) * 100,
  );

  // Sync progress upstream.
  useEffect(() => {
    onProgress(progress);
  }, [onProgress, progress]);

  // Reset hold / manual timer when switching exercise or set.
  useEffect(() => {
    setHoldSeconds(0);
    setManualTimerSec(0);
    lastHoldFloorRef.current = 0;
  }, [safeExerciseIndex, currentItem.completedSets]);

  // Auto-complete workout once all sets finish.
  useEffect(() => {
    if (progress.phase === 'done' && !completionHandled.current) {
      completionHandled.current = true;
      onComplete();
    } else if (progress.phase !== 'done') {
      completionHandled.current = false;
    }
  }, [onComplete, progress.phase]);

  // Manual timer for unsupported hold exercises ONLY (never used to fake rep counting!).
  useEffect(() => {
    if (!isManualTracking || !plan.isHold || paused || isCurrentExerciseDone || progress.phase === 'done') {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setManualTimerSec((value) => {
        const next = value + 1;
        setHoldSeconds(next);
        if (next >= currentItem.targetCount) {
          setProgress((cur) => completeCurrentSet(cur));
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isManualTracking, plan.isHold, paused, isCurrentExerciseDone, progress.phase, currentItem.targetCount]);

  const handleAutoRep = useCallback(() => {
    if (paused || isCurrentExerciseDone || progress.phase === 'done') return;
    setRepPulse((value) => value + 1);
    setProgress((current) => advanceRep(current));
  }, [paused, isCurrentExerciseDone, progress.phase]);

  const handleHoldTick = useCallback((seconds) => {
    if (paused || isCurrentExerciseDone || progress.phase === 'done') return;
    setHoldSeconds(seconds);
    const floored = Math.floor(seconds);
    if (floored > lastHoldFloorRef.current) {
      lastHoldFloorRef.current = floored;
      setRepPulse((value) => value + 1);
      if (floored >= currentItem.targetCount) {
        setProgress((current) => completeCurrentSet(current));
      }
    }
  }, [paused, isCurrentExerciseDone, progress.phase, currentItem.targetCount]);

  const handleUndoRep = useCallback(() => {
    if (paused || progress.phase === 'done') return;
    setProgress((current) => undoRep(current));
  }, [paused, progress.phase]);

  const handleManualRep = useCallback(() => {
    if (paused || isCurrentExerciseDone || progress.phase === 'done') return;
    setRepPulse((value) => value + 1);
    setProgress((current) => advanceRep(current));
  }, [paused, isCurrentExerciseDone, progress.phase]);

  const handleRotate = useCallback((target) => {
    setProgress((current) => rotateExercise(current, target));
  }, []);

  const handleAiStateChange = useCallback((state) => {
    setAiStatus(state);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    function onKeyDown(event) {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'Escape') {
        onMinimize();
      } else if (event.key === 'ArrowLeft' && exercises.length > 1) {
        event.preventDefault();
        handleRotate('prev');
      } else if (event.key === 'ArrowRight' && exercises.length > 1) {
        event.preventDefault();
        handleRotate('next');
      } else if (event.key === ' ') {
        event.preventDefault();
        setPaused((v) => !v);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exercises.length, handleRotate, onMinimize]);

  if (!exercise) return null;

  if (battleOpen && aiKindId) {
    return (
      <div className="workout-player-backdrop">
        <section className="workout-player workout-player-battle" role="dialog" aria-modal="true" aria-label="Fitness Battle">
          <FitnessBattle kindId={aiKindId} onExit={() => setBattleOpen(false)} />
        </section>
      </div>
    );
  }

  const displayCount = isHoldMode
    ? formatTimer(isManualTracking ? manualTimerSec : holdSeconds)
    : isCurrentExerciseDone
      ? currentItem.targetCount
      : currentItem.repCount;
  const displayTarget = isHoldMode ? formatTimer(currentItem.targetCount) : currentItem.targetCount;
  const canUndo = !isHoldMode && (currentItem.repCount > 0 || currentItem.completedSets > 0);

  return (
    <div className="workout-camera-screen-backdrop">
      <section className="workout-camera-screen" role="dialog" aria-modal="true" aria-label={exercise.name}>
        {/* Minimal top bar: exercise name, AI status, progress, minimize */}
        <header className="wcs-topbar">
          <div className="wcs-title-group">
            {exercises.length > 1 && (
              <button
                type="button"
                className="wcs-nav-arrow"
                onClick={() => handleRotate('prev')}
                aria-label="Bài trước"
              >
                <ChevronLeft size={16} />
              </button>
            )}
            <div className="wcs-title-copy">
              <strong>{exercise.name}</strong>
              <span className="wcs-set-chip">
                {isCurrentExerciseDone
                  ? 'Hoàn thành'
                  : `Hiệp ${activeSetNumber}/${currentItem.targetSets}`}
                {exercises.length > 1 ? ` · ${safeExerciseIndex + 1}/${exercises.length}` : ''}
              </span>
            </div>
            {exercises.length > 1 && (
              <button
                type="button"
                className="wcs-nav-arrow"
                onClick={() => handleRotate('next')}
                aria-label="Bài tiếp theo"
              >
                <ChevronRight size={16} />
              </button>
            )}
          </div>

          <div className="wcs-status-group">
            <span className={`wcs-ai-pill state-${aiStatus.status}`}>
              <i /> {aiStatus.label}
            </span>
            {aiKindId && (
              <button
                type="button"
                className="wcs-battle-btn"
                onClick={() => setBattleOpen(true)}
                title="Fitness Battle"
                aria-label="Mở Fitness Battle"
              >
                <Zap size={14} />
              </button>
            )}
            <button
              type="button"
              className="wcs-close-btn"
              onClick={onMinimize}
              aria-label="Thu nhỏ màn hình tập"
              title="Thu nhỏ"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Thin workout progress bar */}
        <div className="wcs-progress" aria-label="Tiến độ bài tập">
          <span style={{ width: `${overallPercent}%` }} />
        </div>

        {/* Main camera viewport with skeleton & floating HUD counter */}
        <div className="wcs-stage">
          <WorkoutCamera
            kindId={aiKindId}
            sessionKey={`${session.id}-${safeExerciseIndex}-${currentItem.completedSets}`}
            isActive={!paused && !isCurrentExerciseDone && progress.phase !== 'done'}
            autoStart
            showReminder
            onRep={handleAutoRep}
            onHoldTick={handleHoldTick}
            onAiStateChange={handleAiStateChange}
          >
            {/* Floating rep / hold counter */}
            <div className={`wcs-counter-hud ${isCurrentExerciseDone ? 'is-done' : ''}`} key={repPulse}>
              <small>{isHoldMode ? 'GIỮ TƯ THẾ' : isManualTracking ? 'THEO DÕI' : 'REPS'}</small>
              <strong>{displayCount}</strong>
              <span>/ {displayTarget}</span>
            </div>

            {paused && (
              <div className="wcs-paused-overlay">
                <Pause size={30} />
                <strong>Tạm dừng</strong>
              </div>
            )}

            {isCurrentExerciseDone && (
              <div className="wcs-done-overlay">
                <CheckCircle2 size={32} />
                <strong>Đã hoàn thành bài tập</strong>
                {exercises.length > 1 ? (
                  <button type="button" className="wcs-next-cta" onClick={() => handleRotate('next')}>
                    Bài tiếp theo <ChevronRight size={16} />
                  </button>
                ) : (
                  <button type="button" className="wcs-next-cta" onClick={onComplete}>
                    <Check size={16} /> Hoàn thành buổi tập
                  </button>
                )}
              </div>
            )}
          </WorkoutCamera>
        </div>

        {/* Minimal bottom bar: Pause, End Workout, Manual Fallback (only for non-AI), Global Music */}
        <footer className="wcs-bottombar">
          <div className="wcs-actions">
            <button
              type="button"
              className="wcs-btn wcs-btn-pause"
              onClick={() => setPaused((v) => !v)}
            >
              {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} />}
              <span>{paused ? 'Tiếp tục' : 'Tạm dừng'}</span>
            </button>

            {isManualTracking && !isHoldMode && !isCurrentExerciseDone && (
              <button
                type="button"
                className="wcs-btn wcs-btn-manual"
                onClick={handleManualRep}
                disabled={paused}
              >
                <Plus size={16} />
                <span>+1 {currentItem.unit}</span>
              </button>
            )}

            {isManualTracking && isHoldMode && !isCurrentExerciseDone && (
              <span className="wcs-timer-badge"><Timer size={14} /> Tự đếm giờ</span>
            )}

            {canUndo && (
              <button
                type="button"
                className="wcs-btn wcs-btn-icon"
                onClick={handleUndoRep}
                disabled={paused}
                aria-label="Lùi lại 1 rep"
                title="Lùi 1 rep"
              >
                <Undo2 size={16} />
              </button>
            )}

            <button
              type="button"
              className="wcs-btn wcs-btn-end"
              onClick={onComplete}
            >
              <Square size={14} />
              <span>Kết thúc</span>
            </button>
          </div>

          <WorkoutMusicStrip music={music} compact />
        </footer>
      </section>
    </div>
  );
}

export default WorkoutPlayer;
