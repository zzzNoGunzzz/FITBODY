import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { getNextTrackIndex, getPrevTrackIndex, MUSIC_MODES } from './musicLogic.js';
import { BACKGROUND_TRACKS, FITWORLD_TRACKS } from './musicTracks.js';

const STORAGE_KEY = 'fitbody-music-prefs';

const MusicContext = createContext(null);

function loadInitialPrefs() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
    const userSetMusic = parsed.userSetMusic === true;
    return {
      trackIndex: Math.max(0, Math.min(BACKGROUND_TRACKS.length - 1, Number(parsed.trackIndex) || 0)),
      mode: MUSIC_MODES.some((item) => item.id === parsed.mode) ? parsed.mode : 'rotate-all',
      volume: typeof parsed.volume === 'number' ? Math.max(0, Math.min(1, parsed.volume)) : 0.4,
      muted: Boolean(parsed.muted),
      // Music stays off until the user explicitly starts it.
      enabled: userSetMusic && parsed.enabled === true,
      userSetMusic,
    };
  } catch {
    return {
      trackIndex: 0,
      mode: 'rotate-all',
      volume: 0.4,
      muted: false,
      enabled: false,
      userSetMusic: false,
    };
  }
}

/**
 * Global Background Music Provider.
 * - Mounted ONCE at the root of the app (independent of routes & workout state).
 * - Owns a single HTMLAudioElement instance so music never restarts or overlaps.
 * - Attempts autoplay on app entry; if blocked by browser policy, exposes
 *   `autoplayBlocked: true` and unlocks cleanly on first user interaction
 *   (ONLY if the user has not explicitly turned music off).
 */
