// Tiny Web Audio feedback for FitWorld UI interactions.
// No external audio files — a soft synthesized blip, respecting the
// in-game sound effects toggle and volume slider.

let ctx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume().catch(() => { });
    return ctx;
  } catch {
    return null;
  }
}

/**
 * Play a short UI blip.
 * @param {'tap'|'success'|'emote'} kind
 * @param {{ enabled?: boolean, volume?: number }} settings
 */
export function playFitWorldSfx(kind, settings = {}) {
  if (settings.enabled === false) return;
  const audio = getCtx();
  if (!audio) return;
  const vol = Math.max(0, Math.min(1, (settings.volume ?? 70) / 100)) * 0.12;
  if (vol <= 0) return;
  const now = audio.currentTime;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const freqs = { tap: 660, success: 880, emote: 520 };
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freqs[kind] || 660, now);
  if (kind === 'success') osc.frequency.exponentialRampToValueAtTime(1320, now + 0.12);
  gain.gain.setValueAtTime(vol, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  osc.connect(gain).connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}