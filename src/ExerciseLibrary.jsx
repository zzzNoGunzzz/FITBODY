import React, { useMemo, useState } from 'react';
import {
  Activity,
  CalendarPlus,
  Check,
  Clock3,
  Dumbbell,
  Flower2,
  Layers,
  Search,
  SlidersHorizontal,
  Sparkles,
  Target,
} from 'lucide-react';
import { formatExerciseSets, getExercisePlan } from './workoutLogic.js';
import { getExerciseAiSupport } from './exerciseSessions.js';
import { DAY_LABELS, buildComboExercises, countComboSets, getComboGroupNames, getTodayDayIndex } from './plannerLogic.js';

export const LEVEL_OPTIONS = ['Tất cả', 'Cơ bản', 'Dễ', 'Trung bình'];

export const COMBO_ICONS = {
  spark: Sparkles,
  flame: Dumbbell,
  mountain: Layers,
  shield: Target,
  feather: Sparkles,
  zap: Dumbbell,
  dumbbell: Dumbbell,
};

/**
 * Panel thư viện bài tập: chọn nhóm cơ, tìm kiếm, lọc độ khó và thao tác trên từng bài.
 * Không dùng state nội bộ ngoài việc hiển thị — mọi dữ liệu đến từ App để các phần đồng bộ với nhau.
 */
