// Centralised camera lifecycle management.
// Goals:
//  - Classify getUserMedia errors into actionable, user-facing guidance.
//  - Enumerate and switch between cameras (front/rear/external).
//  - Guarantee only ONE live MediaStream at a time across the whole app.
//  - Release tracks deterministically when the workout UI unmounts.

export const CAMERA_ERROR_CODES = {
  UNSUPPORTED: 'unsupported',
  INSECURE_CONTEXT: 'insecure-context',
  PERMISSION_DENIED: 'permission-denied',
  NOT_FOUND: 'not-found',
  IN_USE: 'in-use',
  OVERCONSTRAINED: 'overconstrained',
  ABORTED: 'aborted',
  SECURITY: 'security',
  UNKNOWN: 'unknown',
};

export const CAMERA_ERROR_MESSAGES = {
  [CAMERA_ERROR_CODES.UNSUPPORTED]: 'Trình duyệt này không hỗ trợ truy cập camera.',
  [CAMERA_ERROR_CODES.INSECURE_CONTEXT]: 'Camera chỉ hoạt động trên HTTPS hoặc localhost. Hãy mở FITBODY bằng kết nối bảo mật.',
  [CAMERA_ERROR_CODES.PERMISSION_DENIED]: 'Bạn đã từ chối quyền truy cập camera. Hãy bật lại quyền camera cho trang này trong cài đặt trình duyệt rồi thử lại.',
  [CAMERA_ERROR_CODES.NOT_FOUND]: 'Không tìm thấy camera nào trên thiết bị. Hãy kiểm tra kết nối hoặc cắm webcam rồi thử lại.',
  [CAMERA_ERROR_CODES.IN_USE]: 'Camera đang được ứng dụng khác sử dụng. Hãy đóng ứng dụng đó (Zoom, Teams, ứng dụng gọi video…) rồi thử lại.',
  [CAMERA_ERROR_CODES.OVERCONSTRAINED]: 'Camera không hỗ trợ cấu hình độ phân giải yêu cầu. Hãy thử lại hoặc chọn camera khác.',
  [CAMERA_ERROR_CODES.ABORTED]: 'Quá trình mở camera bị gián đoạn. Hãy thử kết nối lại.',
  [CAMERA_ERROR_CODES.SECURITY]: 'Trình duyệt đã chặn quyền camera do yêu cầu bảo mật. Hãy mở FITBODY bằng HTTPS và thử lại.',
  [CAMERA_ERROR_CODES.UNKNOWN]: 'Không thể bật camera. Hãy kiểm tra quyền truy cập camera rồi thử lại.',
};

export function isSecureCameraContext() {
  if (typeof window === 'undefined') return false;
  if (window.isSecureContext) return true;
  const { hostname, protocol } = window.location || {};
  return protocol === 'https:' || hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

export function isCameraApiSupported() {
  return typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia);
}

/**
 * Map a DOMException / Error thrown by getUserMedia into our error catalogue.
 * We deliberately inspect name + message (some browsers report SecurityError
 * instead of NotAllowedError when the origin is not permitted to use the camera).
 */
export function classifyCameraError(error) {
  const name = error?.name || '';
  const message = String(error?.message || '');
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || /permission|denied/i.test(message)) {
    return CAMERA_ERROR_CODES.PERMISSION_DENIED;
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') return CAMERA_ERROR_CODES.NOT_FOUND;
  if (name === 'NotReadableError' || name === 'TrackStartError' || /could not start video source|in use/i.test(message)) {
    return CAMERA_ERROR_CODES.IN_USE;
  }
  if (name === 'OverconstrainedError' || name === 'ConstraintNotSatisfiedError') return CAMERA_ERROR_CODES.OVERCONSTRAINED;
  if (name === 'AbortError') return CAMERA_ERROR_CODES.ABORTED;
  if (name === 'SecurityError' || /secure context|security/i.test(message)) return CAMERA_ERROR_CODES.SECURITY;
  if (name === 'TypeError' || /not supported|undefined/i.test(message)) return CAMERA_ERROR_CODES.UNSUPPORTED;
  return CAMERA_ERROR_CODES.UNKNOWN;
}

