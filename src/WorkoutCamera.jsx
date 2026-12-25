import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, LoaderCircle, RefreshCw, RotateCcw, ShieldCheck, TriangleAlert } from 'lucide-react';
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
import { pickCoachCue } from './fitnessCoach.js';
import { visible } from './exerciseAnalyzers.js';
import WorkoutCameraSetup from './CameraSetup.jsx';

export const REQUIRED_BY_KIND = {
  'push-up': [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28],
  plank: [11, 12, 13, 14, 15, 16, 23, 24, 27, 28],
  squat: [11, 12, 23, 24, 25, 26, 27, 28],
  'bicep-curl': [11, 12, 13, 14, 15, 16, 23, 24],
};

const LANDMARK_NAMES = {
  11: 'vai trái', 12: 'vai phải', 13: 'khuỷu trái', 14: 'khuỷu phải', 15: 'cổ tay trái', 16: 'cổ tay phải',
  23: 'hông trái', 24: 'hông phải', 25: 'gối trái', 26: 'gối phải', 27: 'cổ chân trái', 28: 'cổ chân phải',
};

export const MIN_REQUIRED_VISIBLE_RATIO = 0.8;

function drawSkeleton(canvas, landmarks, { tone, mirrored }) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const { width, height } = canvas;
  context.clearRect(0, 0, width, height);
  if (!landmarks) return;

  const palette = {
    ok: { stroke: '#22d3ee', dot: '#a5f3fc', ring: '#0ea5e9' },
    warn: { stroke: '#facc15', dot: '#fef08a', ring: '#eab308' },
    bad: { stroke: '#fb7185', dot: '#fecdd3', ring: '#e11d48' },
    idle: { stroke: '#a78bfa', dot: '#f6f0ff', ring: '#9b7cf5' },
  }[tone] || { stroke: '#a78bfa', dot: '#f6f0ff', ring: '#9b7cf5' };

  const toX = (point) => (mirrored ? 1 - point.x : point.x) * width;
  const toY = (point) => point.y * height;

  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.lineWidth = Math.max(3, width / 200);
  context.strokeStyle = palette.stroke;
  context.shadowColor = palette.stroke;
  context.shadowBlur = 10;

  POSE_CONNECTIONS.forEach(([start, end]) => {
    const first = landmarks[start];
    const last = landmarks[end];
    if ((first.visibility ?? 0) < 0.5 || (last.visibility ?? 0) < 0.5) return;
    context.beginPath();
    context.moveTo(toX(first), toY(first));
    context.lineTo(toX(last), toY(last));
    context.stroke();
  });

  context.shadowBlur = 0;
  landmarks.forEach((point) => {
    if ((point.visibility ?? 0) < 0.5) return;
    context.beginPath();
    context.arc(toX(point), toY(point), Math.max(4, width / 150), 0, Math.PI * 2);
    context.fillStyle = palette.dot;
    context.fill();
    context.lineWidth = Math.max(1.5, width / 500);
    context.strokeStyle = palette.ring;
    context.stroke();
  });
}

export function computeFrameCheck(landmarks, kindId) {
  const required = REQUIRED_BY_KIND[kindId] || REQUIRED_BY_KIND['push-up'];
  if (!landmarks) {
    return { ok: false, visibleCount: 0, requiredCount: required.length, missing: required.map((index) => LANDMARK_NAMES[index] || `#${index}`), message: 'Chưa thấy cơ thể trong khung hình. Hãy bước vào giữa khung.' };
  }
  const visibleIndexes = required.filter((index) => visible(landmarks, index));
  const missing = required.filter((index) => !visible(landmarks, index)).map((index) => LANDMARK_NAMES[index] || `#${index}`);
  const ratio = visibleIndexes.length / required.length;
  const ok = ratio >= MIN_REQUIRED_VISIBLE_RATIO;
  let message;
  if (ok) message = 'Khung hình đạt yêu cầu. Bạn có thể bắt đầu.';
  else if (ratio >= 0.5) message = `Thiếu một số điểm khớp: ${missing.join(', ')}. Hãy điều chỉnh camera hoặc vị trí.`;
  else message = 'Chưa thấy đủ cơ thể. Hãy lùi camera hoặc đứng vào giữa khung.';
  return { ok, visibleCount: visibleIndexes.length, requiredCount: required.length, missing, message };
}

