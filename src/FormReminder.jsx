import React from 'react';
import { AlertTriangle, CheckCircle2, Info, Sparkles, X } from 'lucide-react';

const ISSUE_COACH_DETAILS = {
  'hips-high': {
    title: 'Hông nâng quá cao',
    bodyPart: 'Hông & cơ core',
    explanation: 'Cơ thể không duy trì được đường thẳng ổn định từ vai đến cổ chân khi thực hiện động tác.',
    fix: 'Hạ hông xuống ngang đường vai – cổ chân, siết nhẹ bụng và mông như tư thế plank chuẩn.',
    diagram: 'hips-high',
  },
  'hips-sag': {
    title: 'Hông bị võng xuống',
    bodyPart: 'Hông & lưng dưới',
    explanation: 'Cơ bụng chưa giữ được độ căng khiến phần thắt lưng võng xuống thấp hơn đường thẳng cơ thể.',
    fix: 'Siết cơ bụng, cuộn nhẹ xương chậu và nâng hông lên ngang hàng với vai – cổ chân.',
    diagram: 'hips-sag',
  },
  'body-unstable': {
    title: 'Thân người chưa ổn định',
    bodyPart: 'Thân người (Core)',
    explanation: 'Đường thẳng vai – hông – cổ chân dao động trong khi thực hiện động tác.',
    fix: 'Siết bụng và mông đều trong suốt biên độ chuyển động, thực hiện chậm và có kiểm soát.',
    diagram: 'hips-sag',
  },
  'knee-valgus': {
    title: 'Đầu gối đổ vào trong',
    bodyPart: 'Đầu gối & đùi',
    explanation: 'Đầu gối khép vào trong hơn so với hông khi hạ người, làm giảm sự ổn định khớp gối.',
    fix: 'Chủ động đẩy hai đầu gối mở nhẹ theo hướng mũi chân và giữ bàn chân bám chắc trên sàn.',
    diagram: 'knee-valgus',
  },
  'torso-unstable': {
    title: 'Lưng nghiêng quá mức',
    bodyPart: 'Lưng & ngực',
    explanation: 'Thân người gập về trước quá nhiều khi hạ người xuống.',
    fix: 'Giữ ngực mở, mắt nhìn chếch phía trước và siết nhẹ cơ core để lưng ổn định.',
    diagram: 'torso-lean',
  },
  'shoulder-elbow': {
    title: 'Vai lệch khỏi khuỷu tay',
    bodyPart: 'Vai & khuỷu tay',
    explanation: 'Vai không nằm thẳng phía trên khuỷu tay nên lực phân bố chưa đều.',
    fix: 'Chỉnh lại thân người để hai vai thẳng hàng phía trên khuỷu tay và nhấn chắc cẳng tay xuống sàn.',
    diagram: 'shoulder-elbow',
  },
  'elbow-drift': {
    title: 'Khuỷu tay di chuyển quá nhiều',
    bodyPart: 'Khuỷu tay & bắp tay',
    explanation: 'Khuỷu tay đưa quá xa về trước hoặc sang ngang khiến chuyển động bớt tập trung.',
    fix: 'Giữ khuỷu tay cố định sát cạnh sườn và chỉ gập – duỗi cẳng tay.',
    diagram: 'elbow-drift',
  },
  swing: {
    title: 'Đung đưa thân người tạo đà',
    bodyPart: 'Lưng & thân trên',
    explanation: 'Dùng quán tính từ thân người làm giảm hiệu quả kiểm soát động tác.',
    fix: 'Đứng vững, siết nhẹ bụng và cuốn tay chậm hơn bằng lực bắp tay.',
    diagram: 'torso-lean',
  },
  'shoulder-shrug': {
    title: 'Nâng tay quá cao / nhún vai',
    bodyPart: 'Vai & cổ',
    explanation: 'Nâng tay vượt ngang vai dễ kéo vai lên gần tai.',
    fix: 'Thả lỏng cổ, giữ vai hạ thấp và dừng ở tầm ngang vai.',
    diagram: 'shoulder-shrug',
  },
  'shallow-depth': {
    title: 'Chưa đủ biên độ',
    bodyPart: 'Hông & đầu gối',
    explanation: 'Tư thế giữ chưa hạ đủ sâu so với mục tiêu.',
    fix: 'Hạ hông thấp hơn một chút đến khi gối gần vuông góc và giữ lưng tựa ổn định.',
    diagram: 'knee-valgus',
  },
};