export function describeCameraError(error) {
  const code = classifyCameraError(error);
  return { code, message: CAMERA_ERROR_MESSAGES[code] || CAMERA_ERROR_MESSAGES[CAMERA_ERROR_CODES.UNKNOWN] };
}

function stopStreamTracks(stream) {
  if (!stream) return;
  stream.getTracks().forEach((track) => {
    try {
      track.stop();
    } catch {
      /* ignore */
    }
  });
}

// Virtual camera / OBS devices are listed first by some Windows setups; we
// prefer real hardware when choosing a default deviceIndex.
function scoreDevice(device) {
  const label = (device.label || '').toLowerCase();
  if (/virtual|obs|manycam|snap camera|droidcam|epoccam/.test(label)) return 1;
  return 0;
}

/**
 * Enumerate video input devices. Labels are only populated after camera
 * permission has been granted at least once, which is expected by the spec.
 */
export async function listVideoDevices() {
  if (!navigator.mediaDevices?.enumerateDevices) return [];
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices
      .filter((device) => device.kind === 'videoinput')
      .map((device, index) => ({
        deviceId: device.deviceId,
        label: device.label || `Camera ${index + 1}`,
        index,
        isVirtual: scoreDevice(device) === 1,
      }));
  } catch {
    return [];
  }
}

function buildConstraints({ deviceId, facingMode }) {
  const videoConstraints = { width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30, max: 60 } };
  if (deviceId) videoConstraints.deviceId = { exact: deviceId };
  else if (facingMode) videoConstraints.facingMode = { ideal: facingMode };
  return { audio: false, video: videoConstraints };
}

/**
 * Single owner of the active MediaStream. Prevents two screens/components from
 * holding the camera at the same time (which throws NotReadableError).
 */
class CameraStreamManager {
  constructor() {
    this.stream = null;
    this.owner = null;
    this.requestToken = 0;
  }

  async open(options = {}, owner = 'workout') {
    const { deviceId, facingMode } = options;
    const token = ++this.requestToken;
    this.#release();
    this.owner = owner;
    const constraints = buildConstraints({ deviceId, facingMode });
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    if (token !== this.requestToken) {
      // A newer open() or a release() happened while we were waiting.
      stopStreamTracks(stream);
      return { stale: true, stream: null };
    }
    this.stream = stream;
    return { stale: false, stream };
  }

  release() {
    this.requestToken += 1;
    this.#release();
  }

  #release() {
    if (this.stream) {
      stopStreamTracks(this.stream);
      this.stream = null;
    }
    this.owner = null;
  }

  get isOpen() {
    return Boolean(this.stream && this.stream.getVideoTracks().some((track) => track.readyState === 'live'));
  }
}

export const cameraStreamManager = new CameraStreamManager();

/**
 * Attach a MediaStream to a <video> element and wait until frames are flowing.
 * Falls back through "already playing" / autoplay race conditions.
 */
export async function attachStreamToVideo(video, stream, timeoutMs = 12000) {
  if (!video) throw new Error('Không thể xác định khung hình video.');
  video.srcObject = stream;
  if (video.readyState < 1) {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        cleanup();
        reject(new Error('Hết thời gian chờ camera khởi động.'));
      }, timeoutMs);
      const onLoaded = () => {
        cleanup();
        resolve();
      };
      const cleanup = () => {
        clearTimeout(timer);
        video.removeEventListener('loadedmetadata', onLoaded);
      };
      video.addEventListener('loadedmetadata', onLoaded, { once: true });
    });
  }
  if (video.paused) {
    try {
      await video.play();
    } catch (error) {
      throw error;
    }
  }
}

export function detachStreamFromVideo(video) {
  if (!video) return;
  if (video._fitbodyReleaseTimer) {
    clearTimeout(video._fitbodyReleaseTimer);
    video._fitbodyReleaseTimer = null;
  }
  try {
    video.pause();
  } catch {
    /* ignore */
  }
  if (video.srcObject) {
    const stream = video.srcObject;
    video.srcObject = null;
    stopStreamTracks(stream);
  }
}
