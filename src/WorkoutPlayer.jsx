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
import {
  detectExerciseKind,
  EXERCISE_KINDS,
  getExerciseAnalysisProfile,
} from './exerciseSessions.js';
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

function getMovementFeedback(analysis) {
  if (!analysis) return 'Đang chờ AI nhận diện đủ các khớp cần thiết.';
  if (analysis.stage === 'no-pose') {
    return analysis.check?.message || 'Chưa nhận diện được cơ thể trong khung hình.';
  }
  if (analysis.confidence < 0.5) {
    return 'Độ tin cậy nhận diện thấp. Chỉnh camera, ánh sáng và tránh che khuất các khớp cần theo dõi.';
  }
  if (analysis.event?.type === 'rep-rejected') {
    if (analysis.event.reason === 'partial-range') return 'REP chưa được tính: bạn chưa đạt đủ biên độ mục tiêu.';
    if (analysis.event.reason === 'too-fast') return 'REP chưa được tính: hãy thực hiện chậm và kiểm soát hơn.';
    if (analysis.event.reason === 'cooldown') return 'Hãy chờ ổn định trước khi bắt đầu REP tiếp theo.';
  }
  if (analysis.event?.type === 'rep-completed') return 'Đã ghi nhận một REP hợp lệ.';

  const formError = analysis.formIssues?.find((item) => item.severity === 'error');
  if (formError) return `${formError.message} REP sẽ chưa được tính khi lỗi này còn xuất hiện.`;
  if (analysis.movementPhase === 'idle') return 'Vào vị trí bắt đầu để AI xác nhận tư thế trước khi đếm.';
  if (analysis.movementPhase === 'ready') return 'Vị trí bắt đầu đã xác nhận. Bắt đầu chuyển động.';
  if (analysis.movementPhase === 'outgoing') return 'Tiếp tục chuyển động đến khi đạt ngưỡng biên độ mục tiêu.';
  if (analysis.movementPhase === 'peak') return 'Đã đạt pha đích. Hãy quay lại hoàn toàn vị trí bắt đầu.';
  if (analysis.movementPhase === 'returning') return 'Đang trở về vị trí bắt đầu; hoàn tất chuyển động để tính REP.';
  if (analysis.stage === 'hold') return 'Tư thế đạt yêu cầu. Tiếp tục giữ ổn định.';
  if (analysis.stage === 'adjust') return 'Điều chỉnh tư thế theo hướng dẫn trước khi tiếp tục.';
  return 'AI đang theo dõi chuyển động thực tế.';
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
  const [poseAnalysis, setPoseAnalysis] = useState(null);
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
  const analysisProfile = useMemo(() => getExerciseAnalysisProfile(aiKindId), [aiKindId]);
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
    setPoseAnalysis(null);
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

  const handlePoseUpdate = useCallback((analysis) => {
    setPoseAnalysis(analysis);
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
  const movementValue = Number.isFinite(poseAnalysis?.repValue) ? poseAnalysis.repValue : 0;
  const rangeTarget = poseAnalysis?.thresholds?.up;
  const rangeProgress = Number.isFinite(rangeTarget) && rangeTarget > 0
    ? Math.max(0, Math.min(100, (movementValue / rangeTarget) * 100))
    : 0;
  const formScore = poseAnalysis?.confidence >= 0.5 && Number.isFinite(poseAnalysis?.formScore)
    ? Math.max(0, Math.min(100, Math.round(poseAnalysis.formScore * 100)))
    : null;
  const formScoreLabel = formScore === null
    ? 'Đang chờ tư thế'
    : formScore >= 90
      ? 'Rất chuẩn'
      : formScore >= 70
        ? 'Đạt chuẩn'
        : 'Cần điều chỉnh';
  const currentAngle = analysisProfile?.angleMetric
    ? poseAnalysis?.metrics?.[analysisProfile.angleMetric]
    : null;
  const rangeTargetStart = analysisProfile?.angleAtContraction && poseAnalysis?.thresholds
    ? Math.round(analysisProfile.angleAtContraction(poseAnalysis.thresholds.down))
    : null;
  const rangeTargetEnd = analysisProfile?.angleAtContraction && poseAnalysis?.thresholds
    ? Math.round(analysisProfile.angleAtContraction(poseAnalysis.thresholds.up))
    : null;
  const rangeTargetValue = analysisProfile?.rangeAtContraction && poseAnalysis?.thresholds
    ? analysisProfile.rangeAtContraction(poseAnalysis.thresholds.up)
    : null;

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
            onPoseUpdate={handlePoseUpdate}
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

        {aiKindId ? (
          <section className="wcs-analysis-panel" aria-live="polite" aria-label="AI Movement Analysis">
            <div className="wcs-analysis-heading">
              <div>
                <span>AI MOVEMENT ANALYSIS</span>
                <small>{aiKind?.cameraHint}</small>
              </div>
              <strong className={`wcs-analysis-confidence ${poseAnalysis?.confidence >= 0.5 ? 'is-ready' : ''}`}>
                AI {Math.round((poseAnalysis?.confidence || 0) * 100)}%
              </strong>
            </div>
            <div className={`wcs-form-score ${formScore === null ? 'is-pending' : ''}`}>
              <div className="wcs-form-score-copy">
                <span>ĐỘ CHUẨN ĐỘNG TÁC</span>
                <small>{formScoreLabel} · điểm cập nhật trực tiếp</small>
              </div>
              <strong>{formScore === null ? '—' : `${formScore}%`}</strong>
              <div
                className="wcs-form-score-track"
                {...(formScore === null
                  ? { role: 'img', 'aria-label': 'Chưa có điểm độ chuẩn động tác' }
                  : { role: 'meter', 'aria-label': 'Mức độ chuẩn động tác', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': formScore })}
              >
                <span style={{ width: `${formScore ?? 0}%` }} />
              </div>
            </div>
            <div className="wcs-analysis-grid">
              <div className="wcs-analysis-item">
                <small>Đang theo dõi</small>
                <strong>{analysisProfile?.joints?.join(' · ') || 'Các khớp cần thiết theo bài tập'}</strong>
              </div>
              <div className="wcs-analysis-item">
                <small>{analysisProfile?.angleLabel || analysisProfile?.rangeLabel || 'Trạng thái chuyển động'}</small>
                <strong>
                  {Number.isFinite(currentAngle)
                    ? `${Math.round(currentAngle)}°`
                    : analysisProfile?.rangeMetric && Number.isFinite(poseAnalysis?.metrics?.[analysisProfile.rangeMetric])
                      ? poseAnalysis.metrics[analysisProfile.rangeMetric].toFixed(2)
                      : poseAnalysis?.stateLabel || 'Đang chờ dữ liệu'}
                </strong>
                {Number.isFinite(rangeTargetStart) && Number.isFinite(rangeTargetEnd) && (
                  <small>Ngưỡng đầu {rangeTargetStart}° · pha đích {rangeTargetEnd}°</small>
                )}
                {Number.isFinite(rangeTargetValue) && (
                  <small>Ngưỡng nâng gót mục tiêu: {rangeTargetValue.toFixed(2)} (tỷ lệ khung hình)</small>
                )}
              </div>
              <div className="wcs-analysis-item wcs-analysis-rom">
                <small>Biên độ hiện tại · mục tiêu</small>
                <strong>
                  {isHoldMode
                    ? 'Bài giữ tư thế · không áp dụng biên độ REP'
                    : poseAnalysis?.confidence >= 0.5 && poseAnalysis?.thresholds
                    ? `${Math.round(movementValue * 100)}% · ${Math.round(poseAnalysis.thresholds.up * 100)}%`
                    : 'Chưa đủ dữ liệu tin cậy'}
                </strong>
                <div className="wcs-analysis-track" aria-label={`Tiến trình biên độ ${Math.round(rangeProgress)} phần trăm`}>
                  <span style={{ width: `${rangeProgress}%` }} />
                </div>
              </div>
            </div>
            <div className={`wcs-analysis-feedback ${poseAnalysis?.event?.type === 'rep-completed' ? 'is-success' : ''}`}>
              <span>{poseAnalysis?.stateLabel || 'ĐANG CHỜ'}</span>
              <p>{getMovementFeedback(poseAnalysis)}</p>
            </div>
            <div className="wcs-analysis-legend" aria-label="Chú giải skeleton">
              <span><i className="is-detected" /> Skeleton confidence tốt</span>
              <span><i className="is-uncertain" /> Skeleton confidence thấp</span>
              <span>AI confidence phản ánh nhận diện, không phải điểm form</span>
            </div>
          </section>
        ) : (
          <section className="wcs-analysis-panel wcs-analysis-manual">
            <span>AI MOVEMENT ANALYSIS</span>
            <p>Bài tập này chưa có analyzer chuyển động đáng tin cậy. Số lần được theo dõi thủ công, không phải kết quả AI.</p>
          </section>
        )}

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