export function getFormIssueDetail(issue) {
  if (!issue) return null;
  const known = ISSUE_COACH_DETAILS[issue.code];
  if (known) {
    return {
      ...known,
      severity: issue.severity || 'warning',
      message: issue.message || known.title,
    };
  }
  return {
    title: issue.message || 'Cần điều chỉnh tư thế',
    bodyPart: 'Tư thế toàn thân',
    explanation: 'AI phát hiện một điểm có thể ổn định hơn để động tác chính xác và thoải mái hơn.',
    fix: issue.message || 'Thực hiện chậm hơn và giữ cơ thể ổn định trong suốt biên độ.',
    severity: issue.severity || 'warning',
    diagram: 'hips-sag',
  };
}

function PostureMiniDiagram({ variant }) {
  return (
    <svg viewBox="0 0 180 76" className="ai-coach-diagram" aria-hidden="true">
      <rect x="2" y="2" width="176" height="72" rx="10" fill="rgba(15, 23, 42, 0.72)" stroke="rgba(148, 163, 184, 0.25)" />
      {(variant === 'hips-high' || variant === 'hips-sag' || variant === 'shoulder-elbow') && (
        <>
          <line x1="22" y1="46" x2="156" y2="46" stroke="#22c55e" strokeWidth="2.5" strokeDasharray="5 4" opacity="0.85" />
          <text x="16" y="64" fontSize="8" fill="#86efac">Trục chuẩn</text>
          <polyline
            points={variant === 'hips-high' ? '28,46 92,24 152,46' : variant === 'hips-sag' ? '28,46 92,62 152,46' : '28,36 92,46 152,46'}
            fill="none"
            stroke="#fb7185"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="28" cy={variant === 'shoulder-elbow' ? '36' : '46'} r="5" fill="#fde047" />
          <circle cx="92" cy={variant === 'hips-high' ? '24' : variant === 'hips-sag' ? '62' : '46'} r="5" fill="#fb7185" />
          <circle cx="152" cy="46" r="4" fill="#cbd5e1" />
        </>
      )}
      {variant === 'knee-valgus' && (
        <>
          <line x1="56" y1="16" x2="56" y2="62" stroke="#22c55e" strokeWidth="2" strokeDasharray="4 3" opacity="0.7" />
          <line x1="124" y1="16" x2="124" y2="62" stroke="#22c55e" strokeWidth="2" strokeDasharray="4 3" opacity="0.7" />
          <polyline points="56,16 74,40 56,62" fill="none" stroke="#fb7185" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="124,16 106,40 124,62" fill="none" stroke="#fb7185" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="74" cy="40" r="4.5" fill="#fb7185" />
          <circle cx="106" cy="40" r="4.5" fill="#fb7185" />
          <text x="64" y="68" fontSize="8" fill="#86efac">Mở gối theo mũi chân</text>
        </>
      )}
      {(variant === 'torso-lean' || variant === 'elbow-drift' || variant === 'shoulder-shrug') && (
        <>
          <line x1="90" y1="16" x2="90" y2="62" stroke="#22c55e" strokeWidth="2.5" strokeDasharray="4 3" opacity="0.8" />
          <line x1="90" y1="60" x2={variant === 'shoulder-shrug' ? '138' : '64'} y2={variant === 'shoulder-shrug' ? '18' : '22'} stroke="#fb7185" strokeWidth="3" strokeLinecap="round" />
          <circle cx={variant === 'shoulder-shrug' ? '138' : '64'} cy={variant === 'shoulder-shrug' ? '18' : '22'} r="5" fill="#fb7185" />
          <circle cx="90" cy="60" r="4.5" fill="#cbd5e1" />
        </>
      )}
    </svg>
  );
}

