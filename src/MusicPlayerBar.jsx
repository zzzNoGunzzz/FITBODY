import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Music,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatAudioTime, MUSIC_MODES } from './musicLogic.js';

function ModeIcon({ mode, size = 14 }) {
  if (mode === 'repeat-one') return <Repeat1 size={size} />;
  if (mode === 'shuffle') return <Shuffle size={size} />;
  return <Repeat size={size} />;
}

export function TopbarMusicWidget({ music }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const {
    tracks,
    trackIndex,
    currentTrack,
    isPlaying,
    enabled,
    autoplayBlocked,
    mode,
    volume,
    muted,
    currentTime,
    duration,
    togglePlay,
    enableMusic,
    nextTrack,
    prevTrack,
    selectTrack,
    setMode,
    setVolume,
    toggleMute,
    seekTo,
  } = music;

  useEffect(() => {
    if (!open) return undefined;
    function handleOutside(event) {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const effectiveDuration = duration || 0;
  const progressPercent = effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0;
  const modeLabel = MUSIC_MODES.find((item) => item.id === mode)?.label || 'Xoay vòng 4 bài';
  const needsUnlock = autoplayBlocked && enabled && !isPlaying;

  return (
    <div className="music-widget" ref={wrapRef}>
      {needsUnlock ? (
        <button
          type="button"
          className="music-enable-prompt"
          onClick={enableMusic}
          aria-label="Bật nhạc nền"
        >
          <Music size={14} />
          <span>Bật nhạc nền</span>
        </button>
      ) : null}

      <div className={`music-pill ${isPlaying ? 'is-playing' : ''}`}>
        <button
          type="button"
          className="music-pill-play"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
          title={isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
        >
          {isPlaying ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
        </button>
        <button
          type="button"
          className="music-pill-trigger"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Mở danh sách nhạc nền"
        >
          <span className={`music-eq ${isPlaying ? 'active' : ''}`} aria-hidden="true">
            <i /><i /><i />
          </span>
          <span className="music-pill-copy">
            <strong>{currentTrack.title}</strong>
            <small>{isPlaying ? `Đang phát · ${trackIndex + 1}/${tracks.length}` : enabled ? 'Chờ phát' : 'Đã tắt'}</small>
          </span>
          <ChevronDown size={14} className={open ? 'rotated' : ''} />
        </button>
        <button
          type="button"
          className="music-pill-next"
          onClick={nextTrack}
          aria-label="Chuyển bài nhạc tiếp theo"
          title="Đổi bài nhạc"
        >
          <SkipForward size={13} />
        </button>
      </div>

      {open && (
        <div className="music-popover" role="dialog" aria-label="Trình phát nhạc nền">
          <div className="music-popover-head">
            <div>
              <span className="section-kicker"><Music size={11} /> NHẠC NỀN TOÀN ỨNG DỤNG</span>
              <h3>{currentTrack.title}</h3>
              <p>{currentTrack.subtitle} · {modeLabel}</p>
            </div>
            <button
              type="button"
              className="music-popover-mute"
              onClick={toggleMute}
              aria-label={muted || volume === 0 ? 'Bật âm thanh' : 'Tắt tiếng'}
            >
              {muted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>

          <div className="music-seek-row">
            <span>{formatAudioTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={effectiveDuration || 100}
              step="0.5"
              value={effectiveDuration ? currentTime : 0}
              onChange={(event) => seekTo(Number(event.target.value))}
              aria-label="Tua nhạc nền"
              style={{ '--seek-pct': `${progressPercent}%` }}
            />
            <span>{effectiveDuration ? formatAudioTime(effectiveDuration) : currentTrack.durationLabel}</span>
          </div>

          <div className="music-transport">
            <button type="button" onClick={prevTrack} aria-label="Bài trước">
              <SkipBack size={15} />
            </button>
            <button type="button" className="music-transport-main" onClick={togglePlay}>
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
              <span>{isPlaying ? 'Tạm dừng' : 'Phát nhạc'}</span>
            </button>
            <button type="button" onClick={nextTrack} aria-label="Bài tiếp theo">
              <SkipForward size={15} />
            </button>
          </div>

          <div className="music-mode-row" role="group" aria-label="Chế độ phát nhạc">
            {MUSIC_MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={mode === item.id ? 'active' : ''}
                onClick={() => setMode(item.id)}
              >
                <ModeIcon mode={item.id} size={13} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="music-track-list" role="list" aria-label="Danh sách bài nhạc nền">
            {tracks.map((track, idx) => {
              const active = idx === trackIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  className={`music-track-item ${active ? 'active' : ''}`}
                  onClick={() => selectTrack(idx)}
                >
                  <span className="music-track-num">
                    {active && isPlaying ? (
                      <span className="music-eq active"><i /><i /><i /></span>
                    ) : (
                      String(idx + 1).padStart(2, '0')
                    )}
                  </span>
                  <span className="music-track-copy">
                    <strong>{track.title}</strong>
                    <small>{track.subtitle}</small>
                  </span>
                  <span className="music-track-dur">{track.durationLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="music-popover-foot">
            <label className="music-volume-control">
              <Volume2 size={14} />
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={muted ? 0 : volume}
                onChange={(event) => setVolume(Number(event.target.value))}
                aria-label="Âm lượng nhạc nền"
              />
              <span>{Math.round((muted ? 0 : volume) * 100)}%</span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

export function WorkoutMusicStrip({ music, compact = false }) {
  if (!music) return null;
  const {
    tracks,
    trackIndex,
    currentTrack,
    isPlaying,
    enabled,
    autoplayBlocked,
    mode,
    volume,
    muted,
    togglePlay,
    enableMusic,
    nextTrack,
    prevTrack,
    cycleMode,
    setVolume,
    toggleMute,
  } = music;

  const modeLabel = MUSIC_MODES.find((item) => item.id === mode)?.label || 'Xoay vòng 4 bài';
  const needsUnlock = autoplayBlocked && enabled && !isPlaying;

  return (
    <div className={`workout-music-strip ${compact ? 'is-compact' : ''}`} aria-label="Điều khiển nhạc nền">
      <div className="workout-music-info">
        <span className={`music-eq ${isPlaying ? 'active' : ''}`} aria-hidden="true">
          <i /><i /><i />
        </span>
        <div className="workout-music-text">
          <strong>{currentTrack.title}</strong>
          <small>{isPlaying ? `${trackIndex + 1}/${tracks.length}` : needsUnlock ? 'Chạm để bật nhạc' : 'Đã tắt'}</small>
        </div>
      </div>

      <div className="workout-music-controls">
        {needsUnlock ? (
          <button type="button" className="music-enable-inline" onClick={enableMusic}>
            <Music size={13} /> Bật nhạc
          </button>
        ) : null}
        <button type="button" onClick={prevTrack} aria-label="Bài nhạc trước" title="Bài nhạc trước">
          <SkipBack size={14} />
        </button>
        <button
          type="button"
          className={`workout-music-play ${isPlaying ? 'is-playing' : ''}`}
          onClick={togglePlay}
          aria-label={isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
          title={isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}
        >
          {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </button>
        <button type="button" onClick={nextTrack} aria-label="Bài nhạc tiếp theo" title="Bài nhạc tiếp theo">
          <SkipForward size={14} />
        </button>
        {!compact && (
          <button
            type="button"
            className="workout-music-mode"
            onClick={cycleMode}
            aria-label={`Chế độ: ${modeLabel}`}
            title={`Chế độ: ${modeLabel}`}
          >
            <ModeIcon mode={mode} size={14} />
          </button>
        )}
        <div className="workout-music-vol">
          <button type="button" onClick={toggleMute} aria-label={muted || volume === 0 ? 'Bật tiếng' : 'Tắt tiếng'}>
            {muted || volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={muted ? 0 : volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            aria-label="Âm lượng nhạc nền"
          />
        </div>
      </div>
    </div>
  );
}