export function ExerciseLibraryPanel({
  groups,
  selectedGroup,
  onSelectGroup,
  types,
  activeType,
  onSelectType,
  exercises,
  totalCount,
  query,
  onQueryChange,
  filter,
  onFilterChange,
  saved,
  exerciseConfigs,
  onToggleSave,
  onOpenExercise,
  onAddToPlan,
  activeDayIndex,
}) {
  const savedNames = useMemo(() => new Set(saved.map((item) => item.name)), [saved]);
  const typeIcons = { all: Layers, gym: Dumbbell, yoga: Flower2, cardio: Activity };

  return (
    <section className="planner-panel library-panel">
      <div className="planner-panel-head">
        <div>
          <div className="section-kicker">THƯ VIỆN BÀI TẬP</div>
          <h2>{selectedGroup.label}<span className="exercise-count">{exercises.length} bài</span></h2>
        </div>
        <div className="target-icon"><Target size={19} /></div>
      </div>
      <p className="planner-subtitle">Khám phá Gym, Yoga, Cardio và mọi loại bài tập · Chọn bài, thêm vào lịch tuần hoặc lưu để tập ngay.</p>

      <div className="workout-type-grid" role="tablist" aria-label="Chọn loại hình tập luyện">
        {types.map((type) => {
          const Icon = typeIcons[type.icon] || Layers;
          const isActive = activeType === type.id;
          return (
            <button
              key={type.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`workout-type-card ${isActive ? 'active' : ''} type-${type.id}`}
              onClick={() => onSelectType(type.id)}
            >
              <span className="workout-type-icon"><Icon size={17} /></span>
              <span className="workout-type-copy"><strong>{type.label}</strong><small>{type.description}</small></span>
              <em>{type.count}</em>
            </button>
          );
        })}
      </div>

      {groups.length > 0 && <div className="group-pills" role="tablist" aria-label="Chọn nhóm cơ trong Gym">
        {groups.map((group) => (
          <button
            key={group.id}
            type="button"
            role="tab"
            aria-selected={selectedGroup.id === group.id}
            className={`group-pill ${selectedGroup.id === group.id ? 'active' : ''}`}
            onClick={() => onSelectGroup(group.id)}
          >
            <em>{group.icon}</em>
            <span>{group.label}</span>
            <small>{group.exercises.length}</small>
          </button>
        ))}
      </div>}

      <section className="library-form-quality" aria-label="Mức độ hoàn thiện động tác">
        <div className="library-form-quality-heading">
          <span className="library-form-quality-icon"><Target size={16} /></span>
          <div><span>ĐỘ HOÀN THIỆN ĐỘNG TÁC</span><strong>Chấm độ chuẩn theo thời gian thực</strong></div>
          <span className="library-form-quality-pending">Chưa đo</span>
        </div>
        <p>Điểm tư thế chỉ xuất hiện khi bạn tập bài có hỗ trợ AI; hệ thống theo dõi độ ổn định và biên độ chuyển động qua camera.</p>
        <div className="library-form-quality-scale" aria-hidden="true">
          <span>Cần chỉnh</span><i /><i /><i /><i /><span>Rất chuẩn</span>
        </div>
      </section>

      <div className="library-controls">
        <label className="search-box">
          <Search size={16} />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Tìm bài tập, dụng cụ, nhóm cơ..."
            aria-label="Tìm bài tập"
          />
          {query && (
            <button type="button" className="search-clear" onClick={() => onQueryChange('')} aria-label="Xóa từ khóa">×</button>
          )}
        </label>
        <select value={filter} onChange={(event) => onFilterChange(event.target.value)} aria-label="Lọc theo độ khó">
          {LEVEL_OPTIONS.map((level) => <option key={level} value={level}>{level}</option>)}
        </select>
      </div>

      <div className="library-result-line">
        <span>{query || filter !== 'Tất cả' ? `${exercises.length} / ${totalCount} bài phù hợp` : `${selectedGroup.label} · ${selectedGroup.en}`}</span>
        {activeDayIndex !== null && activeDayIndex !== undefined && <span className="library-target-hint">Đang thêm vào <strong>{DAY_LABELS[activeDayIndex]}</strong></span>}
      </div>

      <div className="exercise-list">
        {exercises.length ? exercises.map((exercise, index) => {
          const isSaved = savedNames.has(exercise.name);
          const customConfig = exerciseConfigs[exercise.name];
          const displayedSets = customConfig ? formatExerciseSets(exercise, customConfig) : exercise.sets;
          const aiSupport = getExerciseAiSupport(exercise.name);
          return (
            <article className="exercise-card" key={exercise.name} style={{ animationDelay: `${Math.min(index, 10) * 26}ms` }}>
              <div className="exercise-index">{String(index + 1).padStart(2, '0')}</div>
              <button
                className="exercise-details-button"
                onClick={() => onOpenExercise({ ...exercise, group: exercise.group || selectedGroup.label })}
                aria-label={`Xem chi tiết bài ${exercise.name}`}
              >
                <div className="exercise-body">
                  <div className="exercise-title-row">
                    <h3>{exercise.name}</h3>
                    <span className={`level level-${exercise.level === 'Trung bình' ? 'mid' : 'easy'}`}>{exercise.level}</span>
                  </div>
                  <p>{exercise.detail}</p>
                  <div className="exercise-meta">
                    <span className={customConfig ? 'is-customized' : ''}><Dumbbell size={13} />{displayedSets}</span>
                    <span><Clock3 size={13} />{exercise.time}</span>
                    <span className={`ai-support-badge ${aiSupport.supported ? (aiSupport.mode === 'hold' ? 'is-hold' : 'is-ai') : 'is-manual'}`}><Sparkles size={11} />{aiSupport.label}</span>
                  </div>
                  <div className="equipment-label">{exercise.equipment}</div>
                </div>
              </button>
              <div className="exercise-card-actions">
                <button
                  className="config-exercise"
                  onClick={() => onOpenExercise({ ...exercise, group: exercise.group || selectedGroup.label })}
                  title="Xem chi tiết & chọn số rep, số hiệp"
                  aria-label={`Cấu hình số rep cho ${exercise.name}`}
                >
                  <SlidersHorizontal size={14} />
                </button>
                <button
                  className="plan-exercise"
                  onClick={() => onAddToPlan(exercise)}
                  title="Thêm vào lịch tập tuần"
                  aria-label={`Thêm ${exercise.name} vào lịch tập tuần`}
                >
                  <CalendarPlus size={15} />
                </button>
                <button
                  className={`add-exercise ${isSaved ? 'added' : ''}`}
                  onClick={() => onToggleSave(exercise)}
                  aria-label={isSaved ? 'Xóa khỏi danh sách tập' : 'Thêm vào danh sách tập'}
                >
                  {isSaved ? <Check size={17} /> : <span className="add-exercise-plus">+</span>}
                </button>
              </div>
            </article>
          );
        }) : (
          <div className="empty-state">
            <Search size={23} />
            <strong>Chưa tìm thấy bài tập</strong>
            <span>Thử từ khóa khác hoặc đổi bộ lọc nhé.</span>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Panel Combo: các gói bài tập dựng sẵn theo mục tiêu.
 */
export function ComboPanel({
  combos,
  groups,
  findExercise,
  getConfig,
  onStartCombo,
  onSaveCombo,
  onAddComboToPlan,
  onOpenExercise,
  activeDayIndex,
}) {
  return (
    <section className="planner-panel combo-panel">
      <div className="planner-panel-head">
        <div>
          <div className="section-kicker">COMBO BÀI TẬP</div>
          <h2>Chọn theo mục tiêu<span className="exercise-count">{combos.length} combo</span></h2>
        </div>
        <div className="target-icon"><Sparkles size={19} /></div>
      </div>
      <p className="planner-subtitle">Một chạm để bắt đầu cả gói bài tập, gán vào ngày tập hoặc lưu lại để chỉnh số hiệp/số lần.</p>

      <div className="combo-grid">
        {combos.map((combo, comboIndex) => {
          const exercises = buildComboExercises(combo, findExercise);
          const Icon = COMBO_ICONS[combo.icon] || Dumbbell;
          const groupLabels = getComboGroupNames(combo, groups);
          const totalSets = countComboSets(combo, (name) => {
            const base = findExercise(name);
            return base ? getExercisePlan(base, getConfig?.(name)) : null;
          });
          return (
            <article className="combo-card" key={combo.id} style={{ animationDelay: `${comboIndex * 50}ms` }}>
              <div className="combo-card-top">
                <span className="combo-icon"><Icon size={18} /></span>
                <div className="combo-card-title">
                  <h3>{combo.name}</h3>
                  <p>{combo.subtitle}</p>
                </div>
              </div>
              <div className="combo-meta">
                <span><Dumbbell size={13} />{exercises.length} bài</span>
                <span><Layers size={13} />{totalSets} hiệp</span>
                <span><Clock3 size={13} />~{combo.minutes} phút</span>
                <span className={`level level-${combo.level === 'Trung bình' ? 'mid' : 'easy'}`}>{combo.level}</span>
              </div>
              <div className="combo-groups">
                {groupLabels.map((label) => <span key={label}>{label}</span>)}
              </div>
              <div className="combo-exercise-list">
                {exercises.slice(0, 4).map((exercise, index) => (
                  <button
                    key={exercise.name}
                    type="button"
                    className="combo-exercise-chip"
                    onClick={() => onOpenExercise(exercise)}
                    title="Xem chi tiết bài tập"
                  >
                    <em>{String(index + 1).padStart(2, '0')}</em>
                    <span>{exercise.name}</span>
                  </button>
                ))}
                {exercises.length > 4 && <span className="combo-more">+{exercises.length - 4} bài nữa</span>}
              </div>
              <div className="combo-actions">
                <button type="button" className="combo-primary" onClick={() => onStartCombo(combo)}>
                  Bắt đầu combo
                </button>
                <button type="button" className="combo-secondary" onClick={() => onSaveCombo(combo)}>
                  Lưu danh sách
                </button>
                <button
                  type="button"
                  className="combo-secondary combo-plan"
                  onClick={() => onAddComboToPlan(combo)}
                  title="Thêm cả combo vào lịch tập tuần"
                >
                  <CalendarPlus size={14} />
                  {activeDayIndex !== null && activeDayIndex !== undefined ? `Vào ${DAY_LABELS[activeDayIndex]}` : 'Thêm vào lịch'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/**
 * Panel Lịch tập tuần: tự thiết kế 7 ngày, thêm bài lẻ, thêm combo, tạo nhanh gợi ý.
 */
export function WeekPlannerPanel({
  weekPlan,
  groups,
  saved,
  findExercise,
  getConfig,
  onSelectDay,
  activeDayIndex,
  onAddExercise,
  onAddCombo,
  onRemoveExercise,
  onMoveExercise,
  onClearDay,
  onCopyDay,
  onApplySuggested,
  onClearPlan,
  onStartDay,
  onOpenExercise,
}) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerGroup, setPickerGroup] = useState(groups[0]?.id || 'chest');
  const [pickerQuery, setPickerQuery] = useState('');
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [suggestDays, setSuggestDays] = useState(4);
  const [suggestGoal, setSuggestGoal] = useState('balanced');
  const [dragInfo, setDragInfo] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const todayIndex = getTodayDayIndex();
  const days = weekPlan?.days || Array.from({ length: 7 }, () => []);
  const activeDay = days[activeDayIndex] || [];
  const pickerGroupData = groups.find((group) => group.id === pickerGroup) || groups[0];
  const pickerPool = useMemo(() => {
    const list = pickerGroupData?.exercises || [];
    const keyword = pickerQuery.trim().toLowerCase();
    const activeNames = new Set(activeDay.map((item) => (typeof item === 'string' ? item : item?.name)).filter(Boolean));
    return list
      .filter((exercise) => !keyword || `${exercise.name} ${exercise.detail} ${exercise.equipment}`.toLowerCase().includes(keyword))
      .map((exercise) => ({ ...exercise, alreadyInDay: activeNames.has(exercise.name) }));
  }, [pickerGroupData, pickerQuery, activeDay]);

  const activeNames = new Set(activeDay.map((item) => (typeof item === 'string' ? item : item?.name)).filter(Boolean));
  const savedItems = saved.filter((item) => !activeNames.has(item.name));
  const dayCount = days.filter((day) => day.length > 0).length;
  const totalExercises = days.reduce((sum, day) => sum + day.length, 0);
  const goals = [
    { id: 'balanced', label: 'Cân bằng' },
    { id: 'muscle', label: 'Tăng cơ' },
    { id: 'fatloss', label: 'Giảm mỡ' },
  ];

  function groupLabelFor(item) {
    if (typeof item === 'string') return findExercise(item)?.group || 'Bài tập';
    return item?.group || findExercise(item?.name)?.group || 'Bài tập';
  }

  function handleDragStart(event, dayIndex, index) {
    setDragInfo({ fromDay: dayIndex, index });
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', `plan:${dayIndex}:${index}`);
  }

  function handleDrop(event, dayIndex) {
    event.preventDefault();
    const payload = event.dataTransfer.getData('text/plain') || '';
    if (payload.startsWith('plan:')) {
      const [, fromDay, index] = payload.split(':');
      const from = dragInfo || { fromDay: Number(fromDay), index: Number(index) };
      if (Number.isFinite(from.fromDay) && Number.isFinite(from.index)) {
        onMoveExercise(from.fromDay, from.index, dayIndex);
      }
      setDragInfo(null);
      return;
    }
    setDragInfo(null);
    if (payload.startsWith('library:')) {
      const name = payload.slice('library:'.length);
      const base = findExercise(name);
      if (base) onAddExercise(dayIndex, base);
    } else if (payload.startsWith('combo:')) {
      onAddCombo(dayIndex, payload.slice('combo:'.length));
    } else if (payload.startsWith('saved:')) {
      const name = payload.slice('saved:'.length);
      const base = findExercise(name);
      if (base) onAddExercise(dayIndex, base);
    }
  }

  function handleQuickAdd(dayIndex, name) {
    const base = findExercise(name);
    if (base) onAddExercise(dayIndex, base);
  }

  return (
    <section className="planner-panel week-panel">
      <div className="planner-panel-head">
        <div>
          <div className="section-kicker">LỊCH TẬP TUẦN</div>
          <h2>Thiết kế tuần của bạn<span className="exercise-count">{dayCount} ngày tập</span></h2>
        </div>
        <div className="target-icon"><CalendarDaysIcon /></div>
      </div>
      <p className="planner-subtitle">Chọn ngày rồi thêm bài tập hoặc combo. Có thể kéo thả bài tập giữa các ngày để sắp xếp lại.</p>

      <div className="week-toolbar">
        <div className="week-stats">
          <span><strong>{dayCount}</strong> ngày tập</span>
          <span><strong>{totalExercises}</strong> bài tập</span>
          <span><strong>{7 - dayCount}</strong> ngày nghỉ</span>
        </div>
        <div className="week-toolbar-actions">
          <button type="button" className={`week-tool ${suggestOpen ? 'active' : ''}`} onClick={() => { setSuggestOpen((value) => !value); setPickerOpen(false); }}>
            <Sparkles size={14} /> Tạo nhanh
          </button>
          {totalExercises > 0 && (
            confirmClear
              ? <span className="week-confirm">
                <button type="button" className="week-tool danger" onClick={() => { onClearPlan(); setConfirmClear(false); }}>Xóa hết</button>
                <button type="button" className="week-tool" onClick={() => setConfirmClear(false)}>Hủy</button>
              </span>
              : <button type="button" className="week-tool" onClick={() => setConfirmClear(true)}>Làm trống</button>
          )}
        </div>
      </div>

      {suggestOpen && (
        <div className="week-suggest">
          <div className="week-suggest-copy">
            <strong>Tạo lịch gợi ý</strong>
            <span>Chọn số ngày tập và mục tiêu, hệ thống sẽ sắp xếp nhóm cơ theo tuần.</span>
          </div>
          <div className="week-suggest-controls">
            <label>
              <span>Số ngày tập</span>
              <select value={suggestDays} onChange={(event) => setSuggestDays(Number(event.target.value))}>
                {[3, 4, 5, 6, 7].map((value) => <option key={value} value={value}>{value} ngày</option>)}
              </select>
            </label>
            <label>
              <span>Mục tiêu</span>
              <select value={suggestGoal} onChange={(event) => setSuggestGoal(event.target.value)}>
                {goals.map((goal) => <option key={goal.id} value={goal.id}>{goal.label}</option>)}
              </select>
            </label>
            <button
              type="button"
              className="week-suggest-apply"
              onClick={() => { onApplySuggested({ daysPerWeek: suggestDays, goal: suggestGoal }); setSuggestOpen(false); }}
            >
              Áp dụng lịch gợi ý
            </button>
          </div>
        </div>
      )}

      <div className="week-strip" role="tablist" aria-label="Các ngày trong tuần">
        {days.map((day, index) => {
          const isActive = index === activeDayIndex;
          const isToday = index === todayIndex;
          const isDropTarget = dragInfo && dragInfo.fromDay !== index;
          const firstNames = day.slice(0, 2).map((item) => item.name);
          return (
            <button
              key={DAY_LABELS[index]}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`week-day-pill ${isActive ? 'active' : ''} ${isToday ? 'is-today' : ''} ${day.length ? 'has-work' : 'is-rest'} ${isDropTarget ? 'is-drop' : ''}`}
              onClick={() => { onSelectDay(index); setPickerOpen(false); }}
              onDragOver={(event) => { if (dragInfo) event.preventDefault(); }}
              onDrop={(event) => handleDrop(event, index)}
            >
              <span className="week-day-label">{DAY_LABELS[index]}{isToday && <i>Hôm nay</i>}</span>
              <span className="week-day-count">{day.length ? `${day.length} bài` : 'Nghỉ'}</span>
              {firstNames.length > 0 && <small>{firstNames.join(' · ')}</small>}
            </button>
          );
        })}
      </div>

      <div
        className={`week-detail ${dragInfo ? 'is-dragging' : ''}`}
        onDragOver={(event) => { if (dragInfo) event.preventDefault(); }}
        onDrop={(event) => handleDrop(event, activeDayIndex)}
      >
        <div className="week-detail-head">
          <div>
            <span className="section-kicker">NGÀY ĐANG THIẾT KẾ</span>
            <h3>{DAY_LABELS[activeDayIndex]}{activeDayIndex === todayIndex ? ' · Hôm nay' : ''}<small>{activeDay.length ? `${activeDay.length} bài tập` : 'Chưa có bài tập'}</small></h3>
          </div>
          <div className="week-detail-actions">
            <button type="button" className="week-icon-button" onClick={() => onCopyDay(activeDayIndex)} disabled={!activeDay.length} title="Sao chép ngày này sang ngày kế tiếp">
              <CopyIcon /> Sao chép
            </button>
            <button type="button" className="week-icon-button" onClick={() => onClearDay(activeDayIndex)} disabled={!activeDay.length} title="Xóa toàn bộ bài trong ngày">
              <TrashIcon /> Xóa ngày
            </button>
          </div>
        </div>

        {activeDay.length ? (
          <div className="week-exercise-list">
            {activeDay.map((item, index) => {
              const itemName = typeof item === 'string' ? item : item?.name;
              const entry = (itemName ? findExercise(itemName) : null) || (typeof item === 'string' ? { name: item } : item) || { name: 'Bài tập' };
              const plan = getExercisePlan(entry, getConfig?.(entry.name));
              return (
                <div
                  key={itemName || index}
                  className={`week-exercise-row ${dragInfo && dragInfo.fromDay === activeDayIndex && dragInfo.index === index ? 'is-dragging-item' : ''}`}
                  draggable
                  onDragStart={(event) => handleDragStart(event, activeDayIndex, index)}
                  onDragEnd={() => setDragInfo(null)}
                >
                  <span className="week-row-grip" aria-hidden="true">
                    <GripIcon />
                  </span>
                  <span className="week-row-index">{String(index + 1).padStart(2, '0')}</span>
                  <button type="button" className="week-row-main" onClick={() => onOpenExercise({ ...entry, group: groupLabelFor(entry) })}>
                    <strong>{entry.name}</strong>
                    <small>{groupLabelFor(entry)} · {plan.sets} hiệp × {plan.count} {plan.unit}</small>
                  </button>
                  <button type="button" className="week-row-remove" onClick={() => onRemoveExercise(activeDayIndex, entry.name)} aria-label={`Xóa ${entry.name} khỏi ${DAY_LABELS[activeDayIndex]}`}>
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="week-empty">
            <CalendarPlus size={22} />
            <strong>{DAY_LABELS[activeDayIndex]} đang là ngày nghỉ</strong>
            <span>Thêm bài tập từ thư viện, chọn combo hoặc để hệ thống gợi ý lịch.</span>
          </div>
        )}

        <div className="week-picker-actions">
          <button type="button" className={`picker-toggle ${pickerOpen ? 'active' : ''}`} onClick={() => { setPickerOpen((value) => !value); setSuggestOpen(false); }}>
            {pickerOpen ? 'Đóng danh sách bài' : `+ Thêm bài vào ${DAY_LABELS[activeDayIndex]}`}
          </button>
          {savedItems.length > 0 && (
            <div className="week-quick-saved">
              <span>Nhanh từ danh sách đã lưu:</span>
              {savedItems.slice(0, 4).map((item) => (
                <button key={item.name} type="button" onClick={() => handleQuickAdd(activeDayIndex, item.name)}>+ {item.name}</button>
              ))}
            </div>
          )}
        </div>

        {pickerOpen && (
          <div className="week-picker">
            <div className="week-picker-tabs" role="tablist" aria-label="Chọn nhóm cơ để thêm bài">
              {groups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  className={pickerGroup === group.id ? 'active' : ''}
                  onClick={() => setPickerGroup(group.id)}
                >
                  <em>{group.icon}</em>{group.label}
                </button>
              ))}
            </div>
            <label className="search-box week-picker-search">
              <Search size={15} />
              <input value={pickerQuery} onChange={(event) => setPickerQuery(event.target.value)} placeholder={`Tìm trong nhóm ${pickerGroupData?.label || ''}...`} />
            </label>
            <div className="week-picker-list">
              {pickerPool.map((exercise) => (
                <button
                  key={exercise.name}
                  type="button"
                  draggable
                  onDragStart={(event) => {
                    event.dataTransfer.effectAllowed = 'copy';
                    event.dataTransfer.setData('text/plain', `library:${exercise.name}`);
                  }}
                  className={`week-picker-item ${exercise.alreadyInDay ? 'is-added' : ''}`}
                  onClick={() => onAddExercise(activeDayIndex, { ...exercise, group: pickerGroupData.label })}
                  disabled={exercise.alreadyInDay}
                >
                  <span>
                    <strong>{exercise.name}</strong>
                    <small>{exercise.detail} · {exercise.sets}</small>
                  </span>
                  <em>{exercise.alreadyInDay ? <Check size={14} /> : '+'}</em>
                </button>
              ))}
              {!pickerPool.length && <div className="week-picker-empty">Không tìm thấy bài phù hợp.</div>}
            </div>
          </div>
        )}
      </div>

      <div className="week-footer">
        <div className="week-footer-summary">
          {activeDay.length
            ? <span>{DAY_LABELS[activeDayIndex]} có <strong>{activeDay.length}</strong> bài · <strong>{activeDay.reduce((sum, item) => {
              const entry = findExercise(typeof item === 'string' ? item : item?.name) || item;
              return sum + getExercisePlan(entry, getConfig?.(typeof item === 'string' ? item : item?.name)).sets;
            }, 0)}</strong> hiệp</span>
            : <span>Chọn một ngày có bài tập để bắt đầu ngay.</span>}
        </div>
        <button type="button" className="week-start-button" onClick={() => onStartDay(activeDayIndex)} disabled={!activeDay.length}>
          Bắt đầu tập {DAY_LABELS[activeDayIndex]}
        </button>
      </div>
    </section>
  );
}

function CalendarDaysIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
    </svg>
  );
}

function GripIcon() {
  return (
    <svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" aria-hidden="true">
      <circle cx="3" cy="3" r="1.3" /><circle cx="9" cy="3" r="1.3" />
      <circle cx="3" cy="8" r="1.3" /><circle cx="9" cy="8" r="1.3" />
      <circle cx="3" cy="13" r="1.3" /><circle cx="9" cy="13" r="1.3" />
    </svg>
  );
}