export function MusicProvider({ children }) {
  const audioRef = useRef(null);
  const resumeOnTrackChangeRef = useRef(false);
  const endedAdvanceLockRef = useRef(false);
  const resumeAfterForegroundRef = useRef(false);
  const prefsRef = useRef(null);
  const fitWorldModeRef = useRef(false);
  const tracksRef = useRef(BACKGROUND_TRACKS);
  const trackIndexRef = useRef(0);
  const [prefs, setPrefs] = useState(loadInitialPrefs);
  const [fitWorldMode, setFitWorldModeState] = useState(false);
  const [fitWorldTrackIndex, setFitWorldTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  prefsRef.current = prefs;
  fitWorldModeRef.current = fitWorldMode;

  const tracks = fitWorldMode ? FITWORLD_TRACKS : BACKGROUND_TRACKS;
  const trackIndex = fitWorldMode ? fitWorldTrackIndex : prefs.trackIndex;
  const currentTrack = tracks[trackIndex] || tracks[0];
  tracksRef.current = tracks;
  trackIndexRef.current = trackIndex;

  // Persist user preferences in localStorage.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      /* ignore storage errors */
    }
  }, [prefs]);

  // Keep audio element volume/mute synchronized.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = prefs.volume;
    audio.muted = prefs.muted;
  }, [prefs.volume, prefs.muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = prefs.mode === 'repeat-one';
  }, [prefs.mode]);

  const attemptPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    audio.volume = prefsRef.current.volume;
    audio.muted = prefsRef.current.muted;
    try {
      await audio.play();
      setIsPlaying(true);
      setAutoplayBlocked(false);
      return true;
    } catch {
      setIsPlaying(false);
      if (prefsRef.current.enabled) {
        setAutoplayBlocked(true);
      }
      return false;
    }
  }, []);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return undefined;

    let active = true;
    let appStateListener;
    CapacitorApp.addListener('appStateChange', ({ isActive }) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (!isActive) {
        resumeAfterForegroundRef.current = !audio.paused && prefsRef.current.enabled;
        audio.pause();
      } else if (resumeAfterForegroundRef.current && prefsRef.current.enabled) {
        resumeAfterForegroundRef.current = false;
        void attemptPlay();
      }
    }).then((listener) => {
      if (active) appStateListener = listener;
      else void listener.remove();
    }).catch((error) => {
      console.error('[MusicProvider] Không thể theo dõi trạng thái ứng dụng:', error);
    });

    return () => {
      active = false;
      void appStateListener?.remove();
    };
  }, [attemptPlay]);

  // Attempt autoplay once when the app enters (if the user has music enabled).
  useEffect(() => {
    if (!prefsRef.current.enabled) return undefined;
    attemptPlay();
    return undefined;
  }, [attemptPlay]);

  // Unlock audio on the user's first interaction when autoplay was blocked.
  // Respects user choice: never resumes if user explicitly turned music off.
  useEffect(() => {
    if (!autoplayBlocked || !prefs.enabled) return undefined;
    let handled = false;
    const unlock = () => {
      if (handled) return;
      if (!prefsRef.current.enabled) return;
      handled = true;
      attemptPlay();
    };
    window.addEventListener('pointerdown', unlock, { passive: true, once: true });
    window.addEventListener('keydown', unlock, { passive: true, once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [autoplayBlocked, prefs.enabled, attemptPlay]);

  // Load new track when trackIndex changes without creating a new audio element.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.dataset.trackId === currentTrack.id) return;
    audio.dataset.trackId = currentTrack.id;
    audio.src = currentTrack.src;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
    endedAdvanceLockRef.current = false;
    if (resumeOnTrackChangeRef.current) {
      resumeOnTrackChangeRef.current = false;
      attemptPlay();
    }
  }, [currentTrack.id, currentTrack.src, attemptPlay]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      setPrefs((prev) => ({ ...prev, enabled: true, userSetMusic: true }));
      prefsRef.current = { ...prefsRef.current, enabled: true, userSetMusic: true };
      attemptPlay();
    } else {
      audio.pause();
      setIsPlaying(false);
      setAutoplayBlocked(false);
      setPrefs((prev) => ({ ...prev, enabled: false, userSetMusic: true }));
      prefsRef.current = { ...prefsRef.current, enabled: false, userSetMusic: true };
    }
  }, [attemptPlay]);

  const enableMusic = useCallback(() => {
    setPrefs((prev) => ({ ...prev, enabled: true, userSetMusic: true }));
    prefsRef.current = { ...prefsRef.current, enabled: true, userSetMusic: true };
    attemptPlay();
  }, [attemptPlay]);

  const setFitWorldMode = useCallback((enabled) => {
    const next = Boolean(enabled);
    if (fitWorldModeRef.current === next) return;
    fitWorldModeRef.current = next;
    resumeOnTrackChangeRef.current = prefsRef.current.enabled;
    setFitWorldModeState(next);
  }, []);

  const selectTrack = useCallback((index, forcePlay = true) => {
    const availableTracks = tracksRef.current;
    const targetIndex = ((index % availableTracks.length) + availableTracks.length) % availableTracks.length;
    const shouldPlay = forcePlay || !audioRef.current?.paused;
    if (shouldPlay) {
      setPrefs((prev) => ({ ...prev, enabled: true, userSetMusic: true }));
      prefsRef.current = { ...prefsRef.current, enabled: true, userSetMusic: true };
    }
    if (targetIndex === trackIndexRef.current) {
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
        if (shouldPlay) attemptPlay();
      }
      return;
    }
    resumeOnTrackChangeRef.current = shouldPlay;
    if (fitWorldModeRef.current) {
      setFitWorldTrackIndex(targetIndex);
    } else {
      setPrefs((prev) => ({ ...prev, trackIndex: targetIndex }));
    }
  }, [attemptPlay]);

  const nextTrack = useCallback((fromAutoEnd = false) => {
    const activeIndex = trackIndexRef.current;
    const nextIdx = getNextTrackIndex(activeIndex, tracksRef.current.length, prefsRef.current.mode);
    if (fromAutoEnd && nextIdx === activeIndex) {
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
        attemptPlay();
      }
      return;
    }
    selectTrack(nextIdx, fromAutoEnd ? prefsRef.current.enabled : true);
  }, [selectTrack, attemptPlay]);

  const prevTrack = useCallback(() => {
    const prevIdx = getPrevTrackIndex(trackIndexRef.current, tracksRef.current.length);
    selectTrack(prevIdx, true);
  }, [selectTrack]);

  const handleTrackEnded = useCallback(() => {
    if (!prefsRef.current.enabled || endedAdvanceLockRef.current) return;
    endedAdvanceLockRef.current = true;
    nextTrack(true);
  }, [nextTrack]);

  const setMode = useCallback((nextMode) => {
    setPrefs((prev) => ({ ...prev, mode: nextMode }));
  }, []);

  const cycleMode = useCallback(() => {
    setPrefs((prev) => {
      const idx = MUSIC_MODES.findIndex((item) => item.id === prev.mode);
      return { ...prev, mode: MUSIC_MODES[(idx + 1) % MUSIC_MODES.length].id };
    });
  }, []);

  const setVolume = useCallback((nextVol) => {
    const clamped = Math.max(0, Math.min(1, nextVol));
    setPrefs((prev) => ({ ...prev, volume: clamped, muted: clamped <= 0, userSetMusic: true }));
  }, []);

  const toggleMute = useCallback(() => {
    setPrefs((prev) => ({ ...prev, muted: !prev.muted, userSetMusic: true }));
  }, []);

  const seekTo = useCallback((seconds) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(seconds)) return;
    audio.currentTime = seconds;
    setCurrentTime(seconds);
  }, []);

  const value = useMemo(() => ({
    tracks,
    trackIndex,
    currentTrack,
    fitWorldMode,
    isPlaying,
    enabled: prefs.enabled,
    autoplayBlocked,
    mode: prefs.mode,
    volume: prefs.volume,
    muted: prefs.muted,
    currentTime,
    duration,
    togglePlay,
    enableMusic,
    nextTrack: () => nextTrack(false),
    prevTrack,
    selectTrack: (idx) => selectTrack(idx, true),
    setFitWorldMode,
    setMode,
    cycleMode,
    setVolume,
    toggleMute,
    seekTo,
  }), [
    tracks,
    trackIndex,
    fitWorldMode,
    prefs.enabled,
    prefs.mode,
    prefs.volume,
    prefs.muted,
    currentTrack,
    isPlaying,
    autoplayBlocked,
    currentTime,
    duration,
    togglePlay,
    enableMusic,
    nextTrack,
    prevTrack,
    selectTrack,
    setFitWorldMode,
    setMode,
    cycleMode,
    setVolume,
    toggleMute,
    seekTo,
  ]);

  return (
    <MusicContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        src={currentTrack.src}
        data-track-id={currentTrack.id}
        preload={prefs.enabled ? 'auto' : 'none'}
        onPlay={() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        }}
        onPause={() => setIsPlaying(false)}
        onLoadedMetadata={(event) => {
          setDuration(event.currentTarget.duration || 0);
          endedAdvanceLockRef.current = false;
        }}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime || 0)}
        onEnded={handleTrackEnded}
      />
    </MusicContext.Provider>
  );
}

export function useGlobalMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error('useGlobalMusic must be used inside <MusicProvider>.');
  }
  return ctx;
}
