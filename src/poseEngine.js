// On-device pose detection engine built on MediaPipe Pose Landmarker.
// - Serves the WASM runtime from the app origin (public/mediapipe-wasm).
// - Downloads the lightweight model once per session with a retry.
// - Falls back to the CPU delegate when WebGL/GPU is unavailable.
// - Guarantees no more than one landmarker instance is alive at a time.
// - Guarantees strictly monotonically increasing timestamps for VIDEO mode.

import { getPoseLandmarkerUrl, POSE_MODEL_OPTIONS } from './poseEngineConfig.js';

export const POSE_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8],
  [9, 10], [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21],
  [17, 19], [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20],
  [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [27, 29], [29, 31],
  [27, 31], [24, 26], [26, 28], [28, 30], [30, 32], [28, 32],
];

export const POSE_METRIC_FPS_WINDOW = 10;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class PoseEngine {
  constructor() {
    this.landmarker = null;
    this.readyPromise = null;
    this.generation = 0;
    this.delegate = null;
    this.status = 'idle'; // 'idle' | 'loading' | 'ready' | 'error'
    this.lastError = null;
    this.lastTimestampMs = -1;
    this.lastInferenceMs = 0;
    this.lastVideoTime = -1;
    this.lastResult = null;
  }

  get isReady() {
    return Boolean(this.landmarker);
  }

  async #loadVision() {
    const { FilesetResolver } = await import('@mediapipe/tasks-vision');
    const wasmBase = getPoseLandmarkerUrl();
    return FilesetResolver.forVisionTasks(wasmBase);
  }

  async #createLandmarker(delegate) {
    const { PoseLandmarker } = await import('@mediapipe/tasks-vision');
    const vision = await this.#loadVision();
    return PoseLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: POSE_MODEL_OPTIONS.modelUrl,
        delegate,
      },
      runningMode: 'VIDEO',
      numPoses: 1,
      minPoseDetectionConfidence: 0.45,
      minPosePresenceConfidence: 0.45,
      minTrackingConfidence: 0.45,
    });
  }

  async load() {
    if (this.landmarker) {
      this.status = 'ready';
      return this.landmarker;
    }
    if (this.readyPromise) return this.readyPromise;

    const generation = this.generation;
    this.status = 'loading';
    this.lastError = null;
    this.readyPromise = (async () => {
      let lastError;
      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          try {
            const landmarker = await this.#createLandmarker('GPU');
            if (generation !== this.generation) {
              landmarker.close();
              return null;
            }
            this.landmarker = landmarker;
            this.delegate = 'GPU';
            this.status = 'ready';
            this.lastTimestampMs = -1;
            this.lastVideoTime = -1;
            return landmarker;
          } catch (gpuError) {
            console.warn('[poseEngine] GPU delegate unavailable, falling back to CPU.', gpuError);
            const landmarker = await this.#createLandmarker('CPU');
            if (generation !== this.generation) {
              landmarker.close();
              return null;
            }
            this.landmarker = landmarker;
            this.delegate = 'CPU';
            this.status = 'ready';
            this.lastTimestampMs = -1;
            this.lastVideoTime = -1;
            return landmarker;
          }
        } catch (error) {
          lastError = error;
          if (attempt === 0) await sleep(500);
        }
      }
      this.status = 'error';
      this.lastError = lastError?.message || 'Không thể tải mô hình nhận diện tư thế.';
      throw lastError || new Error(this.lastError);
    })();

    try {
      return await this.readyPromise;
    } finally {
      this.readyPromise = null;
    }
  }

  /**
   * Reset per-stream timestamp tracking when a new video stream starts.
   * Note: MediaPipe requires strictly increasing timestamps for a single
   * landmarker instance, so we keep `lastTimestampMs` monotonic and only
   * clear cached frame metadata.
   */
  resetFrameCache() {
    this.lastVideoTime = -1;
    this.lastResult = null;
  }

  /**
   * Run detection on a video frame.
   * Ensures video readiness and strictly increasing timestamps for VIDEO mode.
   * Returns { landmarks, worldLandmarks, timestamp, inferenceMs, delegate, skipped }
   * or null when the engine is not ready or the video has no frame yet.
   */
  detect(video, timestampMs) {
    if (!this.landmarker || !video) return null;
    if (video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
      return null;
    }

    const rawTs = Number.isFinite(timestampMs) ? timestampMs : performance.now();
    // MediaPipe PoseLandmarker in VIDEO mode requires strictly monotonically increasing timestamps.
    const safeTs = rawTs <= this.lastTimestampMs ? this.lastTimestampMs + 1 : Math.floor(rawTs);
    if (safeTs <= this.lastTimestampMs) {
      // Handle fractional rawTs rounding down below/equal to lastTimestampMs.
      this.lastTimestampMs += 1;
    } else {
      this.lastTimestampMs = safeTs;
    }

    // Avoid wasting inference on duplicate decoded video frames when paused/stalled.
    const currentVideoTime = Number.isFinite(video.currentTime) ? video.currentTime : -1;
    if (currentVideoTime >= 0 && currentVideoTime === this.lastVideoTime && this.lastResult) {
      return { ...this.lastResult, timestamp: this.lastTimestampMs, skipped: true };
    }
    this.lastVideoTime = currentVideoTime;

    const startedAt = performance.now();
    const result = this.landmarker.detectForVideo(video, this.lastTimestampMs);
    this.lastInferenceMs = performance.now() - startedAt;

    const landmarks = result?.landmarks?.[0] || null;
    const worldLandmarks = result?.worldLandmarks?.[0] || null;
    const payload = {
      landmarks,
      worldLandmarks,
      timestamp: this.lastTimestampMs,
      inferenceMs: this.lastInferenceMs,
      delegate: this.delegate,
      skipped: false,
    };
    this.lastResult = payload;
    return payload;
  }

  close() {
    this.generation += 1;
    if (this.landmarker) {
      try {
        this.landmarker.close();
      } catch {
        /* ignore */
      }
      this.landmarker = null;
    }
    this.delegate = null;
    this.status = 'idle';
    this.readyPromise = null;
    this.lastTimestampMs = -1;
    this.lastVideoTime = -1;
    this.lastResult = null;
    this.lastInferenceMs = 0;
  }
}

export const poseEngine = new PoseEngine();

/**
 * Measure the number of landmarks considered visible enough for analysis.
 */
export function countVisibleLandmarks(landmarks, threshold = 0.5, indexes = null) {
  if (!Array.isArray(landmarks)) return 0;
  const list = indexes || landmarks.map((_, index) => index);
  return list.filter((index) => (landmarks[index]?.visibility ?? 0) >= threshold).length;
}
