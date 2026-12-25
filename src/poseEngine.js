// On-device pose detection engine built on MediaPipe Pose Landmarker.
// - Serves the WASM runtime from the app origin (public/mediapipe-wasm).
// - Downloads the lightweight model once per session with a retry.
// - Falls back to the CPU delegate when WebGL/GPU is unavailable.
// - Guarantees no more than one landmarker instance is alive at a time.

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
  }

  get isReady() {
    return Boolean(this.landmarker);
  }

  async #loadVision() {
    const { FilesetResolver } = await import('@mediapipe/tasks-vision');
    // Served from the same origin; see scripts/copy-mediapipe-wasm.mjs.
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
      minPoseDetectionConfidence: 0.5,
      minPosePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });
  }

  async load() {
    if (this.landmarker) return this.landmarker;
    if (this.readyPromise) return this.readyPromise;

    const generation = this.generation;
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
            return landmarker;
          }
        } catch (error) {
          lastError = error;
          if (attempt === 0) await sleep(500);
        }
      }
      throw lastError || new Error('Không thể tải mô hình nhận diện tư thế.');
    })();

    try {
      return await this.readyPromise;
    } finally {
      this.readyPromise = null;
    }
  }

  /**
   * Run detection on a video frame.
   * Returns { landmarks, worldLandmarks, timestamp } or null when no pose.
   */
  detect(video, timestampMs) {
    if (!this.landmarker || !video) return null;
    const result = this.landmarker.detectForVideo(video, timestampMs);
    const landmarks = result?.landmarks?.[0] || null;
    const worldLandmarks = result?.worldLandmarks?.[0] || null;
    return landmarks ? { landmarks, worldLandmarks, timestamp: timestampMs } : { landmarks: null, worldLandmarks: null, timestamp: timestampMs };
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
    this.readyPromise = null;
  }
}

export const poseEngine = new PoseEngine();

/**
 * Measure the number of landmarks considered visible enough for analysis.
 */
export function countVisibleLandmarks(landmarks, threshold = 0.55, indexes = null) {
  if (!Array.isArray(landmarks)) return 0;
  const list = indexes || landmarks.map((_, index) => index);
  return list.filter((index) => (landmarks[index]?.visibility ?? 0) >= threshold).length;
}
