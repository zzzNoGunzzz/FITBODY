import { useEffect, useMemo, useRef, useState } from 'react';
import { Bot, CheckCircle2, Flag, Pause, Play, RotateCcw, Sparkles, Square, Timer, Trophy, X } from 'lucide-react';
import WorkoutCamera from './WorkoutCamera.jsx';
import { EXERCISE_KINDS } from './exerciseSessions.js';
import { BATTLE_MODES, OPPONENT_LEVELS, computeOpponentReps, computeScore, formatCountdown, getBattleOutcome } from './battleLogic.js';

const DURATION_OPTIONS = [
  { label: '60s', value: 60000 },
  { label: '90s', value: 90000 },
  { label: '2 phút', value: 120000 },
];

/**
 * Fitness Battle: interactive workout surface (Solo / Challenge / Battle).
 * - Camera + skeleton overlay (through WorkoutCamera)
 * - Big rep counter, countdown timer, progress bar, score
 * - AI status + real-time form feedback from the on-device coach
 * - Pause / End controls and a result summary at the end.
 */
function FitnessBattle({ kindId = 'push-up', onExit }) {
  const kind = EXERCISE_KINDS[kindId] || EXERCISE_KINDS['push-up'];
  const isHold = kind.mode === 'hold';

  const [phase, setPhase] = useState('setup'); // setup | countdown | active | paused | finished
  const [mode, setMode] = useState('solo');
  const [levelId, setLevelId] = useState('normal');
  const [durationMs, setDurationMs] = useState(60000);
  const [targetReps, setTargetReps] = useState(10);
  const [targetHoldSeconds, setTargetHoldSeconds] = useState(30);

  const [reps, setReps] = useState(0);
  const [holdSeconds, setHoldSeconds] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [formScore, setFormScore] = useState(1);
  const [coach, setCoach] = useState({ tone: 'info', text: '' });
  const [aiStatus, setAiStatus] = useState('idle');
  const [repPulse, setRepPulse] = useState(0);

  const formSamplesRef = useRef([]);
  const tickRef = useRef(0);
  const activeRef = useRef(false);
  const elapsedMsBaseRef = useRef(0);

  const target = isHold ? targetHoldSeconds : targetReps;
  const progressValue = isHold ? holdSeconds : reps;
  const progressRatio = Math.min(1, progressValue / Math.max(1, target));
  const remainingMs = Math.max(0, durationMs - elapsedMs);
  const opponentReps = mode === 'battle'
    ? computeOpponentReps({ elapsedMs, levelId, targetReps: Math.max(targetReps, 10), durationMs })
    : 0;
  const score = computeScore({ reps: isHold ? Math.floor(holdSeconds) : reps, targetReps: target, formScore, completed: progressRatio >= 1 });

  // Wall-clock segment: activeSinceRef holds the Date.now() when the current running segment started;
  // elapsedMsAtSegmentStartRef holds accumulated elapsed time from previous segments.
  useEffect(() => {
    if (phase !== 'active') return undefined;
    activeRef.current = true;
    const segmentStartedAt = Date.now();
    const baseElapsed = elapsedMsBaseRef.current;
    tickRef.current = window.setInterval(() => {
      const elapsed = baseElapsed + (Date.now() - segmentStartedAt);
      setElapsedMs(elapsed);
      if (elapsed >= durationMs) {
        window.clearInterval(tickRef.current);
        setPhase('finished');
      }
    }, 100);
    return () => {
      activeRef.current = false;
      window.clearInterval(tickRef.current);
    };
  }, [phase, durationMs]);

  // Stop the timer/clock when the round ends or the component unmounts.
  useEffect(() => () => {
    window.clearInterval(tickRef.current);
  }, []);

  function handleStartFromSetup() {
    elapsedMsBaseRef.current = 0;
    setReps(0);
    setHoldSeconds(0);
    setElapsedMs(0);
    setFormScore(1);
    formSamplesRef.current = [];
    setCoach({ tone: 'info', text: '' });
    setPhase('countdown');
    let count = 3;
    setCoach({ tone: 'info', text: `Sẵn sàng… ${count}` });
    const countdownTimer = window.setInterval(() => {
      count -= 1;
      if (count <= 0) {
        window.clearInterval(countdownTimer);
        setCoach({ tone: 'success', text: 'Bắt đầu!' });
        setPhase('active');
      } else {
        setCoach({ tone: 'info', text: `Sẵn sàng… ${count}` });
      }
    }, 800);
  }

  function handlePause() {
    if (phase === 'active') {
      // Freeze accumulated elapsed time at the moment the user pauses.
      elapsedMsBaseRef.current = elapsedMs;
      setPhase('paused');
    } else if (phase === 'paused') {
      setPhase('active');
    }
  }

  function handleEnd() {
    setPhase('finished');
  }

  function handleRestart() {
    setPhase('setup');
    setReps(0);
    setHoldSeconds(0);
    setElapsedMs(0);
    elapsedMsBaseRef.current = 0;
    setFormScore(1);
    setCoach({ tone: 'info', text: '' });
  }

  function handleRep() {
    if (phase !== 'active') return;
    setReps((value) => value + 1);
    setRepPulse((value) => value + 1);
  }

  function handleHoldTick(seconds) {
    if (phase !== 'active') return;
    setHoldSeconds(seconds);
    // Count one completed hold-second towards the target "reps" for consistent scoring.
    if (Math.floor(seconds) > Math.floor(holdSeconds)) {
      setReps((value) => value + 1);
      setRepPulse((value) => value + 1);
    }
  }

  function handlePoseUpdate(update) {
    if (update.confidence >= 0.6) {
      setAiStatus('detecting');
      formSamplesRef.current.push(update.formScore ?? 1);
      if (formSamplesRef.current.length > 60) formSamplesRef.current.shift();
      const avg = formSamplesRef.current.reduce((sum, value) => sum + value, 0) / formSamplesRef.current.length;
      setFormScore(avg);
    } else if (update.check && !update.check.ok) {
      setAiStatus('no-body');
    } else {
      setAiStatus('low-confidence');
    }
  }

  const outcome = useMemo(() => getBattleOutcome({ mode, reps, targetReps, opponentReps }), [mode, reps, targetReps, opponentReps]);
  const aiLabel = aiStatus === 'detecting' ? 'AI đang nhận diện' : aiStatus === 'no-body' ? 'Chưa thấy cơ thể' : aiStatus === 'low-confidence' ? 'Độ tin cậy thấp' : 'Chờ tư thế';
  const modeInfo = BATTLE_MODES.find((item) => item.id === mode);

  // The setup screen is rendered by WorkoutCamera in showSetup mode.
  if (phase === 'setup') {
    return (
      <div className="fitness-battle fitness-battle-setup">
        <div className="fitness-battle-setup-options">
          <div className="fitness-battle-modes" role="tablist" aria-label="Chế độ tập">
            {BATTLE_MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={mode === item.id}
                className={`fitness-battle-mode ${mode === item.id ? 'active' : ''}`}
                onClick={() => setMode(item.id)}
              >
                <strong>{item.label}</strong>
                <span>{item.desc}</span>
                {item.badge && <em>{item.badge}</em>}
              </button>
            ))}
          </div>

          <div className="fitness-battle-config">
            <label>
              <span>Thời gian</span>
              <select value={durationMs} onChange={(event) => setDurationMs(Number(event.target.value))}>
                {DURATION_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>
            {isHold ? (
              <label>
                <span>Mục tiêu giữ (giây)</span>
                <input type="number" min="10" max="180" value={targetHoldSeconds} onChange={(event) => setTargetHoldSeconds(Math.max(10, Number(event.target.value) || 10))} />
              </label>
            ) : (
              <label>
                <span>Mục tiêu (rep)</span>
                <input type="number" min="3" max="100" value={targetReps} onChange={(event) => setTargetReps(Math.max(3, Number(event.target.value) || 3))} />
              </label>
            )}
            {mode === 'battle' && (
              <label>
                <span>Đối thủ ảo</span>
                <select value={levelId} onChange={(event) => setLevelId(event.target.value)}>
                  {OPPONENT_LEVELS.map((item) => <option key={item.id} value={item.id}>{item.label} · ~{Math.round(60000 / item.pacePerRepMs)} rep/phút</option>)}
                </select>
              </label>
            )}
          </div>
          {mode === 'battle' && (
            <p className="fitness-battle-disclaimer"><Bot size={13} /> Đối thủ trong Battle Mode là AI mô phỏng theo nhịp độ ước tính, không phải dữ liệu người chơi thực.</p>
          )}
        </div>

        <div className="fitness-battle-camera-slot">
          <WorkoutCamera
            kindId={kindId}
            isActive={false}
            showSetup
            onStartWorkout={handleStartFromSetup}
            onBack={onExit}
            onPoseUpdate={() => { }}
          />
        </div>
      </div>
    );
  }

  const isFinished = phase === 'finished';

  return (
    <div className="fitness-battle">
      <header className="fitness-battle-top">
        <div className="fitness-battle-player you">
          <span className="fitness-battle-avatar">Bạn</span>
          <strong>{kind.labelVi}</strong>
        </div>
        <div className="fitness-battle-clock">
          <span className="fitness-battle-clock-label"><Timer size={12} /> {isFinished ? 'HẾT GIỜ' : 'THỜI GIAN'}</span>
          <strong>{formatCountdown(remainingMs)}</strong>
        </div>
        {mode === 'battle' ? (
          <div className="fitness-battle-player opponent">
            <span className="fitness-battle-avatar bot"><Bot size={15} /></span>
            <strong>Đối thủ ảo</strong>
          </div>
        ) : (
          <div className="fitness-battle-player score">
            <span className="fitness-battle-avatar score"><Sparkles size={15} /></span>
            <strong>{score} điểm</strong>
          </div>
        )}
      </header>

      <div className="fitness-battle-progress">
        <div className="fitness-battle-progress-you" style={{ width: `${progressRatio * 100}%` }} />
        {mode === 'battle' && (
          <div
            className="fitness-battle-progress-opponent"
            style={{ width: `${Math.min(100, (opponentReps / Math.max(1, Math.max(targetReps, 10))) * 100)}%` }}
          />
        )}
      </div>
      <div className="fitness-battle-score-row">
        <span>{isHold ? `${Math.floor(holdSeconds)}s giữ` : `${reps} rep`}</span>
        <span>{mode === 'battle' ? `ẢO: ${opponentReps} rep` : `Mục tiêu ${target}`}</span>
      </div>

      <div className="fitness-battle-stage">
        <WorkoutCamera
          kindId={kindId}
          isActive={phase === 'active' || phase === 'paused'}
          onRep={handleRep}
          onHoldTick={handleHoldTick}
          onPoseUpdate={handlePoseUpdate}
        />

        <div className="fitness-battle-hud">
          <div className="fitness-battle-rep-pulse" key={repPulse}>
            <small>{isHold ? 'GIÂY' : 'REPS'}</small>
            <strong>{isHold ? Math.floor(holdSeconds) : reps}</strong>
            <span>/ {target}</span>
          </div>

          <div className="fitness-battle-ai-status">
            <span className={`fitness-battle-ai-dot ${aiStatus}`} />
            {aiLabel}
          </div>

          {coach.text && (
            <div className={`fitness-battle-coach tone-${coach.tone}`}>{coach.text}</div>
          )}

          {phase === 'countdown' && (
            <div className="fitness-battle-countdown-overlay">
              <strong>{coach.text}</strong>
            </div>
          )}

          {phase === 'paused' && (
            <div className="fitness-battle-paused-overlay">
              <Pause size={28} />
              <strong>Đã tạm dừng</strong>
              <span>Thời gian đếm ngược đã dừng lại. Tiếp tục khi bạn thấy khỏe.</span>
            </div>
          )}

          {isFinished && (
            <div className="fitness-battle-result-overlay">
              <div className="fitness-battle-result-card">
                <div className={`fitness-battle-result-badge ${outcome.result}`}>
                  {outcome.result === 'win' || outcome.result === 'complete' ? <Trophy size={22} /> : <Flag size={22} />}
                </div>
                <h3>{outcome.label}</h3>
                <div className="fitness-battle-result-stats">
                  <div><span>{isHold ? 'Thời gian giữ' : 'Số lần hợp lệ'}</span><strong>{isHold ? `${Math.floor(holdSeconds)} giây` : reps}</strong></div>
                  <div><span>Điểm</span><strong>{score}</strong></div>
                  <div><span>Điểm form TB</span><strong>{Math.round(formScore * 100)}%</strong></div>
                  {mode === 'battle' && <div><span>Đối thủ ảo</span><strong>{opponentReps} rep</strong></div>}
                </div>
                {mode === 'battle' && <p className="fitness-battle-disclaimer">Kết quả đối thủ là mô phỏng AI, không phải người chơi thực.</p>}
                <div className="fitness-battle-result-actions">
                  <button type="button" className="fitness-battle-btn primary" onClick={handleRestart}><RotateCcw size={15} /> Tập lại</button>
                  <button type="button" className="fitness-battle-btn" onClick={onExit}><X size={15} /> Thoát</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {!isFinished && (
        <div className="fitness-battle-controls">
          <button type="button" className="fitness-battle-btn" onClick={handlePause} disabled={phase === 'countdown'}>
            {phase === 'paused' ? <Play size={15} /> : <Pause size={15} />}
            {phase === 'paused' ? 'Tiếp tục' : 'Tạm dừng'}
          </button>
          <button type="button" className="fitness-battle-btn danger" onClick={handleEnd}>
            <Square size={14} /> Kết thúc
          </button>
        </div>
      )}

      <p className="fitness-battle-note">
        <CheckCircle2 size={13} /> {modeInfo?.label} mode · {kind.cameraHint}. Dừng ngay nếu bạn cảm thấy đau hoặc không thoải mái.
      </p>
    </div>
  );
}

export default FitnessBattle;
