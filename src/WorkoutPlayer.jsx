import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Pause, Play, SkipForward, Sparkles, X } from 'lucide-react';
import HumanModel3D from './HumanModel3D.jsx';
import { getExerciseGuide } from './exerciseGuides.js';

function getExercisePlan(exercise) {
  const setsMatch = exercise.sets?.match(/(\d+)\s*hiệp/i);
  const repsMatch = exercise.sets?.match(/[x×]\s*(\d+)/i);
  const holdMatch = exercise.sets?.match(/[x×]\s*\d+\s*(?:-|–|to)?\s*\d*\s*giây/i);
  return {
    sets: Number(setsMatch?.[1]) || 1,
    count: Number(repsMatch?.[1]) || 10,
    unit: holdMatch ? 'giây' : 'lần',
    secondsPerCount: holdMatch ? 1 : 2,
  };
}

function createInitialProgress() {
  return {
    exerciseIndex: 0,
    setIndex: 1,
    count: 0,
    elapsedInRep: 0,
    phase: 'guide',
    restSeconds: 0,
    pendingExerciseIndex: null,
    pendingSetIndex: null,
  };
}

function getMuscleGroups(exercise) {
  const description = `${exercise.group || ''} ${exercise.detail || ''}`.toLocaleLowerCase();
  return [...new Set([
    ['ngực', 'chest'],
    ['vai', 'shoulders'],
    ['tay', 'arms'],
    ['lưng', 'back'],
    ['bụng', 'core'],
    ['core', 'core'],
    ['chân', 'legs'],
    ['đùi', 'legs'],
    ['mông', 'legs'],
    ['bắp chân', 'legs'],
  ].filter(([label]) => description.includes(label)).map(([, group]) => group))];
}

function GuideReferenceDiagram({ variant }) {
  const isWall = variant === 'wall';
  return <div className="guide-reference-diagram">
    <svg viewBox="0 0 320 140" role="img" aria-label={isWall
      ? 'Sơ đồ nghiêng người chống đẩy vào tường, thể hiện tường và sàn làm mốc'
      : 'Sơ đồ chống đẩy nhìn ngang, thể hiện thân người, tay và các điểm tì trên sàn'}>
      {isWall ? <>
        <line className="guide-diagram-wall" x1="52" y1="14" x2="52" y2="116" />
        <line className="guide-diagram-floor" x1="52" y1="116" x2="307" y2="116" />
        <line className="guide-diagram-axis" x1="99" y1="26" x2="222" y2="104" />
        <line className="guide-diagram-body" x1="99" y1="32" x2="101" y2="51" />
        <line className="guide-diagram-body" x1="101" y1="51" x2="153" y2="72" />
        <line className="guide-diagram-body" x1="153" y1="72" x2="222" y2="104" />
        <line className="guide-diagram-limb" x1="101" y1="53" x2="76" y2="67" />
        <line className="guide-diagram-limb" x1="76" y1="67" x2="54" y2="67" />
        <line className="guide-diagram-limb" x1="104" y1="55" x2="80" y2="73" />
        <line className="guide-diagram-limb" x1="80" y1="73" x2="54" y2="73" />
        <circle className="guide-diagram-joint" cx="101" cy="52" r="3.5" />
        <circle className="guide-diagram-joint" cx="76" cy="67" r="3.5" />
        <circle className="guide-diagram-joint" cx="153" cy="72" r="3.5" />
        <circle className="guide-diagram-joint" cx="222" cy="104" r="3.5" />
        <circle className="guide-diagram-head" cx="99" cy="22" r="9" />
        <text className="guide-diagram-label" x="14" y="46">TƯỜNG</text>
        <text className="guide-diagram-label" x="268" y="132">SÀN</text>
      </> : <>
        <line className="guide-diagram-floor" x1="14" y1="116" x2="307" y2="116" />
        <line className="guide-diagram-axis" x1="31" y1="59" x2="267" y2="97" />
        <line className="guide-diagram-body" x1="39" y1="62" x2="96" y2="72" />
        <line className="guide-diagram-body" x1="96" y1="72" x2="169" y2="84" />
        <line className="guide-diagram-body" x1="169" y1="84" x2="267" y2="98" />
        <line className="guide-diagram-limb" x1="96" y1="72" x2="101" y2="94" />
        <line className="guide-diagram-limb" x1="101" y1="94" x2="101" y2="112" />
        <line className="guide-diagram-limb" x1="100" y1="73" x2="110" y2="93" />
        <line className="guide-diagram-limb" x1="110" y1="93" x2="108" y2="112" />
        <line className="guide-diagram-limb" x1="267" y1="98" x2="280" y2="112" />
        <line className="guide-diagram-measure" x1="101" y1="78" x2="101" y2="112" />
        <circle className="guide-diagram-joint" cx="96" cy="72" r="3.5" />
        <circle className="guide-diagram-joint" cx="101" cy="94" r="3.5" />
        <circle className="guide-diagram-joint" cx="169" cy="84" r="3.5" />
        <circle className="guide-diagram-joint" cx="267" cy="98" r="3.5" />
        <circle className="guide-diagram-head" cx="30" cy="58" r="9" />
        <text className="guide-diagram-label" x="78" y="132">CỔ TAY GẦN DƯỚI VAI</text>
        <text className="guide-diagram-label" x="265" y="132">SÀN</text>
      </>}
    </svg>
    <div className="guide-diagram-legend">
      <span><i className="guide-legend-body" /> Trục thân</span>
      <span><i className="guide-legend-limb" /> Khớp và điểm tì</span>
      <span><i className="guide-legend-reference" /> Mốc môi trường</span>
    </div>
    <small>Sơ đồ nhìn ngang để đối chiếu tương quan; không phải bản đo giải phẫu theo tỷ lệ.</small>
  </div>;
}

