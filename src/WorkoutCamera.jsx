import React, { useCallback, useEffect, useRef, useState } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import {
  Bug,
  Camera,
  CameraOff,
  LoaderCircle,
  RefreshCw,
  RotateCcw,
  TriangleAlert,
} from 'lucide-react';
import {
  attachStreamToVideo,
  cameraStreamManager,
  classifyCameraError,
  describeCameraError,
  detachStreamFromVideo,
  isCameraApiSupported,
  isSecureCameraContext,
  listVideoDevices,
  CAMERA_ERROR_CODES,
} from './cameraService.js';
import { poseEngine, POSE_CONNECTIONS } from './poseEngine.js';
import { EXERCISE_KINDS, createExerciseSession, processFrame } from './exerciseSessions.js';
import { visible } from './exerciseAnalyzers.js';
import {
  createReminderManager,
  updateReminders,
  dismissToast,
  setCoachPanel,
  getReminderSnapshot,
} from './reminderManager.js';
import FormReminder from './FormReminder.jsx';
import WorkoutCameraSetup from './CameraSetup.jsx';

export const REQUIRED_BY_KIND = {
  'push-up': [11, 12, 13, 14, 15, 16, 23, 24, 27, 28],
  plank: [11, 12, 13, 14, 23, 24, 27, 28],
  'wall-sit': [11, 12, 23, 24, 25, 26, 27, 28],
  squat: [11, 12, 23, 24, 25, 26, 27, 28],
  lunge: [23, 24, 25, 26, 27, 28],
  'bicep-curl': [11, 12, 13, 14, 15, 16, 23, 24],
  'shoulder-raise': [11, 12, 15, 16, 23, 24],
  'shoulder-press': [11, 12, 13, 14, 15, 16],
  crunch: [11, 12, 23, 24, 25, 26],
  'glute-bridge': [11, 12, 23, 24, 25, 26],
  'hip-hinge': [11, 12, 23, 24, 25, 26],
  'calf-raise': [25, 26, 27, 28, 29, 30, 31, 32],
};

const LANDMARK_NAMES = {
  11: 'vai trái', 12: 'vai phải', 13: 'khuỷu trái', 14: 'khuỷu phải',
  15: 'cổ tay trái', 16: 'cổ tay phải', 23: 'hông trái', 24: 'hông phải',
  25: 'gối trái', 26: 'gối phải', 27: 'cổ chân trái', 28: 'cổ chân phải',
  29: 'gót trái', 30: 'gót phải', 31: 'mũi chân trái', 32: 'mũi chân phải',
};

export const MIN_REQUIRED_VISIBLE_RATIO = 0.6;

function drawSkeleton(canvas, landmarks, { tone }) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const { width, height } = canvas;
  context.clearRect(0, 0, width, height);
  if (!landmarks) return;

  const palette = {
    ok: { stroke: '#22c55e', dot: '#bbf7d0', ring: '#16a34a' },
    warn: { stroke: '#facc15', dot: '#fef08a', ring: '#eab308' },
    bad: { stroke: '#fb7185', dot: '#fecdd3', ring: '#e11d48' },
    idle: { stroke: '#e2e8f0', dot: '#ffffff', ring: '#94a3b8' },
  }[tone] || { stroke: '#a78bfa', dot: '#f6f0ff', ring: '#9b7cf5' };

  const toX = (point) => point.x * width;
  const toY = (point) => point.y * height;

  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.lineWidth = Math.max(3, width / 210);
  context.strokeStyle = palette.stroke;
  context.shadowColor = palette.stroke;
  context.shadowBlur = 10;

  POSE_CONNECTIONS.forEach(([start, end]) => {
    const first = landmarks[start];
    const last = landmarks[end];
    if (!first || !last) return;
    if ((first.visibility ?? 0) < 0.4 || (last.visibility ?? 0) < 0.4) return;
    context.beginPath();
    context.moveTo(toX(first), toY(first));
    context.lineTo(toX(last), toY(last));
    context.stroke();
  });

  context.shadowBlur = 0;
  landmarks.forEach((point) => {
    if (!point || (point.visibility ?? 0) < 0.4) return;
    context.beginPath();
    context.arc(toX(point), toY(point), Math.max(3.5, width / 160), 0, Math.PI * 2);
    context.fillStyle = palette.dot;
    context.fill();
    context.lineWidth = Math.max(1.5, width / 520);
    context.strokeStyle = palette.ring;
    context.stroke();
  });
}

