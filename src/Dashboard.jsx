import React, { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, Clock3, Dumbbell, Flame, Layers, Play, RotateCcw, Target } from 'lucide-react';
import { DAY_LABELS, WORKOUT_COMBOS, getWeekPlanSummary } from './plannerLogic.js';

function formatDuration(minutes = 0) {
  if (minutes < 60) return `${minutes} phút`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes ? `${hours} giờ ${remainingMinutes} phút` : `${hours} giờ`;
}

function formatSessionDate(value) {
  return new Intl.DateTimeFormat('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(value));
}

function Dashboard({
  saved,
  stats,
  activeSession,
  weekPlan,
  todayIndex,
  onStartWorkout,
  onResumeWorkout,
  onCancelWorkout,
  onChooseExercises,
  onOpenPlanner,
  onStartPlanDay,
}) {
  const [now, setNow] = useState(Date.now());
  const recentSession = stats.lastSession;
  const savedGroups = [...new Set(saved.map((exercise) => exercise.group).filter(Boolean))];
  const planDays = weekPlan?.days || [];
  const todayPlan = planDays[todayIndex] || [];
  const hasWeekPlan = Boolean(weekPlan) && planDays.some((day) => day.length > 0);
  const planSummary = getWeekPlanSummary(weekPlan);
  const resumeItems = activeSession?.exercises
    || (todayPlan.length ? todayPlan : saved.length ? saved : recentSession?.exercises || []);
  const groups = activeSession?.groups
    || (saved.length ? savedGroups : recentSession?.groups || []);
  const weeklyGoal = stats.weeklyGoal;
  const elapsedSeconds = activeSession ? Math.max(0, Math.floor((now - activeSession.startedAt) / 1000)) : 0;
  const elapsedLabel = `${Math.floor(elapsedSeconds / 60)}:${String(elapsedSeconds % 60).padStart(2, '0')}`;
  const planGroups = todayPlan.map((item) => item.group).filter(Boolean);
  const todayPlanGroups = [...new Set(planGroups)];

  useEffect(() => {
    if (!activeSession) return undefined;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [activeSession]);

  function handlePrimaryAction() {
    if (activeSession) {
      onResumeWorkout();
    } else if (todayPlan.length) {
      onStartPlanDay(todayIndex);
    } else if (saved.length) {
      onStartWorkout(saved);
    } else if (resumeItems.length) {
      onStartWorkout(resumeItems);
    } else {
      onChooseExercises();
    }
  }

  const primaryLabel = activeSession
    ? 'Tiếp tục buổi tập'
    : todayPlan.length
      ? 'Bắt đầu buổi tập hôm nay'
      : saved.length
        ? 'Bắt đầu buổi tập hôm nay'
        : recentSession?.exercises?.length
          ? 'Tập lại buổi gần nhất'
          : 'Tạo buổi tập';

  return <>
    <section className="dashboard-intro">
      <div className="eyebrow"><Target size={14} /> TỔNG QUAN HOẠT ĐỘNG</div>
      <h1>Hôm nay tập gì, <span>tuần này ra sao?</span></h1>
      <p>Theo dõi tiến độ và tiếp tục buổi tập của bạn ngay tại đây.</p>
    </section>

    <section className={`dashboard-hero ${activeSession ? 'is-active' : ''}`}>
      <div className="dashboard-hero-copy">
        <div className="dashboard-kicker">{activeSession ? 'BUỔI TẬP ĐANG DIỄN RA' : 'KẾ HOẠCH HÔM NAY'}</div>
        <h2>{activeSession ? 'Bạn đang làm rất tốt!' : 'Sẵn sàng cho buổi tập hôm nay?'}</h2>
        <p>{activeSession
          ? `${activeSession.exercises.length} bài tập trong danh sách · Thời gian ${elapsedLabel}`
          : todayPlan.length
            ? `Lịch ${DAY_LABELS[todayIndex]} của bạn có ${todayPlan.length} bài tập đang chờ.`
            : saved.length
              ? `${saved.length} bài tập đang chờ bạn hoàn thành.`
              : recentSession?.exercises?.length
                ? 'Bạn có thể tập lại danh sách từ buổi gần nhất.'
                : 'Chọn bài tập để tạo kế hoạch phù hợp với bạn.'}</p>
        <div className="dashboard-group-row">
          <span className="dashboard-group-label">Nhóm cơ dự kiến</span>
          {todayPlanGroups.length
            ? todayPlanGroups.slice(0, 3).map((group) => <span className="dashboard-group-chip" key={group}>{group}</span>)
            : groups.length
              ? groups.slice(0, 3).map((group) => <span className="dashboard-group-chip" key={group}>{group}</span>)
              : <span className="dashboard-no-plan">Chưa có kế hoạch</span>}
          {!todayPlanGroups.length && groups.length > 3 && <span className="dashboard-group-chip">+{groups.length - 3}</span>}
        </div>
        <div className="dashboard-hero-actions">
          <button className="dashboard-primary-button" onClick={handlePrimaryAction}>
            {activeSession ? <Play size={17} fill="currentColor" /> : saved.length ? <Play size={17} fill="currentColor" /> : recentSession?.exercises?.length ? <RotateCcw size={17} /> : <Dumbbell size={17} />}
            {primaryLabel}
            {!activeSession && <ArrowRight size={16} />}
          </button>
          {activeSession && <button className="dashboard-cancel-button" onClick={onCancelWorkout}>Hủy buổi tập</button>}
          <button className="dashboard-cancel-button dashboard-planner-link" onClick={() => onOpenPlanner('week')}>
            <CalendarDays size={15} /> Thiết kế lịch tuần
          </button>
        </div>
      </div>
      <div className="dashboard-goal-card">
        <div className="dashboard-goal-icon"><Flame size={20} /></div>
        <span>MỤC TIÊU TUẦN</span>
        <strong>{stats.sessionsThisWeek}<small> / {weeklyGoal} buổi</small></strong>
        <div className="dashboard-goal-track"><span style={{ width: `${Math.min((stats.sessionsThisWeek / weeklyGoal) * 100, 100)}%` }} /></div>
        <small>{stats.sessionsThisWeek >= weeklyGoal ? 'Đã đạt mục tiêu tuần!' : `Còn ${weeklyGoal - stats.sessionsThisWeek} buổi để đạt mục tiêu`}</small>
      </div>
    </section>

    <section className="dashboard-kpis" aria-label="Thống kê tuần này">
      <article className="dashboard-kpi">
        <div className="dashboard-kpi-icon"><Dumbbell size={17} /></div>
        <span>BUỔI TẬP</span>
        <strong>{stats.sessionsThisWeek}<small> / {weeklyGoal}</small></strong>
        <p>Hoàn thành tuần này</p>
      </article>
      <article className="dashboard-kpi">
        <div className="dashboard-kpi-icon"><Clock3 size={17} /></div>
        <span>THỜI GIAN TẬP</span>
        <strong>{stats.minutesThisWeek}<small> phút</small></strong>
        <p>Tổng thời lượng tuần này</p>
      </article>
      <article className="dashboard-kpi">
        <div className="dashboard-kpi-icon"><Flame size={17} /></div>
        <span>CHUỖI DUY TRÌ</span>
        <strong>{stats.streak}<small> ngày</small></strong>
        <p>{stats.streak ? 'Tiếp tục giữ nhịp nhé!' : 'Bắt đầu chuỗi của bạn hôm nay'}</p>
      </article>
      <article className="dashboard-kpi dashboard-kpi-muscle">
        <div className="dashboard-kpi-icon"><Target size={17} /></div>
        <span>NHÓM CƠ GẦN NHẤT</span>
        <strong>{stats.lastSession?.groups?.join(' · ') || 'Chưa có'}</strong>
        <p>{stats.lastSession ? 'Từ buổi tập hoàn thành gần nhất' : 'Ghi nhận buổi tập đầu tiên'}</p>
      </article>
    </section>

    <section className="dashboard-panels">
      <article className="dashboard-panel">
        <div className="dashboard-panel-heading">
          <div><div className="section-kicker">TIẾP NỐI NHANH</div><h2>{saved.length ? 'Bài tập đã lưu' : recentSession ? 'Buổi tập mẫu gần nhất' : 'Bắt đầu kế hoạch của bạn'}</h2></div>
          {resumeItems.length > 0 && <span className="dashboard-item-count">{resumeItems.length} bài</span>}
        </div>
        {resumeItems.length ? <>
          <div className="dashboard-exercise-list">
            {resumeItems.slice(0, 4).map((exercise, index) => <div className="dashboard-exercise-row" key={`${exercise.name}-${index}`}>
              <span className="dashboard-exercise-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="dashboard-exercise-copy"><strong>{exercise.name}</strong><small>{exercise.group || 'Bài tập'}</small></span>
              <span className="dashboard-exercise-time">{exercise.time || ''}</span>
            </div>)}
            {resumeItems.length > 4 && <div className="dashboard-list-more">Còn {resumeItems.length - 4} bài trong danh sách</div>}
          </div>
          <button className="dashboard-panel-action" onClick={handlePrimaryAction}>{activeSession ? 'Tiếp tục buổi tập' : saved.length ? 'Bắt đầu danh sách này' : 'Tập lại buổi này'}<ArrowRight size={15} /></button>
        </> : <div className="dashboard-empty">
          <Dumbbell size={22} />
          <p>Chưa có bài tập lưu hoặc buổi tập mẫu.</p>
          <button className="dashboard-panel-action" onClick={onChooseExercises}>Chọn bài tập đầu tiên<ArrowRight size={15} /></button>
        </div>}
      </article>

      <article className="dashboard-panel dashboard-recent-panel">
        <div className="dashboard-panel-heading">
          <div><div className="section-kicker">HOẠT ĐỘNG GẦN ĐÂY</div><h2>Buổi tập gần nhất</h2></div>
          <div className="dashboard-recent-icon"><Clock3 size={17} /></div>
        </div>
        {recentSession ? <div className="dashboard-recent-details">
          <strong>{formatSessionDate(recentSession.completedAt)}</strong>
          <div className="dashboard-recent-metrics"><span><Dumbbell size={14} />{recentSession.exerciseCount || recentSession.exercises?.length || 0} bài</span><span><Clock3 size={14} />{formatDuration(recentSession.durationMinutes)}</span></div>
          <div className="dashboard-recent-groups">{recentSession.groups?.length ? recentSession.groups.map((group) => <span key={group}>{group}</span>) : <span>Chưa ghi nhận nhóm cơ</span>}</div>
        </div> : <div className="dashboard-empty dashboard-recent-empty">
          <p>Chưa có buổi tập nào được ghi nhận.</p>
          <small>Hoàn thành một buổi tập để xem lại tiến độ tại đây.</small>
        </div>}
      </article>
    </section>

    <section className="dashboard-planners">
      <article className="dashboard-panel week-overview-panel">
        <div className="dashboard-panel-heading">
          <div><div className="section-kicker">LỊCH TẬP TUẦN</div><h2>{hasWeekPlan ? `Kế hoạch ${planSummary.activeDays} ngày tập` : 'Thiết kế tuần của bạn'}</h2></div>
          <button className="dashboard-text-link" onClick={() => onOpenPlanner('week')}>Mở lịch tuần <ArrowRight size={14} /></button>
        </div>
        {hasWeekPlan ? <>
          <div className="week-overview-strip">
            {planDays.map((day, index) => (
              <button
                key={DAY_LABELS[index]}
                type="button"
                className={`week-overview-day ${index === todayIndex ? 'is-today' : ''} ${day.length ? 'has-work' : 'is-rest'}`}
                onClick={() => onOpenPlanner('week')}
                title={day.length ? `${day.length} bài tập` : 'Ngày nghỉ'}
              >
                <span>{DAY_LABELS[index]}</span>
                <strong>{day.length || '–'}</strong>
                <small>{day.length ? 'bài' : 'nghỉ'}</small>
              </button>
            ))}
          </div>
          <p className="week-overview-note">{todayPlan.length ? `Hôm nay: ${todayPlan.slice(0, 2).map((item) => item.name).join(', ')}${todayPlan.length > 2 ? ` +${todayPlan.length - 2}` : ''}` : 'Hôm nay là ngày nghỉ. Bạn có thể thêm bài hoặc để cơ thể hồi phục.'}</p>
        </> : <div className="dashboard-empty week-overview-empty">
          <CalendarDays size={22} />
          <p>Chưa có lịch tập. Hãy tự thiết kế hoặc để FITBODY gợi ý lịch theo số ngày bạn muốn tập.</p>
          <button className="dashboard-panel-action" onClick={() => onOpenPlanner('week')}>Thiết kế lịch tuần<ArrowRight size={15} /></button>
        </div>}
      </article>

      <article className="dashboard-panel combo-overview-panel">
        <div className="dashboard-panel-heading">
          <div><div className="section-kicker">COMBO DỰNG SẴN</div><h2>Chọn nhanh theo mục tiêu</h2></div>
          <button className="dashboard-text-link" onClick={() => onOpenPlanner('combo')}>Xem tất cả <ArrowRight size={14} /></button>
        </div>
        <div className="combo-overview-list">
          {WORKOUT_COMBOS.slice(0, 4).map((combo) => (
            <button key={combo.id} type="button" className="combo-overview-item" onClick={() => onOpenPlanner('combo')}>
              <span className="combo-overview-icon"><Layers size={15} /></span>
              <span className="combo-overview-copy"><strong>{combo.name}</strong><small>{combo.exerciseNames.length} bài · ~{combo.minutes} phút</small></span>
              <ArrowRight size={14} />
            </button>
          ))}
        </div>
      </article>
    </section>

    <footer className="page-footer"><span>FITBODY <span className="footer-separator">·</span> Tập luyện theo cách của bạn</span><span><span className="footer-dot" /> Lưu tự động trên thiết bị và tài khoản</span></footer>
  </>;
}

export default Dashboard;
