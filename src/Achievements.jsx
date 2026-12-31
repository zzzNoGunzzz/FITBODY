import React from 'react';
import { ArrowRight, Award, CalendarDays, Clock3, Flame, Medal, Sparkles, Target, Trophy, Zap } from 'lucide-react';

const ACHIEVEMENT_ICONS = {
  sparkles: Sparkles,
  calendar: CalendarDays,
  flame: Flame,
  clock: Clock3,
  medal: Medal,
  trophy: Trophy,
};

function MetricCard({ icon: Icon, label, value, detail, tone }) {
  return <article className={`progression-metric tone-${tone}`}>
    <span className="progression-metric-icon"><Icon size={18} aria-hidden="true" /></span>
    <span className="progression-metric-label">{label}</span>
    <strong>{value}</strong>
    <small>{detail}</small>
  </article>;
}

function AchievementCard({ achievement }) {
  const Icon = ACHIEVEMENT_ICONS[achievement.icon] || Award;
  const percent = Math.min((achievement.progress / achievement.target) * 100, 100);

  return <article className={`achievement-card tone-${achievement.color} ${achievement.unlocked ? 'is-unlocked' : ''}`}>
    <div className="achievement-card-top">
      <span className="achievement-icon"><Icon size={20} aria-hidden="true" /></span>
      <span className={`achievement-status ${achievement.unlocked ? 'is-unlocked' : ''}`}>
        {achievement.unlocked ? 'Đã mở khóa' : 'Đang tiến tới'}
      </span>
    </div>
    <h3>{achievement.title}</h3>
    <p>{achievement.description}</p>
    <div className="achievement-progress-meta">
      <span>Tiến độ</span>
      <strong>{achievement.progress}/{achievement.target}</strong>
    </div>
    <div
      className="achievement-track"
      role="progressbar"
      aria-label={`Tiến độ ${achievement.title}`}
      aria-valuemin={0}
      aria-valuemax={achievement.target}
      aria-valuenow={achievement.progress}
    >
      <span style={{ width: `${percent}%` }} />
    </div>
  </article>;
}

export default function Achievements({ progression, userName, onStartWorkout }) {
  const firstName = userName?.trim().split(/\s+/)[0];

  return <section className="progression-page">
    <header className="progression-page-header">
      <div className="section-kicker"><Trophy size={14} aria-hidden="true" /> HÀNH TRÌNH CỦA BẠN</div>
      <h1>Thành tích &amp; tiến độ</h1>
      <p>Mọi cột mốc được tính từ buổi tập đã hoàn thành và lưu trong lịch sử của bạn.</p>
    </header>

    <section className="progression-level-card" aria-label="Cấp độ hiện tại">
      <div className="progression-avatar" aria-hidden="true">{firstName?.charAt(0).toUpperCase() || 'F'}</div>
      <div className="progression-level-copy">
        <span className="progression-level-kicker">{firstName ? `${firstName} ·` : ''} HÀNH TRÌNH RÈN LUYỆN</span>
        <h2>Cấp {progression.level}</h2>
        <p>{progression.totalXp.toLocaleString('vi-VN')} XP tích lũy <span>·</span> {progression.unlockedCount}/{progression.achievements.length} cột mốc</p>
        <div
          className="progression-level-track"
          role="progressbar"
          aria-label="Tiến độ lên cấp tiếp theo"
          aria-valuemin={0}
          aria-valuemax={progression.xpForNextLevel}
          aria-valuenow={progression.xpIntoLevel}
        >
          <span style={{ width: `${progression.levelProgress}%` }} />
        </div>
        <small>Còn {progression.xpRemaining} XP để lên cấp tiếp theo</small>
      </div>
      <div className="progression-level-emblem"><Zap size={25} fill="currentColor" aria-hidden="true" /><span>LVL</span></div>
    </section>

    <section className="progression-metrics" aria-label="Thống kê hành trình">
      <MetricCard icon={Target} label="BUỔI HOÀN THÀNH" value={progression.completedSessions} detail="Ghi nhận trong lịch sử" tone="blue" />
      <MetricCard icon={Clock3} label="THỜI GIAN TẬP" value={`${progression.totalMinutes} phút`} detail="Tổng thời lượng đã lưu" tone="purple" />
      <MetricCard icon={Flame} label="CHUỖI TỐT NHẤT" value={`${progression.bestStreak} ngày`} detail="Ngày tập liên tiếp" tone="orange" />
    </section>

    <div className="achievement-section-heading">
      <div><div className="section-kicker"><Medal size={14} aria-hidden="true" /> CỘT MỐC THỰC TẾ</div><h2>Thành tích của bạn</h2></div>
      <span>{progression.unlockedCount} đã mở khóa</span>
    </div>

    {!progression.completedSessions && <div className="achievement-empty">
      <span><Target size={21} aria-hidden="true" /></span>
      <div><strong>Cột mốc đầu tiên đang chờ bạn</strong><p>Hoàn thành một buổi tập để bắt đầu tích lũy XP và mở khóa thành tích.</p></div>
      <button type="button" onClick={onStartWorkout}>Chọn bài tập <ArrowRight size={15} aria-hidden="true" /></button>
    </div>}

    <div className="achievement-grid">
      {progression.achievements.map((achievement) => <AchievementCard key={achievement.id} achievement={achievement} />)}
    </div>
  </section>;
}

