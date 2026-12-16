import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, LoaderCircle, RotateCcw, ShieldCheck } from 'lucide-react';
import { advancePoseRepState, getPoseLandmarkVisibility, getPoseMotionValue } from './workoutPose.js';

const VISION_WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm';
const POSE_MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
const POSE_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8],
  [9, 10], [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21],
  [17, 19], [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20],
  [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [27, 29], [29, 31],
  [27, 31], [24, 26], [26, 28], [28, 30], [30, 32], [28, 32],
];
const REQUIRED_LANDMARKS = [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28];

function WorkoutCamera({ guide, isActive, isHold, onRep }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const detectorRef = useRef(null);
  const streamRef = useRef(null);
  const animationFrameRef = useRef(0);
  const cameraGenerationRef = useRef(0);
  const lastDetectionAtRef = useRef(0);
  const repStateRef = useRef(null);
  const holdStateRef = useRef({ startedAt: 0, lastCountAt: 0 });
  const onRepRef = useRef(onRep);
  const isActiveRef = useRef(isActive);
  const guideRef = useRef(guide);
  const isHoldRef = useRef(isHold);
  const [cameraState, setCameraState] = useState('idle');
  const [cameraError, setCameraError] = useState('');
  const [poseStage, setPoseStage] = useState('Bật camera để bắt đầu');
  const poseStageRef = useRef(poseStage);

  onRepRef.current = onRep;
  isActiveRef.current = isActive;
  guideRef.current = guide;
  isHoldRef.current = isHold;

  const updatePoseStage = useCallback((stage) => {
    if (poseStageRef.current !== stage) {
      poseStageRef.current = stage;
      setPoseStage(stage);
    }
  }, []);

  const stopCamera = useCallback(() => {
    cameraGenerationRef.current += 1;
    window.cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = 0;
    detectorRef.current?.close();
    detectorRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    const canvas = canvasRef.current;
    if (canvas) canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
    repStateRef.current = null;
    holdStateRef.current = { startedAt: 0, lastCountAt: 0 };
  }, []);

  useEffect(() => () => stopCamera(), [stopCamera]);

  useEffect(() => {
    repStateRef.current = null;
    holdStateRef.current = { startedAt: 0, lastCountAt: 0 };
    updatePoseStage(cameraState === 'ready' ? 'Vào vị trí bắt đầu' : 'Bật camera để bắt đầu');
  }, [cameraState, guide, updatePoseStage]);

  const startCamera = useCallback(async () => {
    setCameraError('');
    stopCamera();
    const generation = ++cameraGenerationRef.current;
    setCameraState('loading');

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Trình duyệt này không hỗ trợ camera. Hãy mở FITBODY bằng HTTPS hoặc localhost.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      if (generation !== cameraGenerationRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) throw new Error('Không thể khởi tạo khung hình camera.');
      video.srcObject = stream;
      await video.play();
      if (generation !== cameraGenerationRef.current) return;

      const { FilesetResolver, PoseLandmarker } = await import('@mediapipe/tasks-vision');
      const vision = await FilesetResolver.forVisionTasks(VISION_WASM_URL);
      if (generation !== cameraGenerationRef.current) return;
      let detector;
      try {
        detector = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: POSE_MODEL_URL, delegate: 'GPU' },
          runningMode: 'VIDEO',
          numPoses: 1,
        });
      } catch (gpuError) {
        console.warn('GPU pose tracking is unavailable; switching to CPU.', gpuError);
        detector = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: POSE_MODEL_URL, delegate: 'CPU' },
          runningMode: 'VIDEO',
          numPoses: 1,
        });
      }
      if (generation !== cameraGenerationRef.current) {
        detector.close();
        return;
      }
      detectorRef.current = detector;
      setCameraState('ready');
      updatePoseStage('Vào vị trí bắt đầu');

      const processFrame = () => {
        if (!videoRef.current || !canvasRef.current || !detectorRef.current) return;
        const currentVideo = videoRef.current;
        const canvas = canvasRef.current;
        if (currentVideo.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
          animationFrameRef.current = window.requestAnimationFrame(processFrame);
          return;
        }

        try {
          const now = performance.now();
          if (now - lastDetectionAtRef.current < 33) {
            animationFrameRef.current = window.requestAnimationFrame(processFrame);
            return;
          }
          lastDetectionAtRef.current = now;
          const results = detectorRef.current.detectForVideo(currentVideo, now);
          const landmarks = results.landmarks?.[0];
          const context = canvas.getContext('2d');
          if (canvas.width !== currentVideo.videoWidth || canvas.height !== currentVideo.videoHeight) {
            canvas.width = currentVideo.videoWidth;
            canvas.height = currentVideo.videoHeight;
          }
          context.clearRect(0, 0, canvas.width, canvas.height);

          if (landmarks) {
            const visible = landmarks.filter((point) => (point.visibility ?? 0) >= 0.55);
            context.lineCap = 'round';
            context.lineJoin = 'round';
            context.lineWidth = Math.max(3, canvas.width / 180);
            context.strokeStyle = '#a78bfa';
            context.shadowColor = '#a78bfa';
            context.shadowBlur = 12;
            POSE_CONNECTIONS.forEach(([start, end]) => {
              const first = landmarks[start];
              const last = landmarks[end];
              if ((first.visibility ?? 0) < 0.55 || (last.visibility ?? 0) < 0.55) return;
              context.beginPath();
              context.moveTo(first.x * canvas.width, first.y * canvas.height);
              context.lineTo(last.x * canvas.width, last.y * canvas.height);
              context.stroke();
            });
            context.shadowBlur = 0;
            visible.forEach((point) => {
              context.beginPath();
              context.arc(point.x * canvas.width, point.y * canvas.height, Math.max(4, canvas.width / 150), 0, Math.PI * 2);
              context.fillStyle = '#f6f0ff';
              context.fill();
              context.lineWidth = Math.max(1.5, canvas.width / 500);
              context.strokeStyle = '#9b7cf5';
              context.stroke();
            });

            if (isActiveRef.current) {
              if (isHoldRef.current) {
                const guide = guideRef.current;
                const requiresFullBody = ['plank', 'pike', 'wall-sit'].includes(guide.holdPose);
                const hasPose = requiresFullBody
                  ? getPoseLandmarkVisibility(landmarks, REQUIRED_LANDMARKS) >= 0.5
                  : true;
                const value = getPoseMotionValue(landmarks, guide.feature);
                let poseReady = hasPose && value != null;
                if (poseReady && guide.holdPose === 'plank') poseReady = value != null && value >= 0.68;
                if (poseReady && guide.holdPose === 'pike') {
                  const shoulderY = (landmarks[11].y + landmarks[12].y) / 2;
                  const hipY = (landmarks[23].y + landmarks[24].y) / 2;
                  const kneeY = (landmarks[25].y + landmarks[26].y) / 2;
                  poseReady = hipY < Math.min(shoulderY, kneeY) - 0.03;
                }
                if (poseReady && guide.holdPose === 'wall-sit') poseReady = value != null && value >= 0.2;
                if (poseReady && guide.holdPose === 'arms-raised') poseReady = value != null && value >= 0.68;
                if (poseReady && guide.holdPose === 'press') poseReady = value != null && value >= 0.35;
                if (poseReady && ['elbow', 'elbow-flexed', 'knee', 'shoulderRaise', 'wristFlexion', 'hipRaise'].includes(guide.holdPose)) {
                  poseReady = value != null && value >= 0.2;
                }
                if (!poseReady) {
                  holdStateRef.current = { startedAt: 0, lastCountAt: 0 };
                  updatePoseStage(hasPose ? 'Điều chỉnh tư thế theo hướng dẫn' : 'Đưa toàn thân vào khung hình');
                } else {
                  const hold = holdStateRef.current;
                  if (!hold.startedAt) {
                    holdStateRef.current = { startedAt: now, lastCountAt: now };
                    updatePoseStage('Đã nhận diện — giữ tư thế');
                  } else if (now - hold.lastCountAt >= 1000) {
                    holdStateRef.current = { ...hold, lastCountAt: now };
                    onRepRef.current();
                    updatePoseStage('Đang giữ tư thế');
                  }
                }
              } else {
                const value = getPoseMotionValue(landmarks, guideRef.current.feature);
                const result = advancePoseRepState(repStateRef.current, value, now);
                repStateRef.current = result.state;
                updatePoseStage(result.stage);
                if (result.rep) onRepRef.current();
              }
            } else {
              repStateRef.current = null;
              holdStateRef.current = { startedAt: 0, lastCountAt: 0 };
            }
          } else {
            repStateRef.current = null;
            holdStateRef.current = { startedAt: 0, lastCountAt: 0 };
            if (isActiveRef.current) updatePoseStage('Đưa cơ thể vào khung hình');
          }
        } catch (error) {
          console.error('Không thể phân tích tư thế từ camera.', error);
          setCameraError('Không thể phân tích hình ảnh camera. Hãy thử tắt/bật camera hoặc tải lại trang.');
          setCameraState('error');
          stopCamera();
          return;
        }
        animationFrameRef.current = window.requestAnimationFrame(processFrame);
      };

      animationFrameRef.current = window.requestAnimationFrame(processFrame);
    } catch (error) {
      if (generation !== cameraGenerationRef.current) return;
      console.error('Không thể khởi động theo dõi camera.', error);
      stopCamera();
      setCameraState('error');
      setCameraError(error instanceof Error ? error.message : 'Không thể bật camera. Hãy kiểm tra quyền truy cập camera rồi thử lại.');
    }
  }, [stopCamera, updatePoseStage]);

  const isLoading = cameraState === 'loading';
  const isReady = cameraState === 'ready';

  return (
    <div className={`workout-camera ${isReady ? 'is-ready' : ''}`}>
      <div className="workout-camera-feed">
        <video ref={videoRef} autoPlay muted playsInline aria-label="Hình ảnh camera khi tập" />
        <canvas ref={canvasRef} aria-hidden="true" />
        {!isReady && (
          <div className="workout-camera-placeholder">
            <span className="workout-camera-icon"><Camera size={24} /></span>
            <strong>{isLoading ? 'Đang chuẩn bị camera' : 'Sẵn sàng theo dõi chuyển động'}</strong>
            <span>{isLoading ? 'Đang tải bộ nhận diện tư thế lần đầu…' : 'Khung xương chỉ được xử lý trực tiếp trên thiết bị của bạn.'}</span>
            <button type="button" className="workout-camera-start" onClick={startCamera} disabled={isLoading}>
              {isLoading ? <LoaderCircle size={16} className="workout-camera-spinner" /> : <Camera size={16} />}
              {isLoading ? 'Đang kết nối…' : cameraState === 'error' ? 'Thử lại camera' : 'Bật camera & bắt đầu'}
            </button>
            {cameraError && <p className="workout-camera-error" role="alert">{cameraError}</p>}
          </div>
        )}
        {isReady && (
          <>
            <span className="workout-camera-live"><span /> CAMERA ĐANG BẬT</span>
            <span className="workout-camera-pose-state">{poseStage}</span>
            <button type="button" className="workout-camera-stop" onClick={() => { stopCamera(); setCameraState('idle'); }} aria-label="Tắt camera">
              <CameraOff size={16} />
            </button>
          </>
        )}
      </div>
      <div className="workout-camera-privacy">
        <ShieldCheck size={14} />
        <span>Video không được lưu hoặc tải lên. Quyền camera chỉ dùng để nhận diện tư thế.</span>
        {isReady && <button type="button" onClick={() => { stopCamera(); setCameraState('idle'); }}><RotateCcw size={12} /> Tắt camera</button>}
      </div>
    </div>
  );
}

export default WorkoutCamera;
