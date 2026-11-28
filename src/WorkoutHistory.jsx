import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BarChart3, CheckCircle2, Clock3, Dumbbell, Play, RotateCcw, X } from 'lucide-react';

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

function getWeekStart(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() + 6) % 7));
}

function getSessionDate(session) {
  return new Date(session.completedAt || session.endedAt || session.startedAt);
}

function getStatus(session) {
  return session.status || 'completed';
}

function formatDuration(minutes = 0) {
  if (minutes < 60) return `${minutes} phút`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes ? `${hours} giờ ${remainingMinutes} phút` : `${hours} giờ`;
}

function formatDateTime(date) {
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function getWeeklyMinutes(sessions, now) {
  const weekStart = getWeekStart(now);
  const minutesByDay = Array(7).fill(0);
  sessions.forEach((session) => {
    if (getStatus(session) !== 'completed') return;
    const date = getSessionDate(session);
    if (Number.isNaN(date.getTime()) || date < weekStart || date > now) return;
    const dayIndex = (date.getDay() + 6) % 7;
    minutesByDay[dayIndex] += Number(session.durationMinutes) || 0;
  });
  return minutesByDay;
}

function WorkoutHistory({ history, activeSession, groups, onReplay, onContinue, onChooseExercises }) {
  const [period, setPeriod] = useState('all');
  const [muscle, setMuscle] = useState('Tất cả nhóm cơ');
  const [selectedSession, setSelectedSession] = useState(null);
  const [now, setNow] = useState(Date.now());
  const sessions = useMemo(() => [...history].sort((first, second) => getSessionDate(second) - getSessionDate(first)), [history]);
  const weeklyMinutes = getWeeklyMinutes(sessions, new Date(now));
  const maxDailyMinutes = Math.max(...weeklyMinutes, 1);
  const completedThisWeek = sessions.filter((session) => {
    const date = getSessionDate(session);
    return getStatus(session) === 'completed' && !Number.isNaN(date.getTime()) && date >= getWeekStart(new Date(now)) && date <= now;
  });
  const filteredSessions = sessions.filter((session) => {
    const date = getSessionDate(session);
    if (Number.isNaN(date.getTime())) return false;
    const dateFilter = period === 'week'
      ? date >= getWeekStart(new Date(now)) && date <= now
      : period === 'month'
        ? date.getFullYear() === new Date(now).getFullYear() && date.getMonth() === new Date(now).getMonth() && date <= now
        : true;
    const groupFilter = muscle === 'Tất cả nhóm cơ' || session.groups?.includes(muscle);
    return dateFilter && groupFilter;
  });

  useEffect(() => {
    if (!sessions.some((session) => getStatus(session) === 'in-progress')) return undefined;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [sessions]);

  function getDisplayedDuration(session) {
    if (getStatus(session) !== 'in-progress') return formatDuration(Number(session.durationMinutes) || 0);
    const startedAt = new Date(session.startedAt).getTime();
    return formatDuration(Math.max(0, Math.floor((now - startedAt) / 60000)));
  }

  function handleRepeat(session) {
    setSelectedSession(null);
    if (getStatus(session) === 'in-progress' && activeSession?.id === session.id) {
      onContinue();
      return;
    }
    if (session.exercises?.length) onReplay(session.exercises);
    else onChooseExercises();
  }

  const selectedStatus = selectedSession ? getStatus(selectedSession) : '';
  const selectedSessionIsActive = selectedStatus === 'in-progress' && activeSession?.id === selectedSession?.id;

  return <>
    <section className="history-intro">
      <div className="eyebrow"><BarChart3 size={14} /> NHẬT KÝ LUYỆN TẬP</div>
      <h1>Lịch sử <span>tập luyện</span></h1>
      <p>Xem lại tiến trình, lọc buổi tập và bắt đầu lại chỉ với một chạm.</p>
    </section>

    <section className="history-chart-panel">
      <div className="history-panel-heading">
        <div><div className="section-kicker">TIẾN ĐỘ TUẦN NÀY</div><h2>Thời gian tập mỗi ngày</h2></div>
        <div className="history-chart-summary"><strong>{weeklyMinutes.reduce((total, minutes) => total + minutes, 0)}</strong><span>phút</span></div>
      </div>
      <div className="history-chart" role="img" aria-label="Biểu đồ số phút tập mỗi ngày trong tuần này">
        {weeklyMinutes.map((minutes, index) => <div className="history-chart-day" key={WEEKDAYS[index]}>
          <span className="history-chart-value">{minutes || ''}</span>
          <div className="history-chart-track"><span style={{ height: `${minutes ? Math.max((minutes / maxDailyMinutes) * 100, 8) : 3}%` }} /></div>
          <span className="history-chart-label">{WEEKDAYS[index]}</span>
        </div>)}
      </div>
      <p className="history-chart-caption">{completedThisWeek.length} buổi hoàn thành trong tuần này</p>
    </section>

    <section className="history-list-panel">
      <div className="history-panel-heading">
        <div><div className="section-kicker">CÁC BUỔI ĐÃ GHI NHẬN</div><h2>Buổi tập của bạn</h2></div>
        <span className="history-count">{filteredSessions.length} buổi</span>
      </div>
      <div className="history-filters">
        <div className="history-period-filters" aria-label="Lọc theo thời gian">
          {[{ id: 'all', label: 'Tất cả' }, { id: 'week', label: 'Tuần này' }, { id: 'month', label: 'Tháng này' }].map((item) => <button key={item.id} className={period === item.id ? 'active' : ''} onClick={() => setPeriod(item.id)}>{item.label}</button>)}
        </div>
        <label className="history-muscle-filter"><span>Nhóm cơ</span><select value={muscle} onChange={(event) => setMuscle(event.target.value)} aria-label="Lọc theo nhóm cơ">
          <option>Tất cả nhóm cơ</option>
          {groups.map((group) => <option key={group}>{group}</option>)}
        </select></label>
      </div>

      {filteredSessions.length ? <div className="history-session-list">
        {filteredSessions.map((session) => {
          const status = getStatus(session);
          const statusLabel = status === 'in-progress' ? 'Đang tập' : status === 'incomplete' ? 'Làm dở' : 'Hoàn thành';
          const exerciseCount = session.exerciseCount || session.exercises?.length || 0;
          return <button className="history-session-row" key={session.id || `${session.startedAt}-${session.exerciseCount}`} onClick={() => setSelectedSession(session)}>
            <span className={`history-status-icon ${status}`}><Dumbbell size={17} /></span>
            <span className="history-session-main">
              <span className="history-session-title">{session.name || `${session.groups?.[0] || 'Buổi tập'} · ${exerciseCount} bài`}</span>
              <span className="history-session-meta">{formatDateTime(getSessionDate(session))} · {session.groups?.join(' · ') || 'Chưa ghi nhóm cơ'}</span>
            </span>
            <span className="history-session-stats"><strong>{getDisplayedDuration(session)}</strong><small>{exerciseCount} bài tập</small></span>
            <span className={`history-status-badge ${status}`}>{status === 'completed' && <CheckCircle2 size={12} />}{statusLabel}</span>
            <ArrowRight className="history-session-arrow" size={16} />
          </button>;
        })}
      </div> : <div className="history-empty">
        <Clock3 size={25} />
        <strong>{history.length ? 'Không có buổi tập phù hợp' : 'Chưa có lịch sử tập'}</strong>
        <span>{history.length ? 'Thử thay đổi bộ lọc thời gian hoặc nhóm cơ.' : 'Hoàn thành buổi tập đầu tiên để bắt đầu theo dõi tiến trình.'}</span>
        {!history.length && <button className="history-start-button" onClick={onChooseExercises}>Chọn bài tập<ArrowRight size={15} /></button>}
      </div>}
    </section>

    {selectedSession && <div className="exercise-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedSession(null); }}>
      <section className="exercise-modal history-detail-modal" role="dialog" aria-modal="true" aria-labelledby="history-detail-title">
        <button className="exercise-modal-close" onClick={() => setSelectedSession(null)} aria-label="Đóng chi tiết buổi tập"><X size={19} /></button>
        <div className="section-kicker">CHI TIẾT BUỔI TẬP</div>
        <h2 id="history-detail-title">{selectedSession.name || selectedSession.groups?.join(' · ') || 'Buổi tập'}</h2>
        <div className="history-detail-summary">
          <span>{formatDateTime(getSessionDate(selectedSession))}</span>
          <span><Clock3 size={14} />{getDisplayedDuration(selectedSession)}</span>
          <span><Dumbbell size={14} />{selectedSession.exerciseCount || selectedSession.exercises?.length || 0} bài</span>
          <span className={`history-status-badge ${selectedStatus}`}>{selectedStatus === 'in-progress' ? 'Đang tập' : selectedStatus === 'incomplete' ? 'Làm dở' : 'Hoàn thành'}</span>
        </div>
        <div className="history-detail-groups">{selectedSession.groups?.map((group) => <span key={group}>{group}</span>)}</div>
        <div className="history-detail-exercises">
          {selectedSession.exercises?.length ? selectedSession.exercises.map((exercise, index) => <div className="history-detail-exercise" key={`${exercise.name}-${index}`}>
            <span className="dashboard-exercise-number">{String(index + 1).padStart(2, '0')}</span>
            <span><strong>{exercise.name}</strong><small>{exercise.group || selectedSession.groups?.[0] || ''}</small></span>
            <span className="history-detail-exercise-meta">{exercise.sets || ''}{exercise.time ? ` · ${exercise.time}` : ''}</span>
          </div>) : <div className="history-empty-note">Buổi tập này không có danh sách bài tập chi tiết.</div>}
        </div>
        <button className="modal-save-button" onClick={() => handleRepeat(selectedSession)}>
          {selectedSessionIsActive ? <Play size={16} fill="currentColor" /> : <RotateCcw size={16} />}
          {selectedSessionIsActive ? 'Tiếp tục buổi tập' : 'Tập lại buổi này'}
        </button>
      </section>
    </div>}
  </>;
}

export default WorkoutHistory;
