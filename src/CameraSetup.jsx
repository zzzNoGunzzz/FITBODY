import React from 'react';
import { ArrowLeft, ArrowRight, Camera, Check, Info, RefreshCw, RotateCcw, ShieldCheck, TriangleAlert, Video } from 'lucide-react';

const CAMERA_GUIDES = {
  'push-up': {
    title: 'Chống đẩy',
    view: 'GÓC NGANG · SIDE VIEW',
    distance: 'Cách bạn 2–3 mét, camera đặt thấp gần ngang sàn',
    height: 'Độ cao ~20–40 cm, ngang tầm vai khi hạ người',
    lookFor: ['Vai', 'Khuỷu tay', 'Hông', 'Cổ chân'],
    tips: [
      'Đặt điện thoại ngang bên hông cơ thể, hướng thẳng vào bạn.',
      'Đảm bảo toàn bộ cơ thể nằm trong khung hình từ đầu đến chân.',
      'Giữ đầu, thân và chân nằm trên một đường thẳng (xem khung gợi ý).',
    ],
    diagram: 'side-horizontal',
  },
  squat: {
    title: 'Squat',
    view: 'GÓC NGANG HOẶC CHẾCH 45°',
    distance: 'Cách bạn 2–3 mét để thấy hết chân',
    height: 'Độ cao ~80–100 cm, ngang hông/tầm ngực',
    lookFor: ['Hông', 'Đầu gối', 'Bàn chân'],
    tips: [
      'Ưu tiên camera đặt ngang bên hông hoặc chếch 45° phía trước.',
      'Đảm bảo nhìn thấy hông, đầu gối và bàn chân trong khung.',
      'Giữ toàn thân trong khung khi hạ xuống tư thế thấp nhất.',
    ],
    diagram: 'side-45',
  },
  plank: {
    title: 'Plank',
    view: 'GÓC NGANG · SIDE VIEW',
    distance: 'Cách bạn 2–3 mét, camera thấp gần ngang sàn',
    height: 'Độ cao ~20–40 cm, nhìn ngang thân người',
    lookFor: ['Vai', 'Khuỷu tay', 'Hông', 'Cổ chân'],
    tips: [
      'Đặt camera ngang bên hông để thấy toàn bộ đường nét cơ thể.',
      'Đảm bảo vai – hông – cổ chân nằm trong một khung hình.',
      'Nếu bị cắt chân hoặc đầu, hãy lùi camera ra xa hơn.',
    ],
    diagram: 'side-horizontal',
  },
  'bicep-curl': {
    title: 'Cuộn tạ / Curl tay',
    view: 'CHÍNH DIỆN HOẶC CHẾCH 45°',
    distance: 'Cách bạn 1.5–2 mét, vừa thấy từ vai đến cổ tay',
    height: 'Độ cao ~100–120 cm, ngang ngực',
    lookFor: ['Vai', 'Khuỷu tay', 'Cổ tay'],
    tips: [
      'Đặt camera chính diện hoặc chếch 45° phía trước.',
      'Đảm bảo nhìn thấy vai, khuỷu tay và cổ tay của tay bạn cuốn.',
      'Giữ tay cuốn ở phía trước người, không che khuất bởi thân.',
    ],
    diagram: 'front-45',
  },
};

