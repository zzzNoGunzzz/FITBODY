import React, { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowDown, ArrowLeft, ArrowRight, BarChart3, Bell, Check, ChevronDown, ChevronRight, Clock3, Dumbbell, ExternalLink, Flame, Home, Plus, Search, Settings, Sparkles, Target, Timer, X, Youtube } from 'lucide-react';

const GROUPS = [
  { id: 'chest', label: 'Ngực', en: 'CHEST', x: 50, y: 28, side: 'front', icon: '◉', exercises: [
    { name: 'Chống đẩy cơ bản', detail: 'Ngực · Vai · Tay sau', level: 'Cơ bản', sets: '3 hiệp × 10–15 lần', equipment: 'Không cần dụng cụ', time: '8 phút' },
    { name: 'Chống đẩy rộng tay', detail: 'Ngực ngoài · Vai', level: 'Cơ bản', sets: '3 hiệp × 8–12 lần', equipment: 'Không cần dụng cụ', time: '7 phút' },
    { name: 'Chống đẩy dốc lên', detail: 'Ngực dưới · Tay sau', level: 'Dễ', sets: '3 hiệp × 12 lần', equipment: 'Ghế hoặc bục thấp', time: '6 phút' },
  ] },
  { id: 'shoulders', label: 'Vai', en: 'SHOULDERS', x: 38, y: 18, side: 'front', icon: '✳', exercises: [
    { name: 'Pike push-up', detail: 'Vai · Tay sau', level: 'Trung bình', sets: '3 hiệp × 6–10 lần', equipment: 'Không cần dụng cụ', time: '8 phút' },
    { name: 'Nâng tay ngang', detail: 'Vai giữa', level: 'Cơ bản', sets: '3 hiệp × 12–15 lần', equipment: 'Chai nước (tùy chọn)', time: '6 phút' },
    { name: 'Chạm vai plank', detail: 'Vai · Core', level: 'Cơ bản', sets: '3 hiệp × 20 lần', equipment: 'Không cần dụng cụ', time: '5 phút' },
  ] },
  { id: 'arms', label: 'Tay', en: 'ARMS', x: 31, y: 29, side: 'front', icon: '↗', exercises: [
    { name: 'Dip với ghế', detail: 'Tay sau · Vai', level: 'Cơ bản', sets: '3 hiệp × 10–12 lần', equipment: 'Ghế chắc chắn', time: '7 phút' },
    { name: 'Curl tay với chai nước', detail: 'Tay trước', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Chai nước', time: '6 phút' },
    { name: 'Chống đẩy kim cương', detail: 'Tay sau · Ngực', level: 'Trung bình', sets: '3 hiệp × 6–10 lần', equipment: 'Không cần dụng cụ', time: '8 phút' },
  ] },
  { id: 'core', label: 'Bụng & Core', en: 'CORE', x: 50, y: 35, side: 'front', icon: '▦', exercises: [
    { name: 'Plank cơ bản', detail: 'Bụng · Core toàn thân', level: 'Cơ bản', sets: '3 hiệp × 30–45 giây', equipment: 'Không cần dụng cụ', time: '5 phút' },
    { name: 'Gập bụng', detail: 'Cơ bụng trên', level: 'Cơ bản', sets: '3 hiệp × 15 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút' },
    { name: 'Dead bug', detail: 'Core sâu · Lưng dưới', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '7 phút' },
  ] },
  { id: 'legs', label: 'Chân', en: 'LEGS', x: 43, y: 61, side: 'front', icon: '⌁', exercises: [
    { name: 'Squat cơ bản', detail: 'Đùi trước · Mông', level: 'Cơ bản', sets: '3 hiệp × 12–15 lần', equipment: 'Không cần dụng cụ', time: '8 phút' },
    { name: 'Lunge tại chỗ', detail: 'Đùi · Mông · Thăng bằng', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '8 phút' },
    { name: 'Glute bridge', detail: 'Mông · Đùi sau', level: 'Cơ bản', sets: '3 hiệp × 15 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút' },
  ] },
  { id: 'back', label: 'Lưng', en: 'BACK', x: 50, y: 34, side: 'back', icon: '↔', exercises: [
    { name: 'Superman hold', detail: 'Lưng dưới · Mông', level: 'Cơ bản', sets: '3 hiệp × 20–30 giây', equipment: 'Thảm tập (tùy chọn)', time: '6 phút' },
    { name: 'Bird dog', detail: 'Lưng · Core · Thăng bằng', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '7 phút' },
    { name: 'Reverse snow angel', detail: 'Lưng trên · Vai sau', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Không cần dụng cụ', time: '6 phút' },
  ] },
];

const NAV = [
  { label: 'Tổng quan', icon: Home },
  { label: 'Chọn bài tập', icon: Dumbbell },
  { label: 'Lịch sử tập', icon: BarChart3 },
];

const EXERCISE_DESCRIPTIONS = {
  'Chống đẩy cơ bản': 'Hạ thân người bằng cách gập khuỷu tay, sau đó đẩy lên trở lại. Giữ cơ thể thành một đường thẳng và siết bụng trong suốt động tác.',
  'Chống đẩy rộng tay': 'Thực hiện chống đẩy với hai tay đặt rộng hơn vai. Hạ ngực có kiểm soát và tránh để khuỷu tay mở quá rộng.',
  'Chống đẩy dốc lên': 'Đặt hai tay lên ghế hoặc bục chắc chắn, giữ thân người thẳng rồi hạ ngực về phía điểm tựa trước khi đẩy lên.',
  'Pike push-up': 'Bắt đầu ở tư thế chữ V ngược, gập khuỷu tay để đưa đầu về gần sàn rồi đẩy người trở lại. Giữ hông cao và chuyển động có kiểm soát.',
  'Nâng tay ngang': 'Đứng thẳng, nâng hai tay sang ngang đến ngang vai rồi từ từ hạ xuống. Có thể dùng chai nước nhẹ và tránh nhún vai.',
  'Chạm vai plank': 'Ở tư thế plank cao, lần lượt chạm tay vào vai đối diện. Siết bụng và hạn chế xoay hông khi đổi bên.',
  'Dip với ghế': 'Chống tay lên ghế chắc chắn phía sau, gập khuỷu tay để hạ người rồi đẩy lên. Giữ vai ổn định và không hạ quá sâu.',
  'Curl tay với chai nước': 'Giữ khuỷu tay sát thân, cuốn chai nước về phía vai rồi hạ xuống chậm rãi mà không đung đưa người.',
  'Chống đẩy kim cương': 'Đặt hai tay gần nhau dưới ngực, tạo hình kim cương bằng ngón cái và ngón trỏ. Hạ người có kiểm soát rồi đẩy lên.',
  'Plank cơ bản': 'Chống cẳng tay và mũi chân, giữ thân người thẳng, siết bụng và mông. Dừng lại nếu lưng dưới bị võng hoặc đau.',
  'Gập bụng': 'Nằm ngửa, gập gối và nâng nhẹ vai khỏi sàn bằng cơ bụng. Không kéo cổ và hạ người xuống từ từ.',
  'Dead bug': 'Nằm ngửa, giữ lưng dưới áp nhẹ xuống sàn rồi duỗi tay và chân đối diện. Trở về tư thế ban đầu và đổi bên.',
  'Squat cơ bản': 'Đứng rộng bằng vai, đẩy hông ra sau và gập gối để hạ người. Giữ ngực mở, đầu gối hướng cùng chiều mũi chân rồi đứng lên.',
  'Lunge tại chỗ': 'Bước một chân lên trước, hạ hông đến khi hai gối gập thoải mái rồi đẩy về vị trí ban đầu. Giữ thân người vững và đổi bên.',
  'Glute bridge': 'Nằm ngửa co gối, siết mông để nâng hông đến khi thân người thẳng từ vai đến gối, sau đó hạ xuống có kiểm soát.',
  'Superman hold': 'Nằm sấp, siết cơ lưng và mông để nâng nhẹ tay cùng chân khỏi sàn. Giữ cổ trung lập, không cố ưỡn quá mức.',
  'Bird dog': 'Ở tư thế bốn điểm, duỗi tay và chân đối diện trong khi giữ lưng và hông ổn định. Trở về chậm rồi đổi bên.',
  'Reverse snow angel': 'Nằm sấp, nâng nhẹ tay khỏi sàn và quét tay từ cạnh hông lên qua đầu rồi trở lại. Giữ vai thư giãn và chuyển động chậm.',
};

function BodyFigure({ side, selected, onSelect }) {
  const visible = GROUPS.filter((group) => group.side === side || group.id === 'arms' && side === 'back');
  return <div className={`body-figure ${side}`}>
    <svg viewBox="0 0 220 380" role="img" aria-label={side === 'front' ? 'Hình cơ thể nhìn từ trước' : 'Hình cơ thể nhìn từ sau'}>
      <g className="body-shape">
        <circle cx="110" cy="29" r="21" />
        <path d="M98 45 L98 59 Q91 59 82 64 Q77 67 80 76 L84 91 L81 127 Q81 138 89 146 L85 176 Q84 184 93 186 Q102 188 105 179 L110 151 L115 179 Q118 188 127 186 Q136 184 135 176 L131 146 Q139 138 139 127 L136 91 L140 76 Q143 67 138 64 Q129 59 122 59 L122 45Z" />
        <path d="M82 64 Q75 65 71 74 L55 105 Q51 113 57 118 Q63 122 68 114 L80 91 L76 125 Q75 134 81 140 L81 158 Q81 166 88 166 Q95 166 95 158 L94 130 L97 79 Q92 69 82 64Z" />
        <path d="M138 64 Q145 65 149 74 L165 105 Q169 113 163 118 Q157 122 152 114 L140 91 L144 125 Q145 134 139 140 L139 158 Q139 166 132 166 Q125 166 125 158 L126 130 L123 79 Q128 69 138 64Z" />
        <path d="M89 178 Q100 182 110 181 L106 241 Q105 253 101 269 L97 333 Q96 346 87 346 Q78 346 79 334 L83 269 Q84 253 85 241 L82 186Z" />
        <path d="M110 181 Q120 182 131 178 L138 186 L135 241 Q136 253 137 269 L141 334 Q142 346 133 346 Q124 346 123 333 L119 269 Q115 253 114 241Z" />
      </g>
      {visible.map((group) => <g key={group.id} onClick={() => onSelect(group.id)} className={`muscle-zone ${selected === group.id ? 'active' : ''}`} role="button" tabIndex="0" aria-label={`Chọn nhóm cơ ${group.label}`} onKeyDown={(event) => event.key === 'Enter' && onSelect(group.id)}>
        <circle cx={220 * group.x / 100} cy={380 * group.y / 100} r={group.id === 'arms' ? 16 : group.id === 'legs' ? 20 : group.id === 'shoulders' ? 18 : group.id === 'back' ? 19 : 17} />
      </g>)}
    </svg>
    {visible.map((group) => <button key={group.id} className={`body-hotspot ${selected === group.id ? 'active' : ''}`} style={{ left: `${group.x}%`, top: `${group.y}%` }} onClick={() => onSelect(group.id)} title={group.label}><span /></button>)}
  </div>;
}

function App() {
  const [selectedId, setSelectedId] = useState('chest');
  const [side, setSide] = useState('front');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('fitbody-workout') || '[]'));
  const [toast, setToast] = useState('');
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [activeNav, setActiveNav] = useState('Chọn bài tập');
  const [filter, setFilter] = useState('Tất cả');
  const selectedGroup = GROUPS.find((group) => group.id === selectedId) || GROUPS[0];
  const exercises = useMemo(() => selectedGroup.exercises.filter((exercise) => {
    const matchesText = `${exercise.name} ${exercise.detail} ${exercise.equipment}`.toLowerCase().includes(query.toLowerCase());
    const matchesLevel = filter === 'Tất cả' || exercise.level === filter;
    return matchesText && matchesLevel;
  }), [selectedGroup, query, filter]);

  useEffect(() => { localStorage.setItem('fitbody-workout', JSON.stringify(saved)); }, [saved]);
  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 2400); return () => clearTimeout(timer); }, [toast]);
  useEffect(() => {
    if (!selectedExercise) return undefined;
    function closeOnEscape(event) {
      if (event.key === 'Escape') setSelectedExercise(null);
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [selectedExercise]);

  function toggleSave(exercise) {
    const exists = saved.some((item) => item.name === exercise.name);
    setSaved(exists ? saved.filter((item) => item.name !== exercise.name) : [...saved, { ...exercise, group: selectedGroup.label }]);
    setToast(exists ? 'Đã xóa khỏi danh sách tập' : 'Đã thêm vào danh sách tập');
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Dumbbell size={21} strokeWidth={2.8} /></div><span>FITBODY</span><button className="collapse-btn" aria-label="Thu gọn menu"><ArrowLeft size={16} /></button></div>
      <div className="side-caption">KHÔNG GIAN TẬP LUYỆN</div>
      <nav className="main-nav">{NAV.map(({ label, icon: Icon }) => <button key={label} onClick={() => { setActiveNav(label); if (label !== 'Chọn bài tập') setToast(label === 'Tổng quan' ? 'Bảng tổng quan sẽ sớm có mặt' : `Bạn có ${saved.length} bài tập đã lưu`); }} className={`nav-item ${activeNav === label ? 'selected' : ''}`}><Icon size={18} /><span>{label}</span>{label === 'Chọn bài tập' && <ChevronRight className="nav-arrow" size={17} />}</button>)}</nav>
      <div className="sidebar-spacer" />
      <div className="weekly-card"><div className="weekly-top"><span>Tuần này</span><span className="week-dots"><i /><i /><i /><i /><i /><i /><i /></span></div><div className="weekly-number">{saved.length}<span> bài tập đã lưu</span></div><div className="weekly-track"><span style={{ width: `${Math.min(saved.length * 12, 100)}%` }} /></div><div className="weekly-note"><Flame size={13} /> Bắt đầu xây dựng thói quen!</div></div>
      <button className="profile"><div className="avatar">B</div><div><strong>Buổi tập của bạn</strong><small>Chế độ cá nhân</small></div><ChevronDown size={16} /></button>
      <button className="settings-link"><Settings size={16} /> Cài đặt</button>
    </aside>

    <main className="main-area">
      <header className="topbar"><div className="breadcrumbs">Tập luyện <ChevronRight size={14} /> <span>Chọn bài tập</span></div><div className="top-actions"><div className="today-pill"><span className="live-dot" /> HÔM NAY <strong>{new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit' }).format(new Date())}</strong></div><button className="icon-button" aria-label="Thông báo"><Bell size={18} /><i /></button><div className="top-avatar">B</div></div></header>
      <div className="page-content">
        <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={14} /> KHỞI ĐẦU BUỔI TẬP</div><h1>Chọn nhóm cơ <span>hôm nay</span></h1><p>Chạm vào vùng cơ thể để khám phá các bài tập phù hợp với bạn.</p></div><div className="streak-badge"><div className="streak-icon"><Flame size={20} fill="currentColor" /></div><div><strong>Ngày mới, năng lượng mới</strong><small>Mỗi lần tập là một bước tiến.</small></div></div></section>

        <section className="workout-layout">
          <div className="anatomy-panel panel">
            <div className="panel-heading"><div><div className="section-kicker">BẢN ĐỒ CƠ THỂ</div><h2>Chọn vùng muốn tập</h2></div><div className="side-switch"><button className={side === 'front' ? 'active' : ''} onClick={() => setSide('front')}>Mặt trước</button><button className={side === 'back' ? 'active' : ''} onClick={() => setSide('back')}>Mặt sau</button></div></div>
            <div className="anatomy-content"><div className="figure-wrap"><div className="figure-label">{side === 'front' ? 'MẶT TRƯỚC' : 'MẶT SAU'}</div><BodyFigure side={side} selected={selectedId} onSelect={setSelectedId} /><div className="figure-hint"><span className="hint-dot" /> Chọn một vùng cơ thể</div></div><div className="muscle-list">{GROUPS.map((group) => <button key={group.id} className={`muscle-item ${selectedId === group.id ? 'active' : ''}`} onClick={() => setSelectedId(group.id)}><span className="muscle-icon">{group.icon}</span><span className="muscle-copy"><strong>{group.label}</strong><small>{group.en}</small></span><ChevronRight size={16} /></button>)}</div></div>
            <div className="anatomy-footer"><div className="info-icon"><Activity size={17} /></div><span>Chọn một nhóm cơ để xem bài tập gợi ý dành cho bạn.</span></div>
          </div>

          <section className="suggestions-panel panel"><div className="suggestion-head"><div><div className="section-kicker">GỢI Ý CHO BẠN</div><h2>{selectedGroup.label}<span className="exercise-count">{exercises.length} bài</span></h2></div><div className="target-icon"><Target size={19} /></div></div><p className="suggestion-subtitle">Bài tập tại nhà · Không cần phòng gym</p>
            <div className="suggestion-controls"><label className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm bài tập..." /><kbd>⌘ K</kbd></label><select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Lọc theo độ khó"><option>Tất cả</option><option>Cơ bản</option><option>Dễ</option><option>Trung bình</option></select></div>
            <div className="exercise-list">{exercises.length ? exercises.map((exercise, index) => { const isSaved = saved.some((item) => item.name === exercise.name); return <article className="exercise-card" key={exercise.name}><div className="exercise-index">0{index + 1}</div><button className="exercise-details-button" onClick={() => setSelectedExercise({ ...exercise, group: selectedGroup.label })} aria-label={`Xem chi tiết bài ${exercise.name}`}><div className="exercise-body"><div className="exercise-title-row"><h3>{exercise.name}</h3><span className={`level level-${exercise.level === 'Trung bình' ? 'mid' : 'easy'}`}>{exercise.level}</span></div><p>{exercise.detail}</p><div className="exercise-meta"><span><Dumbbell size={13} />{exercise.sets}</span><span><Clock3 size={13} />{exercise.time}</span></div><div className="equipment-label">{exercise.equipment}</div></div></button><button className={`add-exercise ${isSaved ? 'added' : ''}`} onClick={() => toggleSave(exercise)} aria-label={isSaved ? 'Xóa khỏi danh sách tập' : 'Thêm vào danh sách tập'}>{isSaved ? <Check size={17} /> : <Plus size={18} />}</button></article>; }) : <div className="empty-state"><Search size={23} /><strong>Chưa tìm thấy bài tập</strong><span>Thử từ khóa khác hoặc đổi bộ lọc nhé.</span></div>}</div>
            <button className="see-all" onClick={() => setToast(`Đang hiển thị gợi ý cho nhóm cơ ${selectedGroup.label}`)}>Khám phá nhóm cơ {selectedGroup.label}<ArrowRight size={16} /></button>
          </section>
        </section>

        <section className="bottom-row"><div className="saved-panel panel"><div className="saved-title"><div className="saved-icon"><Dumbbell size={16} /></div><div><h3>Danh sách tập của bạn</h3><p>Các bài tập bạn đã chọn cho buổi tập</p></div><span className="saved-count">{saved.length}</span></div>{saved.length ? <div className="saved-chips">{saved.slice(0, 4).map((item) => <span key={item.name}>{item.name}<button onClick={() => toggleSave(item)} aria-label={`Xóa ${item.name}`}><X size={12} /></button></span>)}{saved.length > 4 && <span className="more-chip">+{saved.length - 4} bài khác</span>}</div> : <div className="saved-empty">Nhấn <span className="plus-inline"><Plus size={12} /></span> ở bài tập gợi ý để thêm vào danh sách.</div>}</div><div className="session-card"><div className="session-symbol"><Timer size={19} /></div><div className="session-copy"><strong>Sẵn sàng bắt đầu?</strong><span>{saved.length ? `${saved.length} bài tập đã được chọn` : 'Chọn bài tập để lên kế hoạch buổi tập'}</span></div><button onClick={() => setToast(saved.length ? 'Bộ đếm giờ buổi tập sẽ sớm có mặt!' : 'Hãy thêm ít nhất một bài tập trước nhé')}>Tạo buổi tập <ArrowRight size={15} /></button></div></section>
        <footer className="page-footer"><span>FITBODY <span className="footer-separator">·</span> Tập luyện theo cách của bạn</span><span><span className="footer-dot" /> Lưu tự động trên thiết bị</span></footer>
      </div>
    </main>
    {selectedExercise && <div className="exercise-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedExercise(null); }}>
      <section className="exercise-modal" role="dialog" aria-modal="true" aria-labelledby="exercise-modal-title">
        <button className="exercise-modal-close" onClick={() => setSelectedExercise(null)} aria-label="Đóng chi tiết bài tập"><X size={19} /></button>
        <div className="section-kicker">CHI TIẾT BÀI TẬP · {selectedExercise.group.toUpperCase()}</div>
        <h2 id="exercise-modal-title">{selectedExercise.name}</h2>
        <div className="exercise-modal-meta"><span><Dumbbell size={14} />{selectedExercise.sets}</span><span><Clock3 size={14} />{selectedExercise.time}</span><span>{selectedExercise.level}</span></div>
        <div className="exercise-modal-section"><h3>Mô tả bài tập</h3><p>{EXERCISE_DESCRIPTIONS[selectedExercise.name]}</p></div>
        <div className="exercise-modal-section"><h3>Nhóm cơ tác động</h3><div className="muscle-tags">{selectedExercise.detail.split(' · ').map((muscle) => <span key={muscle}>{muscle}</span>)}</div></div>
        <div className="exercise-modal-section"><h3>Dụng cụ</h3><p>{selectedExercise.equipment}</p></div>
        <div className="exercise-modal-section video-guides"><h3><Youtube size={17} /> Video hướng dẫn trên YouTube</h3><div className="video-guide-links">
          {[{ label: 'Hướng dẫn tiếng Việt', query: `${selectedExercise.name} hướng dẫn tập đúng kỹ thuật` }, { label: 'Video hướng dẫn kỹ thuật', query: `${selectedExercise.name} exercise tutorial proper form` }].map(({ label, query: videoQuery }) => <a key={label} href={`https://www.youtube.com/results?search_query=${encodeURIComponent(videoQuery)}`} target="_blank" rel="noreferrer"><span className="video-play">▶</span><span>{label}<small>Mở kết quả video trên YouTube</small></span><ExternalLink size={15} /></a>)}
        </div></div>
        <button className="modal-save-button" onClick={() => toggleSave(selectedExercise)}>{saved.some((item) => item.name === selectedExercise.name) ? <Check size={16} /> : <Plus size={16} />}{saved.some((item) => item.name === selectedExercise.name) ? 'Đã thêm vào danh sách tập' : 'Thêm vào danh sách tập'}</button>
      </section>
    </div>}
    {toast && <div className="toast"><Check size={16} />{toast}</div>}
  </div>;
}

export default App;
