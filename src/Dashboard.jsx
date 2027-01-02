import React, { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, Clock3, Dumbbell, Flame, Globe, Play, RotateCcw, Sparkles, Target, Trophy, Users, Zap } from 'lucide-react';
import { DAY_LABELS } from './plannerLogic.js';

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
  userName,
  onOpenFitWorld,
  showFitWorld = true,
  saved,
  stats,
  activeSession,
  weekPlan,
  todayIndex,
  progression,
  onStartWorkout,
  onResumeWorkout,
  onCancelWorkout,
  onChooseExercises,
  onOpenAchievements,
  onStartPlanDay,
}) {
  const [now, setNow] = useState(Date.now());
  const recentSession = stats.lastSession;
  const savedGroups = [...new Set(saved.map((exercise) => exercise.group).filter(Boolean))];
  const planDays = weekPlan?.days || [];
  const todayPlan = planDays[todayIndex] || [];
  const resumeItems = activeSession?.exercises
    || (todayPlan.length ? todayPlan : saved.length ? saved : recentSession?.exercises || []);
  const groups = activeSession?.groups
    || (saved.length ? savedGroups : recentSession?.groups || []);
  const weeklyGoal = stats.weeklyGoal || 4;
  const weeklyProgress = Math.min((stats.sessionsThisWeek / weeklyGoal) * 100, 100);
  const elapsedSeconds = activeSession ? Math.max(0, Math.floor((now - activeSession.startedAt) / 1000)) : 0;
  const elapsedLabel = `${Math.floor(elapsedSeconds / 60)}:${String(elapsedSeconds % 60).padStart(2, '0')}`;
  const todayPlanGroups = [...new Set(todayPlan.map((item) => item.group).filter(Boolean))];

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
    : todayPlan.length || saved.length
      ? 'Bắt đầu buổi tập'
      : recentSession?.exercises?.length
        ? 'Tập lại buổi gần nhất'
        : 'Tạo buổi tập';

  return <>
    <section className="home-welcome">
      <div className="home-welcome-copy">
        <div className="home-eyebrow"><Sparkles size={14} aria-hidden="true" /> FITBODY · FITWORLD</div>
        <h1>{userName ? <>Chào, <span>{userName}</span></> : <>Chào mừng đến <span>FitBody</span></>}</h1>
        <p>Chọn không gian phù hợp với bạn hôm nay.</p>
      </div>
      <div className="home-streak-pill"><span><Flame size={17} aria-hidden="true" /></span><strong>{stats.streak}</strong><small>ngày duy trì</small></div>
    </section>

    <section className="home-mode-grid" aria-label="Hai khu vực chính">
      <article className="home-mode-card home-mode-card-training">
        <div className="home-mode-orbit" aria-hidden="true" />
        <div className="home-mode-top"><span className="home-mode-icon"><Dumbbell size={22} aria-hidden="true" /></span><span className="home-mode-number">01</span></div>
        <div className="home-mode-copy">
          <span className="home-mode-kicker">FITBODY TRAINING</span>
          <h2>Tập luyện</h2>
          <p>Lên kế hoạch, tập cùng hướng dẫn và theo dõi tiến độ của bạn.</p>
        </div>
        <div className="home-mode-meta">
          <span><CalendarDays size={15} aria-hidden="true" /> {stats.sessionsThisWeek}/{weeklyGoal} buổi tuần này</span>
          <span><Clock3 size={15} aria-hidden="true" /> {stats.minutesThisWeek} phút</span>
        </div>
        <div className="home-mode-actions">
          <button type="button" className="home-mode-button" onClick={handlePrimaryAction}>
            {activeSession ? <Play size={16} fill="currentColor" aria-hidden="true" /> : saved.length || todayPlan.length ? <Play size={16} fill="currentColor" aria-hidden="true" /> : recentSession?.exercises?.length ? <RotateCcw size={16} aria-hidden="true" /> : <Dumbbell size={16} aria-hidden="true" />}
            {primaryLabel}<ArrowRight size={16} aria-hidden="true" />
          </button>
          {activeSession && <button type="button" className="home-mode-cancel" onClick={onCancelWorkout}>Hủy buổi tập</button>}
        </div>
      </article>

      {showFitWorld && <article className="home-mode-card home-mode-card-world">
        <div className="home-mode-orbit" aria-hidden="true" />
        <div className="home-mode-top"><span className="home-mode-icon"><Globe size={22} aria-hidden="true" /></span><span className="home-mode-number">02</span></div>
        <div className="home-mode-copy">
          <span className="home-mode-kicker">FITWORLD · SOCIAL WORLD</span>
          <h2>Khám phá FitWorld</h2>
          <p>Gặp gỡ bạn bè, tùy chỉnh nhân vật và cùng chơi trong thế giới 3D.</p>
        </div>
        <div className="home-mode-meta">
          <span><Users size={15} aria-hidden="true" /> Cộng đồng & bạn bè</span>
          <span><Zap size={15} aria-hidden="true" /> Trò chơi & hoạt động</span>
        </div>
        <div className="home-mode-actions">
          <button type="button" className="home-mode-button" onClick={onOpenFitWorld}>
            <Globe size={16} aria-hidden="true" />Vào FitWorld<ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </article>}
    </section>

    <section className="home-progress-grid" aria-label="Tiến độ của bạn">
      <article className="home-progress-card">
        <div className="home-progress-heading"><span className="home-progress-icon home-progress-icon-goal"><Target size={18} aria-hidden="true" /></span><div><span>MỤC TIÊU TUẦN</span><strong>{stats.sessionsThisWeek}<small> / {weeklyGoal} buổi</small></strong></div></div>
        <div className="home-progress-track" role="progressbar" aria-label="Tiến độ mục tiêu tuần" aria-valuemin={0} aria-valuemax={weeklyGoal} aria-valuenow={Math.min(stats.sessionsThisWeek, weeklyGoal)}><span style={{ width: `${weeklyProgress}%` }} /></div>
        <p>{stats.sessionsThisWeek >= weeklyGoal ? 'Bạn đã đạt mục tiêu tuần!' : `Còn ${weeklyGoal - stats.sessionsThisWeek} buổi để đạt mục tiêu.`}</p>
      </article>
      <article className="home-progress-card home-level-card">
        <div className="home-progress-heading"><span className="home-progress-icon home-progress-icon-level"><Zap size={18} fill="currentColor" aria-hidden="true" /></span><div><span>HÀNH TRÌNH CỦA BẠN</span><strong>Cấp {progression.level}<small> · {progression.totalXp.toLocaleString('vi-VN')} XP</small></strong></div></div>
        <div className="home-progress-track" role="progressbar" aria-label="Tiến độ lên cấp tiếp theo" aria-valuemin={0} aria-valuemax={progression.xpForNextLevel} aria-valuenow={progression.xpIntoLevel}><span style={{ width: `${progression.levelProgress}%` }} /></div>
        <div className="home-level-bottom"><small>Còn {progression.xpRemaining} XP lên cấp tiếp theo</small><button type="button" onClick={onOpenAchievements}><Trophy size={14} aria-hidden="true" /> {progression.unlockedCount} thành tích <ArrowRight size={14} aria-hidden="true" /></button></div>
      </article>
    </section>

    <section className="home-stat-grid" aria-label="Thống kê tuần này">
      <article className="home-stat-card"><span className="home-stat-icon is-blue"><Dumbbell size={17} aria-hidden="true" /></span><div><span>BUỔI TẬP</span><strong>{stats.sessionsThisWeek}<small> / {weeklyGoal}</small></strong></div></article>
      <article className="home-stat-card"><span className="home-stat-icon is-violet"><Clock3 size={17} aria-hidden="true" /></span><div><span>THỜI GIAN TẬP</span><strong>{stats.minutesThisWeek}<small> phút</small></strong></div></article>
      <article className="home-stat-card"><span className="home-stat-icon is-amber"><Flame size={17} aria-hidden="true" /></span><div><span>CHUỖI DUY TRÌ</span><strong>{stats.streak}<small> ngày</small></strong></div></article>
    </section>

    <section className="home-detail-grid">
      <article className="home-panel">
        <div className="home-panel-heading"><div><span>TIẾP NỐI NHANH</span><h2>{activeSession ? 'Buổi tập đang diễn ra' : saved.length ? 'Bài tập đã lưu' : recentSession ? 'Buổi tập gần nhất' : 'Bắt đầu kế hoạch của bạn'}</h2></div>{resumeItems.length > 0 && <span className="home-count">{resumeItems.length} bài</span>}</div>
        {resumeItems.length ? <>
          <div className="home-exercise-list">{resumeItems.slice(0, 4).map((exercise, index) => <div className="home-exercise-row" key={`${exercise.name}-${index}`}><span className="home-exercise-number">{String(index + 1).padStart(2, '0')}</span><span className="home-exercise-copy"><strong>{exercise.name}</strong><small>{exercise.group || 'Bài tập'}</small></span><span className="home-exercise-time">{exercise.time || ''}</span></div>)}</div>
          {activeSession && <p className="home-session-time">Thời gian buổi tập: {elapsedLabel}</p>}
          <button type="button" className="home-panel-action" onClick={handlePrimaryAction}>{activeSession ? 'Tiếp tục buổi tập' : saved.length ? 'Bắt đầu danh sách này' : todayPlan.length ? `Bắt đầu lịch ${DAY_LABELS[todayIndex]}` : 'Tập lại buổi này'}<ArrowRight size={15} aria-hidden="true" /></button>
        </> : <div className="home-empty"><Dumbbell size={21} aria-hidden="true" /><p>Chọn bài tập để tạo kế hoạch đầu tiên.</p><button type="button" className="home-panel-action" onClick={onChooseExercises}>Chọn bài tập<ArrowRight size={15} aria-hidden="true" /></button></div>}
      </article>
      <article className="home-panel">
        <div className="home-panel-heading"><div><span>HOẠT ĐỘNG GẦN ĐÂY</span><h2>Buổi tập gần nhất</h2></div><span className="home-panel-icon"><Clock3 size={17} aria-hidden="true" /></span></div>
        {recentSession ? <div className="home-recent-card"><strong>{formatSessionDate(recentSession.completedAt)}</strong><div className="home-recent-metrics"><span><Dumbbell size={14} aria-hidden="true" />{recentSession.exerciseCount || recentSession.exercises?.length || 0} bài</span><span><Clock3 size={14} aria-hidden="true" />{formatDuration(recentSession.durationMinutes)}</span></div><div className="home-tags">{recentSession.groups?.length ? recentSession.groups.map((group) => <span key={group}>{group}</span>) : <span>Chưa ghi nhận nhóm cơ</span>}</div></div> : <div className="home-empty home-recent-empty"><p>Chưa có buổi tập nào được ghi nhận.</p><small>Hoàn thành buổi đầu để theo dõi tiến độ tại đây.</small></div>}
      </article>
    </section>

    <footer className="page-footer"><span>FITBODY <span className="footer-separator">·</span> Tập luyện &amp; kết nối</span><span><span className="footer-dot" /> Lưu tự động trên thiết bị và tài khoản</span></footer>
  </>;
}

export default Dashboard;