function CameraDiagram({ variant }) {
  const common = {
    stroke: 'currentColor',
    strokeWidth: 2,
    fill: 'none',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };
  return (
    <svg viewBox="0 0 220 120" className="camera-setup-diagram-svg" aria-hidden="true">
      <defs>
        <linearGradient id="csg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="212" height="112" rx="12" fill="url(#csg)" stroke="rgba(167,139,250,.35)" />
      {variant === 'side-horizontal' && (
        <>
          <g {...common} color="#c4b5fd">
            <circle cx="55" cy="62" r="9" />
            <line x1="64" y1="62" x2="104" y2="66" />
            <line x1="104" y1="66" x2="150" y2="56" />
            <line x1="150" y1="56" x2="190" y2="62" />
            <line x1="104" y1="66" x2="112" y2="88" />
            <line x1="112" y1="88" x2="146" y2="86" />
          </g>
          <g color="#facc15" {...common}>
            <rect x="188" y="88" width="22" height="16" rx="3" />
            <circle cx="199" cy="96" r="4" />
            <line x1="188" y1="104" x2="182" y2="112" />
          </g>
          <text x="176" y="84" fontSize="8" fill="#fde68a">CAM</text>
          <line x1="186" y1="92" x2="120" y2="70" stroke="#facc15" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.7" />
        </>
      )}
      {variant === 'side-45' && (
        <>
          <g {...common} color="#c4b5fd">
            <circle cx="78" cy="30" r="8" />
            <line x1="78" y1="38" x2="84" y2="66" />
            <line x1="84" y1="66" x2="74" y2="92" />
            <line x1="74" y1="92" x2="80" y2="110" />
            <line x1="84" y1="66" x2="96" y2="90" />
            <line x1="96" y1="90" x2="94" y2="110" />
            <line x1="78" y1="44" x2="96" y2="62" />
            <line x1="96" y1="62" x2="100" y2="48" />
          </g>
          <g color="#facc15" {...common}>
            <rect x="166" y="60" width="22" height="16" rx="3" />
            <circle cx="177" cy="68" r="4" />
          </g>
          <text x="156" y="56" fontSize="8" fill="#fde68a">CAM 45°</text>
          <line x1="166" y1="68" x2="100" y2="70" stroke="#facc15" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.7" />
        </>
      )}
      {variant === 'front-45' && (
        <>
          <g {...common} color="#c4b5fd">
            <circle cx="92" cy="28" r="9" />
            <line x1="92" y1="37" x2="92" y2="70" />
            <line x1="92" y1="46" x2="72" y2="62" />
            <line x1="72" y1="62" x2="74" y2="78" />
            <line x1="92" y1="46" x2="112" y2="58" />
            <line x1="112" y1="58" x2="98" y2="46" />
            <line x1="92" y1="70" x2="80" y2="104" />
            <line x1="92" y1="70" x2="104" y2="104" />
          </g>
          <g color="#facc15" {...common}>
            <rect x="160" y="54" width="22" height="16" rx="3" />
            <circle cx="171" cy="62" r="4" />
          </g>
          <text x="150" y="50" fontSize="8" fill="#fde68a">CAM 45°</text>
          <line x1="160" y1="62" x2="112" y2="58" stroke="#facc15" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.7" />
        </>
      )}
    </svg>
  );
}

export function getCameraGuide(kindId) {
  return CAMERA_GUIDES[kindId] || CAMERA_GUIDES['push-up'];
}

/**
 * Camera Setup screen: per-exercise placement guidance, live preview slot
 * (the actual <video>/<canvas> elements are owned by WorkoutCamera and rendered
 * via `preview`), recognition readiness, and a gated "Start" button.
 */
function WorkoutCameraSetup({
  kindId,
  cameraState,
  cameraError,
  cameraErrorCode,
  devices,
  activeDeviceId,
  facingMode,
  poseStatus,
  visibleCount,
  requiredCount,
  frameCheck,
  canStart,
  loadingModel,
  onStartCamera,
  onRetryCamera,
  onSwitchCamera,
  onToggleFacing,
  onStartWorkout,
  onBack,
  preview,
}) {
  const guide = getCameraGuide(kindId);
  const isReady = cameraState === 'ready';
  const isLoading = cameraState === 'loading';

  const statusTone = !isReady
    ? 'idle'
    : frameCheck.ok
      ? 'ok'
      : poseStatus === 'detecting'
        ? 'warn'
        : 'bad';

  return (
    <div className="camera-setup">
      <div className="camera-setup-head">
        <button type="button" className="camera-setup-back" onClick={onBack} aria-label="Quay lại">
          <ArrowLeft size={16} /> Quay lại
        </button>
        <div className="camera-setup-title">
          <span className="section-kicker">CHUẨN BỊ CAMERA</span>
          <h3>{guide.title}</h3>
        </div>
        <span className="camera-setup-view-badge"><Video size={13} /> {guide.view}</span>
      </div>

      <div className="camera-setup-grid">
        <div className="camera-setup-visual">
          <div className={`camera-setup-feed ${isReady ? 'is-ready' : ''}`}>
            {preview}
            {isReady && (
              <svg className="camera-setup-frame" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <rect x="12" y="8" width="76" height="84" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 1.6" rx="2.5" opacity="0.85" />
                <line x1="50" y1="8" x2="50" y2="12" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
                <line x1="50" y1="88" x2="50" y2="92" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
                <line x1="12" y1="50" x2="16" y2="50" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
                <line x1="84" y1="50" x2="88" y2="50" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
              </svg>
            )}
            {!isReady && (
              <div className="workout-camera-placeholder">
                <span className="workout-camera-icon">{isLoading ? <RefreshCw size={22} className="workout-camera-spinner" /> : <Camera size={24} />}</span>
                <strong>
                  {isLoading ? 'Đang khởi tạo camera…' : cameraState === 'error' ? 'Không thể kết nối camera' : 'Bật camera để căn chỉnh góc đặt'}
                </strong>
                <span>
                  {isLoading
                    ? 'Đang xin quyền camera và tải bộ nhận diện tư thế…'
                    : 'Hình ảnh được xử lý trực tiếp trên thiết bị của bạn, không lưu hay tải lên máy chủ.'}
                </span>
                {cameraState === 'error' ? (
                  <button type="button" className="workout-camera-start" onClick={onRetryCamera} disabled={isLoading}>
                    <RefreshCw size={16} /> Thử kết nối lại
                  </button>
                ) : (
                  <button type="button" className="workout-camera-start" onClick={onStartCamera} disabled={isLoading}>
                    <Camera size={16} /> {isLoading ? 'Đang kết nối…' : 'Kiểm tra camera'}
                  </button>
                )}
                {cameraError && (
                  <p className="workout-camera-error" role="alert">
                    <TriangleAlert size={14} /> {cameraError}
                  </p>
                )}
                {cameraErrorCode === 'insecure-context' && (
                  <p className="camera-setup-hint"><Info size={13} /> Trang đang chạy trên {window.location.protocol}//{window.location.hostname}. Hãy dùng HTTPS hoặc localhost.</p>
                )}
                {loadingModel && <p className="camera-setup-hint"><RefreshCw size={13} className="workout-camera-spinner" /> Đang tải bộ nhận diện tư thế…</p>}
              </div>
            )}
            {isReady && (
              <>
                <div className={`camera-setup-status ${statusTone}`}>
                  {statusTone === 'ok' ? <Check size={14} /> : <TriangleAlert size={14} />}
                  <span>
                    {statusTone === 'ok'
                      ? 'Đã nhận diện đầy đủ cơ thể — sẵn sàng bắt đầu'
                      : poseStatus === 'detecting'
                        ? `Đang nhận diện… (${visibleCount}/${requiredCount} điểm khớp)`
                        : 'Chưa nhận diện được cơ thể'}
                  </span>
                </div>
                <div className="camera-setup-controls">
                  {devices.length > 1 && (
                    <select
                      className="camera-setup-select"
                      value={activeDeviceId || ''}
                      onChange={(event) => onSwitchCamera(event.target.value)}
                      aria-label="Chọn camera"
                    >
                      {devices.map((device, index) => (
                        <option key={device.deviceId || index} value={device.deviceId}>
                          {device.label || `Camera ${index + 1}`}
                        </option>
                      ))}
                    </select>
                  )}
                  <button type="button" className="camera-setup-control-btn" onClick={onToggleFacing} title="Đổi camera trước/sau">
                    <RotateCcw size={14} /> {facingMode === 'user' ? 'Camera trước' : 'Camera sau'}
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="camera-setup-diagram">
            <CameraDiagram variant={guide.diagram} />
            <span className="camera-setup-diagram-caption">Sơ đồ vị trí đặt camera (tham khảo, không cố định khoảng cách)</span>
          </div>
        </div>

        <div className="camera-setup-info">
          <div className="camera-setup-card">
            <h4><Camera size={15} /> Hướng dẫn đặt camera</h4>
            <ul className="camera-setup-specs">
              <li><span>Khoảng cách</span><strong>{guide.distance}</strong></li>
              <li><span>Độ cao</span><strong>{guide.height}</strong></li>
              <li><span>Góc quay</span><strong>{guide.view}</strong></li>
              <li><span>Cần thấy rõ</span><strong>{guide.lookFor.join(' · ')}</strong></li>
            </ul>
            <ul className="camera-setup-tips">
              {guide.tips.map((tip) => <li key={tip}><Check size={13} /> {tip}</li>)}
            </ul>
          </div>

          <div className={`camera-setup-card camera-setup-check ${frameCheck.ok ? 'ok' : isReady ? 'warn' : ''}`}>
            <h4><ShieldCheck size={15} /> Kiểm tra khung hình</h4>
            <p className="camera-setup-check-text">{frameCheck.message}</p>
            {isReady && frameCheck.missing?.length > 0 && (
              <p className="camera-setup-missing">Thiếu điểm khớp: {frameCheck.missing.join(', ')}</p>
            )}
            <div className="camera-setup-check-progress">
              <span style={{ width: `${isReady ? Math.round((visibleCount / Math.max(1, requiredCount)) * 100) : 0}%` }} />
            </div>
          </div>

          <button
            type="button"
            className="camera-setup-start"
            onClick={onStartWorkout}
            disabled={!canStart}
          >
            <ArrowRight size={18} /> Bắt đầu tập
          </button>
          {!canStart && (
            <p className="camera-setup-start-note">
              {!isReady
                ? 'Hãy bật camera và căn chỉnh khung hình trước khi bắt đầu.'
                : 'Cần nhận diện đầy đủ các điểm khớp quan trọng để bắt đầu.'}
            </p>
          )}
          <p className="camera-setup-privacy"><ShieldCheck size={13} /> Video không được lưu hoặc tải lên. Quyền camera chỉ dùng để nhận diện tư thế trực tiếp trên thiết bị.</p>
        </div>
      </div>
    </div>
  );
}

export default WorkoutCameraSetup;