export function computeFrameCheck(landmarks, kindId) {
  const required = REQUIRED_BY_KIND[kindId] || REQUIRED_BY_KIND['push-up'];
  if (!landmarks) {
    return {
      ok: false,
      visibleCount: 0,
      requiredCount: required.length,
      missing: required.map((index) => LANDMARK_NAMES[index] || `#${index}`),
      message: 'Chưa thấy cơ thể trong khung hình.',
    };
  }
  const visibleIndexes = required.filter((index) => visible(landmarks, index, 0.45));
  const missing = required
    .filter((index) => !visible(landmarks, index, 0.45))
    .map((index) => LANDMARK_NAMES[index] || `#${index}`);
  const ratio = visibleIndexes.length / required.length;
  const ok = ratio >= MIN_REQUIRED_VISIBLE_RATIO;
  const message = ok
    ? 'Đã nhận diện đủ điểm khớp.'
    : ratio >= 0.4
      ? `Cần thấy rõ hơn: ${missing.slice(0, 3).join(', ')}.`
      : 'Lùi xa hoặc chỉnh góc camera để thấy rõ cơ thể.';
  return { ok, visibleCount: visibleIndexes.length, requiredCount: required.length, missing, message };
}

function formatDebugAngles(metrics = {}) {
  const entries = [];
  if (Number.isFinite(metrics.elbowAngle)) entries.push(`Elbow: ${Math.round(metrics.elbowAngle)}°`);
  if (Number.isFinite(metrics.kneeAngle)) entries.push(`Knee: ${Math.round(metrics.kneeAngle)}°`);
  if (Number.isFinite(metrics.hipAngle)) entries.push(`Hip: ${Math.round(metrics.hipAngle)}°`);
  if (Number.isFinite(metrics.bodyAngle)) entries.push(`Body: ${Math.round(metrics.bodyAngle)}°`);
  if (Number.isFinite(metrics.shoulderAngle)) entries.push(`Shoulder: ${Math.round(metrics.shoulderAngle)}°`);
  if (Number.isFinite(metrics.torsoAngle)) entries.push(`Torso: ${Math.round(metrics.torsoAngle)}°`);
  if (Number.isFinite(metrics.contraction)) entries.push(`Norm: ${(metrics.contraction * 100).toFixed(0)}%`);
  if (Number.isFinite(metrics.heelLift)) entries.push(`Heel: ${metrics.heelLift.toFixed(2)}`);
  return entries;
}

/**
 * WorkoutCamera
 * - Manages camera lifecycle, MediaPipe pose detection loop, skeleton overlay,
 *   exercise session state machine, Smart AI Form Reminder, and optional Debug Mode.
 * - Supports `autoStart` so entering the Workout Camera Screen opens camera immediately.
 * - Supports `kindId = null` for honest manual/timer tracking without fake counting.
 */