function WorkoutPlayer({ session, outfit, onProgress, onComplete, onCancel, onMinimize }) {
  const [progress, setProgress] = useState(() => session.progress || createInitialProgress());
  const [paused, setPaused] = useState(false);
  const completionHandled = useRef(false);
  const exercise = session.exercises[progress.exerciseIndex];
  const plan = getExercisePlan(exercise);
  const guide = useMemo(() => getExerciseGuide(exercise), [exercise]);
  const activeMuscleGroups = useMemo(
    () => getMuscleGroups(exercise),
    [exercise.detail, exercise.group],
  );
  const plans = useMemo(() => session.exercises.map(getExercisePlan), [session.exercises]);
  const totalCounts = plans.reduce((total, item) => total + item.count * item.sets, 0);
  const completedCounts = plans.reduce((total, item, index) => {
    if (index < progress.exerciseIndex) return total + item.count * item.sets;
    if (index > progress.exerciseIndex) return total;
    return total + item.count * (progress.setIndex - 1) + progress.count;
  }, 0);
  const progressPercent = Math.min(100, (completedCounts / totalCounts) * 100);

  useEffect(() => {
    onProgress(progress);
  }, [onProgress, progress]);

  useEffect(() => {
    if (paused || progress.phase === 'done' || progress.phase === 'guide') return undefined;
    const timer = window.setInterval(() => {
      setProgress((current) => {
        if (current.phase === 'rest') {
          if (current.restSeconds > 1) return { ...current, restSeconds: current.restSeconds - 1 };
          const nextExerciseIndex = current.pendingExerciseIndex ?? current.exerciseIndex;
          return {
            ...current,
            exerciseIndex: nextExerciseIndex,
            setIndex: current.pendingSetIndex ?? current.setIndex,
            count: 0,
            elapsedInRep: 0,
            phase: nextExerciseIndex === current.exerciseIndex ? 'exercise' : 'guide',
            restSeconds: 0,
            pendingExerciseIndex: null,
            pendingSetIndex: null,
          };
        }

        const currentPlan = plans[current.exerciseIndex];
        const elapsedInRep = current.elapsedInRep + 1;
        if (elapsedInRep < currentPlan.secondsPerCount) return { ...current, elapsedInRep };

        const count = current.count + 1;
        if (count < currentPlan.count) return { ...current, count, elapsedInRep: 0 };

        if (current.setIndex < currentPlan.sets) {
          return { ...current, elapsedInRep: 0, phase: 'rest', restSeconds: 5, pendingSetIndex: current.setIndex + 1 };
        }
        if (current.exerciseIndex < session.exercises.length - 1) {
          return { ...current, elapsedInRep: 0, phase: 'rest', restSeconds: 5, pendingExerciseIndex: current.exerciseIndex + 1, pendingSetIndex: 1 };
        }
        return { ...current, count, elapsedInRep: 0, phase: 'done' };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [paused, plans, progress.phase, session.exercises]);

  useEffect(() => {
    if (progress.phase === 'done' && !completionHandled.current) {
      completionHandled.current = true;
      onComplete();
    }
  }, [onComplete, progress.phase]);

  function skipExercise() {
    if (progress.exerciseIndex >= session.exercises.length - 1) {
      setProgress((current) => ({ ...current, phase: 'done' }));
      return;
    }
    setProgress((current) => ({
      ...current,
      phase: 'rest',
      restSeconds: 3,
      pendingExerciseIndex: current.exerciseIndex + 1,
      pendingSetIndex: 1,
      count: 0,
      elapsedInRep: 0,
    }));
  }

  const nextExercise = progress.pendingExerciseIndex === null
    ? null
    : session.exercises[progress.pendingExerciseIndex];

  return <div className="workout-player-backdrop">
    <section className="workout-player" role="dialog" aria-modal="true" aria-labelledby="workout-player-title">
      <header className="workout-player-header">
        <div><span className="section-kicker">BUỔI TẬP CỦA BẠN</span><h2 id="workout-player-title">Nhân vật làm mẫu</h2></div>
        <button type="button" className="workout-player-icon-button" onClick={onMinimize} aria-label="Thu nhỏ trình tập" title="Thu nhỏ"><X size={18} /></button>
      </header>
      <div className="workout-player-progress"><span style={{ width: `${progressPercent}%` }} /></div>
      <div className="workout-player-content">
        <div className="workout-player-model">
          <HumanModel3D
            selected={null}
            outfit={outfit}
            selectable={false}
            animationExercise={exercise.name}
            animationProgress={progress.count + progress.elapsedInRep / plan.secondsPerCount}
            animationEnabled={progress.phase === 'exercise'}
            animationPlaying={!paused && progress.phase === 'exercise'}
            animationHold={plan.unit === 'giây'}
            animationCycleDuration={plan.secondsPerCount}
            animationMuscleGroups={activeMuscleGroups}
            animationConfig={guide.animation}
          />
          <span className={`workout-model-status ${progress.phase === 'rest' ? 'is-resting' : ''}`}>
            {progress.phase === 'guide' ? 'Đang xem hướng dẫn' : progress.phase === 'rest' ? `Nghỉ ${progress.restSeconds} giây` : paused ? 'Đang tạm dừng' : 'Đang làm mẫu'}
          </span>
        </div>
        <div className="workout-player-details">
          <div className="workout-player-step">BÀI {String(progress.exerciseIndex + 1).padStart(2, '0')} / {String(session.exercises.length).padStart(2, '0')}</div>
          <h3>{exercise.name}</h3>
          {progress.phase === 'guide' ? <>
            <div className="exercise-guide-card">
              <div className="exercise-guide-label"><Sparkles size={14} /> HƯỚNG DẪN ĐỘNG TÁC</div>
              <p className="exercise-guide-question">{guide.question}</p>
              <p className="exercise-guide-summary">{guide.summary}</p>
              <GuideReferenceDiagram variant={guide.diagram} />
              <ol>{guide.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              <div className="exercise-guide-section">
                <strong>Quan hệ với vật thể xung quanh</strong>
                {guide.environment.map(([label, value]) => <div className="exercise-guide-data-row" key={label}><span>{label}</span><span>{value}</span></div>)}
              </div>
              <div className="exercise-guide-section">
                <strong>Tỷ lệ cơ thể và điểm tựa</strong>
                <ul>{guide.proportions.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div className="exercise-guide-phase-list">
                <strong>Góc khớp theo từng pha</strong>
                {guide.phases.map((phase) => <section key={phase.name}>
                  <h4>{phase.name}</h4>
                  {phase.values.map(([label, value]) => <div className="exercise-guide-data-row" key={label}><span>{label}</span><span>{value}</span></div>)}
                </section>)}
              </div>
              <small>Góc độ và tỷ lệ là mốc tham khảo, không phải chuẩn bắt buộc. Ưu tiên biên độ không đau và phù hợp thể trạng.</small>
            </div>
            <button type="button" className="workout-player-main-action exercise-guide-start" onClick={() => setProgress((current) => ({ ...current, phase: 'exercise' }))}>
              <Play size={16} fill="currentColor" /> Bắt đầu mô phỏng
            </button>
            <div className="workout-player-actions exercise-guide-actions">
              <button type="button" className="workout-player-skip" onClick={skipExercise}><SkipForward size={17} /> Bỏ qua</button>
              <button type="button" className="workout-player-cancel" onClick={onCancel}>Hủy buổi tập</button>
            </div>
          </> : <>
          <p>{exercise.description || exercise.detail || exercise.group || 'Thực hiện theo nhịp mẫu'}</p>
          <div className="workout-player-count">
            <strong>{String(progress.phase === 'rest' ? 0 : progress.count).padStart(2, '0')}</strong>
            <span>{plan.unit} <i>·</i> {plan.count} mỗi hiệp</span>
          </div>
          <div className="workout-player-set">Hiệp <strong>{progress.setIndex}</strong> / {plan.sets}</div>
          {progress.phase === 'rest' && <div className="workout-player-next">
            {nextExercise ? <>Tiếp theo <strong>{nextExercise.name}</strong></> : <>Chuẩn bị cho hiệp tiếp theo</>}
          </div>}
          <div className="workout-player-actions">
            <button type="button" className="workout-player-main-action" onClick={() => setPaused((value) => !value)}>
              {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} />}
              {paused ? 'Tiếp tục' : 'Tạm dừng'}
            </button>
            <button type="button" className="workout-player-skip" onClick={skipExercise} aria-label="Bỏ qua bài tập" title="Bỏ qua bài tập"><SkipForward size={17} /> Bỏ qua</button>
          </div>
          <button type="button" className="workout-player-cancel" onClick={onCancel}>Hủy buổi tập</button>
          </>}
        </div>
      </div>
      <footer className="workout-player-footer"><CheckCircle2 size={15} /> Tự động chuyển bài khi hoàn thành số lần tập</footer>
    </section>
  </div>;
}

export default WorkoutPlayer;
