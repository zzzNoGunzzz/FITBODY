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

function scoreDevice(device) {
  const label = (device.label || '').toLowerCase();
  if (/virtual|obs|manycam|snap camera|droidcam|epoccam/.test(label)) return 1;
  return 0;
}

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
  const videoConstraints = {
    width: { ideal: 960 },
    height: { ideal: 540 },
    frameRate: { ideal: 30, max: 60 },
  };
  if (deviceId) videoConstraints.deviceId = { exact: deviceId };
  else if (facingMode) videoConstraints.facingMode = { ideal: facingMode };
  return { audio: false, video: videoConstraints };
}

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
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia(constraints);
    } catch (error) {
      // Fallback: if exact device/resolution constraints fail, retry with minimal constraints.
      if (error?.name === 'OverconstrainedError' && !deviceId) {
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: true });
      } else {
        throw error;
      }
    }
    if (token !== this.requestToken) {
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
 * Attach a MediaStream to a <video> element and wait until frames are actually flowing.
 */
export async function attachStreamToVideo(video, stream, timeoutMs = 12000) {
  if (!video) throw new Error('Không thể xác định khung hình video.');
  video.muted = true;
  video.playsInline = true;
  video.autoplay = true;
  if (video.srcObject !== stream) {
    video.srcObject = stream;
  }
  if (video.readyState < 2) {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        cleanup();
        // If metadata arrived and dimensions exist, resolve rather than failing prematurely.
        if (video.readyState >= 1 && video.videoWidth > 0) resolve();
        else reject(new Error('Hết thời gian chờ camera khởi động.'));
      }, timeoutMs);
      const onReady = () => {
        if (video.videoWidth > 0 && video.readyState >= 2) {
          cleanup();
          resolve();
        }
      };
      const onLoadedMeta = () => {
        if (video.videoWidth > 0 && video.readyState >= 2) {
          cleanup();
          resolve();
        }
      };
      const onError = (event) => {
        cleanup();
        reject(event?.error || new Error('Không thể phát luồng video từ camera.'));
      };
      const cleanup = () => {
        clearTimeout(timer);
        video.removeEventListener('loadeddata', onReady);
        video.removeEventListener('canplay', onReady);
        video.removeEventListener('loadedmetadata', onLoadedMeta);
        video.removeEventListener('error', onError);
      };
      video.addEventListener('loadeddata', onReady);
      video.addEventListener('canplay', onReady);
      video.addEventListener('loadedmetadata', onLoadedMeta);
      video.addEventListener('error', onError, { once: true });
    });
  }
  if (video.paused) {
    await video.play();
  }
}

export function detachStreamFromVideo(video) {
  if (!video) return;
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