function WorkoutCamera({
  kindId = 'push-up',
  sessionKey = '',
  isActive = false,
  autoStart = false,
  showSetup = false,
  showReminder = true,
  debugMode: debugModeProp,
  onStartWorkout,
  onBack,
  onRep,
  onHoldTick,
  onPoseUpdate,
  onAiStateChange,
  children,
}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const sessionRef = useRef(null);
  const reminderRef = useRef(createReminderManager());
  const mountedRef = useRef(true);
  const animationFrameRef = useRef(0);
  const generationRef = useRef(0);
  const lastUiSyncRef = useRef(0);
  const lastDebugSyncRef = useRef(0);
  const lastVideoTimeRef = useRef(-1);
  const lastEventKeyRef = useRef('');

  const onRepRef = useRef(onRep);
  const onHoldTickRef = useRef(onHoldTick);
  const onPoseUpdateRef = useRef(onPoseUpdate);
  const onAiStateChangeRef = useRef(onAiStateChange);
  const isActiveRef = useRef(isActive);
  const kindRef = useRef(kindId);
  const facingModeRef = useRef('user');
  const activeDeviceIdRef = useRef('');
  const debugEnabledRef = useRef(false);
  const aiStatusRef = useRef('idle');

  const [cameraState, setCameraState] = useState('idle');
  const [cameraError, setCameraError] = useState('');
  const [cameraErrorCode, setCameraErrorCode] = useState('');
  const [devices, setDevices] = useState([]);
  const [activeDeviceId, setActiveDeviceId] = useState('');
  const [facingMode, setFacingMode] = useState('user');
  const [modelLoading, setModelLoading] = useState(false);
  const [poseStatus, setPoseStatus] = useState('idle');
  const [frameCheck, setFrameCheck] = useState({
    ok: false,
    visibleCount: 0,
    requiredCount: 0,
    missing: [],
    message: 'Chưa bật camera.',
  });
  const [reminderSnapshot, setReminderSnapshot] = useState(() => getReminderSnapshot(reminderRef.current));
  const [localDebug, setLocalDebug] = useState(false);
  const [debugInfo, setDebugInfo] = useState(null);

  const isDev = Boolean(import.meta?.env?.DEV);
  const debugEnabled = debugModeProp !== undefined ? Boolean(debugModeProp) : localDebug;
  debugEnabledRef.current = debugEnabled;

  onRepRef.current = onRep;
  onHoldTickRef.current = onHoldTick;
  onPoseUpdateRef.current = onPoseUpdate;
  onAiStateChangeRef.current = onAiStateChange;
  isActiveRef.current = isActive;
  kindRef.current = kindId;

  const emitAiStatus = useCallback((status, label) => {
    if (aiStatusRef.current === status) return;
    aiStatusRef.current = status;
    onAiStateChangeRef.current?.({ status, label });
  }, []);

  const stopLoop = useCallback(() => {
    generationRef.current += 1;
    window.cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = 0;
  }, []);

  const releaseAll = useCallback(({ keepPoseEngine = true } = {}) => {
    stopLoop();
    cameraStreamManager.release();
    detachStreamFromVideo(videoRef.current);
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (canvas && context) context.clearRect(0, 0, canvas.width, canvas.height);
    if (!keepPoseEngine) poseEngine.close();
  }, [stopLoop]);

  // Create or reset exercise session ONLY when the exercise kind/key changes
  // (NOT when pausing/resuming!).
  useEffect(() => {
    sessionRef.current = kindId ? createExerciseSession(kindId) : null;
    reminderRef.current = createReminderManager();
    lastEventKeyRef.current = '';
    setReminderSnapshot(getReminderSnapshot(reminderRef.current));
  }, [kindId, sessionKey]);

  const runDetectionLoop = useCallback((generation) => {
    const process = () => {
      if (!mountedRef.current || generation !== generationRef.current) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas) return;

      if (video.readyState < 2 || video.videoWidth === 0 || video.videoHeight === 0) {
        animationFrameRef.current = window.requestAnimationFrame(process);
        return;
      }

      const now = performance.now();
      const videoTime = video.currentTime;
      // Process every newly decoded frame (no brittle 33ms jitter skipping!)
      if (videoTime === lastVideoTimeRef.current && now - lastUiSyncRef.current < 120) {
        animationFrameRef.current = window.requestAnimationFrame(process);
        return;
      }
      lastVideoTimeRef.current = videoTime;

      try {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }

        const currentKind = kindRef.current;
        if (!currentKind) {
          // Manual/timer tracking mode: clear overlay, do not fake pose rep counting.
          const ctx = canvas.getContext('2d');
          ctx?.clearRect(0, 0, canvas.width, canvas.height);
          emitAiStatus('tracking', 'Theo dõi thủ công');
          animationFrameRef.current = window.requestAnimationFrame(process);
          return;
        }

        const detection = poseEngine.detect(video, now);
        if (!detection) {
          animationFrameRef.current = window.requestAnimationFrame(process);
          return;
        }
        const landmarks = detection.landmarks || null;
        let tone = 'idle';

        if (landmarks) {
          const check = computeFrameCheck(landmarks, currentKind);
          if (now - lastUiSyncRef.current > 180) {
            setFrameCheck(check);
            setPoseStatus('detecting');
          }

          if (isActiveRef.current) {
            if (!sessionRef.current || sessionRef.current.kind.id !== currentKind) {
              sessionRef.current = createExerciseSession(currentKind);
            }
            const result = processFrame(sessionRef.current, landmarks, now);

            if (result.rep) {
              onRepRef.current?.(result);
            }
            if (result.holdSeconds > 0 && EXERCISE_KINDS[currentKind]?.mode === 'hold') {
              onHoldTickRef.current?.(result.holdSeconds, result);
            }

            // Smart AI Form Reminder state manager update.
            const prevState = reminderRef.current.state;
            const prevToastCode = reminderRef.current.toast?.code || '';
            const prevActiveCode = reminderRef.current.activeIssue?.code || '';
            const prevPanelOpen = reminderRef.current.panelOpen;
            updateReminders(reminderRef.current, {
              issues: result.formIssues,
              confidence: result.confidence,
              now,
            });
            const nextState = reminderRef.current.state;
            const nextToastCode = reminderRef.current.toast?.code || '';
            const nextActiveCode = reminderRef.current.activeIssue?.code || '';
            if (
              nextState !== prevState
              || nextToastCode !== prevToastCode
              || nextActiveCode !== prevActiveCode
              || reminderRef.current.panelOpen !== prevPanelOpen
            ) {
              setReminderSnapshot(getReminderSnapshot(reminderRef.current));
            }

            tone = result.confidence >= 0.65 ? 'ok' : 'warn';

            if (result.confidence < 0.5) {
              emitAiStatus('low-confidence', 'Độ tin cậy thấp');
            } else if (result.stage === 'hold') {
              emitAiStatus('holding', 'Đang giữ tư thế');
            } else if (result.stage === 'adjust') {
              emitAiStatus('adjust', 'Điều chỉnh vị trí');
            } else {
              emitAiStatus('detecting', 'AI đang nhận diện');
            }

            if (now - lastUiSyncRef.current > 180 || result.event) {
              onPoseUpdateRef.current?.({
                repValue: result.repValue,
                stage: result.stage,
                stateLabel: result.stateLabel,
                movementPhase: result.movementPhase,
                confidence: result.confidence,
                formScore: result.formScore,
                metrics: result.metrics,
                thresholds: result.thresholds,
                event: result.event,
                formIssues: result.formIssues,
                holdSeconds: result.holdSeconds,
                check,
              });
            }

            if (debugEnabledRef.current && (now - lastDebugSyncRef.current > 120 || result.event)) {
              lastDebugSyncRef.current = now;
              const eventKey = result.event ? `${result.event.type}-${result.event.timestamp}` : '';
              if (eventKey) lastEventKeyRef.current = eventKey;
              setDebugInfo({
                fps: result.debug.fps,
                inferenceMs: detection.inferenceMs ?? poseEngine.lastInferenceMs,
                delegate: detection.delegate || poseEngine.delegate || '?',
                poseStatus: 'DETECTED',
                confidence: result.confidence,
                stateLabel: result.stateLabel,
                stage: result.stage,
                angles: formatDebugAngles(result.metrics),
                thresholds: result.thresholds,
                repCount: result.debug.repCount,
                detections: result.debug.detections,
                misses: result.debug.misses,
                events: result.debug.events.slice(-5).reverse(),
                reminderState: reminderRef.current.state,
                timestamp: detection.timestamp,
              });
            }
          } else {
            tone = check.ok ? 'ok' : 'warn';
            emitAiStatus('paused', 'Đã tạm dừng');
          }
        } else {
          if (now - lastUiSyncRef.current > 200) {
            setFrameCheck({
              ok: false,
              visibleCount: 0,
              requiredCount: (REQUIRED_BY_KIND[currentKind] || []).length,
              missing: [],
              message: 'Chưa thấy cơ thể trong khung hình.',
            });
            setPoseStatus('none');
          }
          tone = 'bad';
          emitAiStatus('no-body', 'Chưa thấy cơ thể');
          if (isActiveRef.current) {
            if (now - lastUiSyncRef.current > 180) {
              onPoseUpdateRef.current?.({
                stage: 'no-pose',
                stateLabel: 'NO POSE',
                movementPhase: 'idle',
                confidence: 0,
                repValue: 0,
                metrics: {},
                thresholds: sessionRef.current?.machine
                  ? {
                      down: sessionRef.current.machine.downThreshold,
                      up: sessionRef.current.machine.upThreshold,
                    }
                  : null,
                event: null,
                formIssues: [],
                check: {
                  ok: false,
                  visibleCount: 0,
                  requiredCount: (REQUIRED_BY_KIND[currentKind] || []).length,
                  missing: [],
                  message: 'Chưa thấy cơ thể trong khung hình.',
                },
              });
            }
            updateReminders(reminderRef.current, { issues: [], confidence: 0, now });
            if (debugEnabledRef.current && now - lastDebugSyncRef.current > 200) {
              lastDebugSyncRef.current = now;
              setDebugInfo((prev) => ({
                ...(prev || {}),
                fps: sessionRef.current?.debug.fps || 0,
                inferenceMs: detection.inferenceMs ?? poseEngine.lastInferenceMs,
                delegate: detection.delegate || poseEngine.delegate || '?',
                poseStatus: 'NO_POSE',
                confidence: 0,
                stateLabel: 'NO POSE',
                timestamp: detection.timestamp,
              }));
            }
          }
        }

        if (now - lastUiSyncRef.current > 180) {
          lastUiSyncRef.current = now;
        }
        drawSkeleton(canvas, landmarks, { tone });
      } catch (error) {
        console.error('[WorkoutCamera] Lỗi phân tích tư thế:', error);
        setCameraError('Không thể phân tích hình ảnh camera. Hãy thử kết nối lại.');
        setCameraErrorCode(CAMERA_ERROR_CODES.UNKNOWN);
        setCameraState('error');
        emitAiStatus('error', 'Lỗi AI');
        releaseAll({ keepPoseEngine: false });
        return;
      }

      animationFrameRef.current = window.requestAnimationFrame(process);
    };
    animationFrameRef.current = window.requestAnimationFrame(process);
  }, [releaseAll, emitAiStatus]);

  const startCamera = useCallback(async (options = {}) => {
    setCameraError('');
    setCameraErrorCode('');
    setPoseStatus('idle');

    if (!isSecureCameraContext()) {
      setCameraError(describeCameraError({ name: 'SecurityError' }).message);
      setCameraErrorCode(CAMERA_ERROR_CODES.INSECURE_CONTEXT);
      setCameraState('error');
      emitAiStatus('error', 'Cần HTTPS/localhost');
      return;
    }
    if (!isCameraApiSupported()) {
      setCameraError(describeCameraError({ name: 'TypeError' }).message);
      setCameraErrorCode(CAMERA_ERROR_CODES.UNSUPPORTED);
      setCameraState('error');
      emitAiStatus('error', 'Không hỗ trợ camera');
      return;
    }

    const generation = ++generationRef.current;
    setCameraState('loading');
    emitAiStatus('loading', 'Đang khởi tạo AI…');

    try {
      const { deviceId = activeDeviceIdRef.current, facingMode: desiredFacing = facingModeRef.current } = options;
      const streamResult = await cameraStreamManager.open(
        { deviceId: deviceId || undefined, facingMode: desiredFacing },
        'workout',
      );
      if (streamResult.stale || !mountedRef.current || generation !== generationRef.current) return;
      const stream = streamResult.stream;

      const video = videoRef.current;
      if (!video) throw new Error('Không thể xác định khung hình camera.');
      const actualFacing = stream.getVideoTracks()[0]?.getSettings?.()?.facingMode || desiredFacing || 'user';
      facingModeRef.current = actualFacing;
      setFacingMode(actualFacing);
      await attachStreamToVideo(video, stream);
      if (!mountedRef.current || generation !== generationRef.current) return;

      // Only load MediaPipe pose model if this exercise uses camera AI tracking.
      if (kindRef.current) {
        setModelLoading(true);
        try {
          await poseEngine.load();
          poseEngine.resetFrameCache();
        } finally {
          if (mountedRef.current) setModelLoading(false);
        }
        if (!mountedRef.current || generation !== generationRef.current) return;
      }

      const freshDevices = await listVideoDevices();
      if (!mountedRef.current || generation !== generationRef.current) return;
      setDevices(freshDevices);
      const settings = stream.getVideoTracks()[0]?.getSettings?.() || {};
      if (settings.deviceId && settings.deviceId !== activeDeviceIdRef.current) {
        activeDeviceIdRef.current = settings.deviceId;
        setActiveDeviceId(settings.deviceId);
      }

      lastVideoTimeRef.current = -1;
      setCameraState('ready');
      setPoseStatus(kindRef.current ? 'detecting' : 'idle');
      emitAiStatus(kindRef.current ? 'ready' : 'tracking', kindRef.current ? 'AI sẵn sàng' : 'Theo dõi thủ công');
      runDetectionLoop(generation);
    } catch (error) {
      if (!mountedRef.current || generation !== generationRef.current) return;
      console.error('[WorkoutCamera] Không thể khởi động camera:', error);
      releaseAll({ keepPoseEngine: true });
      setCameraErrorCode(classifyCameraError(error));
      setCameraError(describeCameraError(error).message);
      setCameraState('error');
      emitAiStatus('error', 'Lỗi camera');
    }
  }, [releaseAll, runDetectionLoop, emitAiStatus]);

  const stopCamera = useCallback(({ releasePoseEngine = false } = {}) => {
    releaseAll({ keepPoseEngine: !releasePoseEngine });
    setCameraState('idle');
    setPoseStatus('idle');
    emitAiStatus('idle', 'Camera đã tắt');
    setFrameCheck({ ok: false, visibleCount: 0, requiredCount: 0, missing: [], message: 'Chưa bật camera.' });
  }, [releaseAll, emitAiStatus]);

  // Mount/unmount lifecycle (StrictMode safe: keeps warm poseEngine loaded!).
  useEffect(() => {
    mountedRef.current = true;
    if (autoStart) {
      startCamera();
    }
    return () => {
      mountedRef.current = false;
      releaseAll({ keepPoseEngine: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Stop detection when tab is hidden; release camera on page unload.
  useEffect(() => {
    function handleVisibility() {
      if (document.visibilityState === 'hidden') {
        stopCamera();
      }
    }
    function handlePageHide() {
      releaseAll({ keepPoseEngine: true });
    }
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [releaseAll, stopCamera]);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return undefined;

    let active = true;
    let appStateListener;
    CapacitorApp.addListener('appStateChange', ({ isActive }) => {
      if (!isActive) stopCamera({ releasePoseEngine: true });
    }).then((listener) => {
      if (active) appStateListener = listener;
      else void listener.remove();
    }).catch((error) => {
      console.error('[WorkoutCamera] Không thể theo dõi trạng thái ứng dụng:', error);
    });

    return () => {
      active = false;
      void appStateListener?.remove();
    };
  }, [stopCamera]);

  const handleSwitchCamera = useCallback((deviceId) => {
    activeDeviceIdRef.current = deviceId;
    setActiveDeviceId(deviceId);
    stopCamera();
    startCamera({ deviceId });
  }, [stopCamera, startCamera]);

  const handleToggleFacing = useCallback(() => {
    const next = facingModeRef.current === 'user' ? 'environment' : 'user';
    facingModeRef.current = next;
    setFacingMode(next);
    activeDeviceIdRef.current = '';
    setActiveDeviceId('');
    stopCamera();
    startCamera({ facingMode: next, deviceId: '' });
  }, [stopCamera, startCamera]);

  const handleToggleCoachPanel = useCallback(() => {
    setCoachPanel(reminderRef.current, !reminderRef.current.panelOpen);
    setReminderSnapshot(getReminderSnapshot(reminderRef.current));
  }, []);

  const handleDismissToast = useCallback(() => {
    dismissToast(reminderRef.current);
    setReminderSnapshot(getReminderSnapshot(reminderRef.current));
  }, []);

  const isReady = cameraState === 'ready';
  const isLoading = cameraState === 'loading';
  const canStart = isReady && frameCheck.ok && !isLoading;

  const feed = (
    <div className={`workout-camera-feed ${showSetup ? 'camera-setup-feed-embed' : ''}`}>
      <video ref={videoRef} autoPlay muted playsInline aria-label="Hình ảnh camera khi tập" />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );

  if (showSetup) {
    return (
      <div className={`workout-camera-setup-shell ${isReady ? 'is-ready' : ''}`}>
        <WorkoutCameraSetup
          kindId={kindId || 'push-up'}
          cameraState={cameraState}
          cameraError={cameraError}
          cameraErrorCode={cameraErrorCode}
          devices={devices}
          activeDeviceId={activeDeviceId}
          facingMode={facingMode}
          poseStatus={poseStatus}
          visibleCount={frameCheck.visibleCount}
          requiredCount={frameCheck.requiredCount}
          frameCheck={frameCheck}
          canStart={canStart}
          loadingModel={modelLoading}
          onStartCamera={() => startCamera()}
          onRetryCamera={() => startCamera()}
          onSwitchCamera={handleSwitchCamera}
          onToggleFacing={handleToggleFacing}
          onStartWorkout={onStartWorkout}
          onBack={onBack}
          preview={feed}
        />
      </div>
    );
  }

  return (
    <div className={`workout-camera ${isReady ? 'is-ready' : ''} ${facingMode === 'user' ? 'is-mirrored' : ''}`}>
      <div className="workout-camera-feed">
        <video ref={videoRef} autoPlay muted playsInline aria-label="Hình ảnh camera khi tập" />
        <canvas ref={canvasRef} aria-hidden="true" />

        {!isReady && (
          <div className="workout-camera-placeholder">
            <span className="workout-camera-icon">
              {isLoading ? <LoaderCircle size={26} className="workout-camera-spinner" /> : <Camera size={26} />}
            </span>
            <strong>
              {isLoading
                ? (modelLoading ? 'Đang tải mô hình AI…' : 'Đang mở camera…')
                : cameraState === 'error'
                  ? 'Không thể kết nối camera'
                  : 'Sẵn sàng bật camera'}
            </strong>
            {cameraError && (
              <p className="workout-camera-error" role="alert">
                <TriangleAlert size={14} /> {cameraError}
              </p>
            )}
            <button
              type="button"
              className="workout-camera-start"
              onClick={() => startCamera()}
              disabled={isLoading}
            >
              {isLoading ? <LoaderCircle size={16} className="workout-camera-spinner" /> : cameraState === 'error' ? <RefreshCw size={16} /> : <Camera size={16} />}
              {isLoading ? 'Đang kết nối…' : cameraState === 'error' ? 'Thử lại' : 'Bật camera'}
            </button>
          </div>
        )}

        {isReady && (
          <div className="workout-camera-utility-bar">
            {devices.length > 1 && (
              <select
                className="workout-camera-select"
                value={activeDeviceId}
                onChange={(event) => handleSwitchCamera(event.target.value)}
                aria-label="Chọn camera"
              >
                {devices.map((device, index) => (
                  <option key={device.deviceId || index} value={device.deviceId}>
                    {device.label || `Camera ${index + 1}`}
                  </option>
                ))}
              </select>
            )}
            <button type="button" className="workout-cam-btn" onClick={handleToggleFacing} aria-label="Đổi camera trước/sau" title="Đổi camera trước/sau">
              <RotateCcw size={15} />
            </button>
            {isDev && debugModeProp === undefined && (
              <button
                type="button"
                className={`workout-cam-btn ${debugEnabled ? 'active' : ''}`}
                onClick={() => setLocalDebug((value) => !value)}
                aria-label="Bật/tắt Debug Mode"
                title="Debug Mode"
              >
                <Bug size={15} />
              </button>
            )}
            <button type="button" className="workout-cam-btn" onClick={stopCamera} aria-label="Tắt camera" title="Tắt camera">
              <CameraOff size={15} />
            </button>
          </div>
        )}

        {showReminder && kindId && (
          <FormReminder
            snapshot={reminderSnapshot}
            onTogglePanel={handleToggleCoachPanel}
            onDismissToast={handleDismissToast}
          />
        )}

        {debugEnabled && debugInfo && (
          <div className="workout-debug-panel" aria-live="off">
            <div className="workout-debug-row">
              <strong>DEBUG</strong>
              <span>{debugInfo.fps.toFixed(1)} FPS · {(debugInfo.inferenceMs || 0).toFixed(0)}ms ({debugInfo.delegate})</span>
            </div>
            <div className="workout-debug-row">
              <span>Pose</span>
              <span>{debugInfo.poseStatus} · conf {Math.round((debugInfo.confidence || 0) * 100)}%</span>
            </div>
            <div className="workout-debug-row">
              <span>State</span>
              <strong className="dbg-state">{debugInfo.stateLabel}</strong>
            </div>
            <div className="workout-debug-row">
              <span>Reps</span>
              <span>{debugInfo.repCount ?? 0} (ok {debugInfo.detections ?? 0} / miss {debugInfo.misses ?? 0})</span>
            </div>
            {debugInfo.thresholds && (
              <div className="workout-debug-row">
                <span>Thr</span>
                <span>low {debugInfo.thresholds.down.toFixed(2)} · high {debugInfo.thresholds.up.toFixed(2)}</span>
              </div>
            )}
            {debugInfo.angles?.length > 0 && (
              <div className="workout-debug-angles">{debugInfo.angles.join(' | ')}</div>
            )}
            {debugInfo.events?.length > 0 && (
              <div className="workout-debug-events">
                {debugInfo.events.map((ev, i) => (
                  <div key={`${ev.timestamp}-${i}`}>
                    {ev.type}{ev.reason ? ` (${ev.reason})` : ev.repNumber ? ` #${ev.repNumber}` : ''}
                  </div>
                ))}
              </div>
            )}
            <div className="workout-debug-row">
              <span>Reminder</span>
              <span>{debugInfo.reminderState}</span>
            </div>
          </div>
        )}

        {children}
      </div>
    </div>
  );
}

export default WorkoutCamera;
export { EXERCISE_KINDS };