/**
 * Smart AI Form Reminder UI:
 * 1) Short-lived toast shown ONCE per error cycle.
 * 2) Persistent corner reminder icon badge reflecting real state.
 * 3) Toggleable compact AI Coach Panel with fix guidance & live status.
 */
function FormReminder({ snapshot, onTogglePanel, onDismissToast }) {
  if (!snapshot) return null;
  const { toast, panelOpen, hasIssue, corrected, displayIssue } = snapshot;
  const detail = getFormIssueDetail(displayIssue);

  const badgeTone = hasIssue
    ? (displayIssue?.severity === 'error' ? 'is-error' : 'is-warning')
    : corrected
      ? 'is-corrected'
      : 'is-normal';

  const badgeLabel = hasIssue
    ? 'AI Form: Cần chỉnh tư thế'
    : corrected
      ? 'AI Form: Đã điều chỉnh đúng'
      : 'AI Form: Tư thế ổn định';

  return (
    <>
      {toast && !panelOpen && (
        <div
          className={`ai-reminder-toast tone-${toast.severity || 'warning'}`}
          role="status"
          aria-live="polite"
        >
          <span className="ai-reminder-toast-icon">
            {toast.severity === 'error' ? <AlertTriangle size={15} /> : <Info size={15} />}
          </span>
          <span className="ai-reminder-toast-text">{toast.message}</span>
          <button
            type="button"
            className="ai-reminder-toast-close"
            onClick={onDismissToast}
            aria-label="Đóng nhắc nhở"
          >
            <X size={13} />
          </button>
        </div>
      )}

      <button
        type="button"
        className={`ai-reminder-badge ${badgeTone} ${panelOpen ? 'is-open' : ''}`}
        onClick={onTogglePanel}
        aria-expanded={panelOpen}
        aria-label={badgeLabel}
        title={badgeLabel}
      >
        {hasIssue ? (
          <AlertTriangle size={17} />
        ) : corrected ? (
          <CheckCircle2 size={17} />
        ) : (
          <Sparkles size={17} />
        )}
        <span className="ai-reminder-badge-dot" aria-hidden="true" />
      </button>

      {panelOpen && (
        <aside className="ai-coach-panel" role="dialog" aria-label="AI Coach Panel">
          <div className="ai-coach-panel-head">
            <span className="ai-coach-panel-kicker">
              <Sparkles size={13} /> AI COACH
            </span>
            <button
              type="button"
              className="ai-coach-panel-close"
              onClick={onTogglePanel}
              aria-label="Đóng hướng dẫn"
            >
              <X size={16} />
            </button>
          </div>

          {detail ? (
            <div className="ai-coach-panel-body">
              <div className={`ai-coach-status ${hasIssue ? 'is-pending' : 'is-fixed'}`}>
                {hasIssue ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />}
                <span>{hasIssue ? 'Đang cần điều chỉnh' : 'Đã được sửa'}</span>
              </div>

              <div className="ai-coach-block">
                <small>LỖI</small>
                <strong>{detail.title}</strong>
              </div>

              <div className="ai-coach-block">
                <small>VỊ TRÍ CƠ THỂ</small>
                <span>{detail.bodyPart}</span>
              </div>

              <PostureMiniDiagram variant={detail.diagram} />

              <div className="ai-coach-block">
                <small>GIẢI THÍCH</small>
                <p>{detail.explanation}</p>
              </div>

              <div className="ai-coach-block ai-coach-fix">
                <small>CÁCH SỬA</small>
                <p>{detail.fix}</p>
              </div>
            </div>
          ) : (
            <div className="ai-coach-panel-empty">
              <CheckCircle2 size={24} />
              <strong>Tư thế đang ổn định</strong>
              <p>AI sẽ nhắc nhẹ tại đây nếu phát hiện điểm cần điều chỉnh khi bạn tập.</p>
            </div>
          )}
        </aside>
      )}
    </>
  );
}

export default FormReminder;
