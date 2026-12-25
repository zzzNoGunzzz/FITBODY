// MediaPipe pose runtime + model locations.
// WASM is served from the same origin so it never depends on a third-party CDN.
export function getPoseLandmarkerUrl() {
  const base = import.meta?.env?.BASE_URL || '/';
  const normalized = base.endsWith('/') ? base : `${base}/`;
  return `${normalized}mediapipe-wasm`;
}

export const POSE_MODEL_OPTIONS = {
  modelUrl: 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
};