/**
 * WorkoutCamera
 * - Manages camera start/stop and device switching.
 * - Runs MediaPipe pose detection + exercise analysis and draws the skeleton.
 * - Reports reps / hold time / pose updates up to the parent.
 * - Renders the Camera Setup screen (guidance + readiness gating) when
 *   `showSetup` is true and the workout has not started yet.
 */
function WorkoutCamera({
  kindId = 'push-up',
  isActive = false,
  showSetup = false,
  onStartWorkout,
  onBack,
  onRep,
  onHoldTick,
  onPoseUpdate,
}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const sessionRef = useRef(null);
  const animationFrameRef = useRef(0);
  const generationRef = useRef(0);
  const lastDetectionAtRef = useRef(0);
  const lastRepAtRef = useRef(0);
  const onRepRef = useRef(onRep);
  const onHoldTickRef = useRef(onHoldTick);
  const onPoseUpdateRef = useRef(onPoseUpdate);
  const isActiveRef = useRef(isActive);
  const kindRef = useRef(kindId);
  const facingModeRef = useRef('user');
  const activeDeviceIdRef = useRef('');
  const coachTextRef = useRef('');

  const [cameraState, setCameraState] = useState('idle');
  const [cameraError, setCameraError] = useState('');
  const [cameraErrorCode, setCameraErrorCode] = useState('');
  const [devices, setDevices] = useState([]);
  const [activeDeviceId, setActiveDeviceId] = useState('');
  const [facingMode, setFacingMode] = useState('user');
  const [modelLoading, setModelLoading] = useState(false);
  const [poseStatus, setPoseStatus] = useState('idle');
  const [frameCheck, setFrameCheck] = useState({ ok: false, visibleCount: 0, requiredCount: 0, missing: [], message: 'Chưa bật camera.' });
  const [coachCue, setCoachCue] = useState(null);

  onRepRef.current = onRep;
  onHoldTickRef.current = onHoldTick;
  onPoseUpdateRef.current = onPoseUpdate;
  isActiveRef.current = isActive;
  kindRef.current = kindId;

  const stopLoop = useCallback(() => {
    generationRef.current += 1;
    window.cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = 0;
  }, []);

  const releaseAll = useCallback(({ keepPoseEngine = false } = {}) => {
    stopLoop();
    cameraStreamManager.release();
    detachStreamFromVideo(videoRef.current);
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (canvas && context) context.clearRect(0, 0, canvas.width, canvas.height);
    if (!keepPoseEngine) poseEngine.close();
  }, [stopLoop]);

  // Release camera + model when the component unmounts or the user leaves.
  useEffect(() => () => {
    releaseAll();
  }, [releaseAll]);

  // Reset analyzer when exercise changes or the session is paused.
  useEffect(() => {
    sessionRef.current = isActive ? createExerciseSession(kindRef.current) : null;
    lastRepAtRef.current = 0;
    coachTextRef.current = '';
    setCoachCue(null);
  }, [kindId, isActive]);

  // When the screen becomes hidden or the page unloads, stop the stream to
  // avoid a lingering camera LED / lock on mobile browsers.
  useEffect(() => {
    function handleVisibility() {
      if (document.visibilityState === 'hidden') stopLoop();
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
  }, [releaseAll, stopLoop]);

  const runDetectionLoop = useCallback((generation) => {
    const process = () => {
      if (generation !== generationRef.current) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas) return;

      if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || video.videoWidth === 0) {
        animationFrameRef.current = window.requestAnimationFrame(process);
        return;
      }

      const now = performance.now();
      if (now - lastDetectionAtRef.current < 33) {
        animationFrameRef.current = window.requestAnimationFrame(process);
        return;
      }
      lastDetectionAtRef.current = now;

      try {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }
        const detection = poseEngine.detect(video, now);
        const landmarks = detection?.landmarks || null;
        let tone = 'idle';

        if (landmarks) {
          const check = computeFrameCheck(landmarks, kindRef.current);
          setFrameCheck(check);
          setPoseStatus('detecting');

          if (isActiveRef.current) {
            if (!sessionRef.current) sessionRef.current = createExerciseSession(kindRef.current);
            const result = processFrame(sessionRef.current, landmarks, now);
            if (result.rep) {
              lastRepAtRef.current = now;
              onRepRef.current?.();
            }
            if (result.holdSeconds > 0) onHoldTickRef.current?.(result.holdSeconds);

            const cue = pickCoachCue({
              kindId: kindRef.current,
              analysis: { formIssues: result.formIssues, confidence: result.confidence },
              confidence: result.confidence,
              stage: result.stage,
              lastRepAt: lastRepAtRef.current,
              now,
              formScore: result.formScore,
            });
            if (cue && cue.text !== coachTextRef.current) {
              coachTextRef.current = cue.text;
              setCoachCue(cue);
            }
            tone = cue?.tone === 'error' ? 'bad' : cue?.tone === 'warning' ? 'warn' : 'ok';
            onPoseUpdateRef.current?.({
              repValue: result.repValue,
              stage: result.stage,
              confidence: result.confidence,
              formScore: result.formScore,
              metrics: result.metrics,
              holdSeconds: result.holdSeconds,
              check,
            });
          } else {
            tone = check.ok ? 'ok' : 'warn';
          }
        } else {
          setFrameCheck({ ok: false, visibleCount: 0, requiredCount: (REQUIRED_BY_KIND[kindRef.current] || []).length, missing: [], message: 'Chưa thấy cơ thể trong khung hình.' });
          setPoseStatus('none');
          tone = 'bad';
          if (isActiveRef.current && coachTextRef.current !== 'no-pose') {
            coachTextRef.current = 'no-pose';
            setCoachCue({ tone: 'warning', text: 'Camera chưa nhận diện đầy đủ cơ thể. Hãy vào giữa khung hình.', code: 'no-pose' });
          }
        }
        drawSkeleton(canvas, landmarks, { tone, mirrored: facingModeRef.current === 'user' });
      } catch (error) {
        console.error('Lỗi phân tích tư thế:', error);
        setCameraError('Không thể phân tích hình ảnh camera. Hãy thử tắt/bật camera hoặc tải lại trang.');
        setCameraErrorCode(CAMERA_ERROR_CODES.UNKNOWN);
        setCameraState('error');
        releaseAll();
        return;
      }

      animationFrameRef.current = window.requestAnimationFrame(process);
    };
    animationFrameRef.current = window.requestAnimationFrame(process);
  }, [releaseAll]);

  const startCamera = useCallback(async (options = {}) => {
    setCameraError('');
    setCameraErrorCode('');
    setPoseStatus('idle');
    setCoachCue(null);
    coachTextRef.current = '';

    if (!isSecureCameraContext()) {
      setCameraError(describeCameraError({ name: 'SecurityError' }).message);
      setCameraErrorCode(CAMERA_ERROR_CODES.INSECURE_CONTEXT);
      setCameraState('error');
      return;
    }
    if (!isCameraApiSupported()) {
      setCameraError(describeCameraError({ name: 'TypeError' }).message);
      setCameraErrorCode(CAMERA_ERROR_CODES.UNSUPPORTED);
      setCameraState('error');
      return;
    }

    const generation = ++generationRef.current;
    setCameraState('loading');

    try {
      const { deviceId = activeDeviceIdRef.current, facingMode: desiredFacing = facingModeRef.current } = options;
      const streamResult = await cameraStreamManager.open({ deviceId: deviceId || undefined, facingMode: desiredFacing }, 'workout');
      if (streamResult.stale || generation !== generationRef.current) return;
      const stream = streamResult.stream;

      const video = videoRef.current;
      if (!video) throw new Error('Không thể xác định khung hình camera.');
      video.muted = true;
      video.playsInline = true;
      const actualFacing = stream.getVideoTracks()[0]?.getSettings?.()?.facingMode || desiredFacing || 'user';
      facingModeRef.current = actualFacing;
      setFacingMode(actualFacing);
      await attachStreamToVideo(video, stream);
      if (generation !== generationRef.current) return;

      setModelLoading(true);
      try {
        await poseEngine.load();
      } finally {
        setModelLoading(false);
      }
      if (generation !== generationRef.current) return;

      const freshDevices = await listVideoDevices();
      if (generation !== generationRef.current) return;
      setDevices(freshDevices);
      const settings = stream.getVideoTracks()[0]?.getSettings?.() || {};
      if (settings.deviceId && settings.deviceId !== activeDeviceIdRef.current) {
        activeDeviceIdRef.current = settings.deviceId;
        setActiveDeviceId(settings.deviceId);
      }

      setCameraState('ready');
      setPoseStatus('detecting');
      sessionRef.current = isActiveRef.current ? createExerciseSession(kindRef.current) : null;
      runDetectionLoop(generation);
    } catch (error) {
      if (generation !== generationRef.current) return;
      console.error('Không thể khởi động camera:', error);
      releaseAll({ keepPoseEngine: true });
      setCameraErrorCode(classifyCameraError(error));
      setCameraError(describeCameraError(error).message);
      setCameraState('error');
    }
  }, [releaseAll, runDetectionLoop]);

  const stopCamera = useCallback(() => {
    releaseAll({ keepPoseEngine: true });
    setCameraState('idle');
    setPoseStatus('idle');
    setCoachCue(null);
    coachTextRef.current = '';
    setFrameCheck({ ok: false, visibleCount: 0, requiredCount: 0, missing: [], message: 'Chưa bật camera.' });
  }, [releaseAll]);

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

  const isReady = cameraState === 'ready';
  const isLoading = cameraState === 'loading';
  const canStart = isReady && frameCheck.ok && !isLoading;

  // A single <video>+<canvas> pair is rendered regardless of mode so the MediaStream
  // is attached to the same element (no duplicate camera streams).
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
          kindId={kindId}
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
    <div className={`workout-camera ${isReady ? 'is-ready' : ''}`}>
      <div className="workout-camera-feed">
        <video ref={videoRef} autoPlay muted playsInline aria-label="Hình ảnh camera khi tập" />
        <canvas ref={canvasRef} aria-hidden="true" />
        {!isReady && (
          <div className="workout-camera-placeholder">
            <span className="workout-camera-icon">{isLoading ? <LoaderCircle size={24} className="workout-camera-spinner" /> : <Camera size={24} />}</span>
            <strong>{isLoading ? 'Đang khởi tạo camera…' : cameraState === 'error' ? 'Không thể kết nối camera' : 'Sẵn sàng theo dõi chuyển động'}</strong>
            <span>
              {isLoading
                ? 'Đang xin quyền camera và tải bộ nhận diện tư thế…'
                : 'Khung xương chỉ được xử lý trực tiếp trên thiết bị của bạn.'}
            </span>
            <button type="button" className="workout-camera-start" onClick={() => startCamera()} disabled={isLoading}>
              {isLoading ? <LoaderCircle size={16} className="workout-camera-spinner" /> : cameraState === 'error' ? <RefreshCw size={16} /> : <Camera size={16} />}
              {isLoading ? 'Đang kết nối…' : cameraState === 'error' ? 'Thử kết nối lại' : 'Bật camera & bắt đầu'}
            </button>
            {cameraError && <p className="workout-camera-error" role="alert"><TriangleAlert size={14} /> {cameraError}</p>}
            {modelLoading && <p className="workout-camera-note"><LoaderCircle size={13} className="workout-camera-spinner" /> Đang tải bộ nhận diện tư thế…</p>}
          </div>
        )}
        {isReady && (
          <>
            <span className="workout-camera-live"><span /> CAMERA ĐANG BẬT</span>
            {poseStatus === 'none' && <span className="workout-camera-pose-state tone-warning">Đưa cơ thể vào khung hình</span>}
            {poseStatus === 'detecting' && coachCue && (
              <span className={`workout-camera-pose-state tone-${coachCue.tone}`}>{coachCue.text}</span>
            )}
            <button type="button" className="workout-camera-stop" onClick={stopCamera} aria-label="Tắt camera">
              <CameraOff size={16} />
            </button>
            {devices.length > 1 && (
              <select
                className="workout-camera-select"
                value={activeDeviceId}
                onChange={(event) => handleSwitchCamera(event.target.value)}
                aria-label="Chọn camera"
              >
                {devices.map((device, index) => (
                  <option key={device.deviceId || index} value={device.deviceId}>{device.label || `Camera ${index + 1}`}</option>
                ))}
              </select>
            )}
            <button type="button" className="workout-camera-flip" onClick={handleToggleFacing} aria-label="Đổi camera trước/sau" title="Đổi camera trước/sau">
              <RotateCcw size={14} />
            </button>
          </>
        )}
      </div>
      <div className="workout-camera-privacy">
        <ShieldCheck size={14} />
        <span>Video không được lưu hoặc tải lên. Quyền camera chỉ dùng để nhận diện tư thế.</span>
        {isReady && <button type="button" onClick={stopCamera}><CameraOff size={12} /> Tắt camera</button>}
      </div>
    </div>
  );
}

export default WorkoutCamera;
export { EXERCISE_KINDS };
