// Tiny Web Audio feedback for FitWorld UI + game interactions.
// No external audio files — everything is synthesized on the fly.
// Respects the in-game SFX toggle and volume slider.

let ctx = null;
let master = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => { });
    return ctx;
  } catch {
    return null;
  }
}

const FREQS = { tap: 660, success: 880, emote: 520 };

function blip(audio, freq, { type = 'sine', vol = 1, start = 0, dur = 0.18, slideTo = null } = {}) {
  const now = audio.currentTime + start;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
  gain.gain.setValueAtTime(0.12 * vol, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(gain).connect(master);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

function noiseBurst(audio, { vol = 1, dur = 0.08, start = 0, freq = 900 } = {}) {
  const now = audio.currentTime + start;
  const len = Math.max(1, Math.floor(audio.sampleRate * dur));
  const buf = audio.createBuffer(1, len, audio.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = audio.createBufferSource();
  src.buffer = buf;
  const filter = audio.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  const gain = audio.createGain();
  gain.gain.value = 0.1 * vol;
  src.connect(filter).connect(gain).connect(master);
  src.start(now);
}

/**
 * Play a synthesized SFX.
 * @param {'tap'|'success'|'emote'|'move'|'capture'|'flip'|'match'|'miss'|'go'|'tick'|'checkpoint'|'win'|'lose'|'coin'|'jump'|'fall'} kind
 * @param {{ enabled?: boolean, volume?: number }} settings
 */
export function playFitWorldSfx(kind, settings = {}) {
  if (settings.enabled === false) return;
  const audio = getCtx();
  if (!audio) return;
  const vol = Math.max(0, Math.min(1, (settings.volume ?? 70) / 100));
  if (vol <= 0) return;

  switch (kind) {
    case 'move': // chess piece / disc placed — soft wooden knock
      blip(audio, 300, { type: 'triangle', vol, dur: 0.09 });
      noiseBurst(audio, { vol: vol * 0.8, dur: 0.05, freq: 600 });
      break;
    case 'capture': // capture — punchy thud + noise
      blip(audio, 200, { type: 'square', vol: vol * 0.9, dur: 0.12, slideTo: 90 });
      noiseBurst(audio, { vol, dur: 0.1, freq: 400 });
      break;
    case 'flip': blip(audio, 520, { type: 'triangle', vol: vol * 0.7, dur: 0.1, slideTo: 760 }); break;
    case 'match': // pair matched — bright arpeggio
      blip(audio, 660, { vol, dur: 0.12 });
      blip(audio, 880, { vol, dur: 0.12, start: 0.09 });
      blip(audio, 1320, { vol: vol * 0.8, dur: 0.2, start: 0.18 });
      break;
    case 'miss': blip(audio, 320, { type: 'sawtooth', vol: vol * 0.6, dur: 0.16, slideTo: 180 }); break;
    case 'go': // reaction green signal — sharp alarm-blip
      blip(audio, 880, { type: 'square', vol, dur: 0.1 });
      blip(audio, 1174, { type: 'square', vol: vol * 0.9, dur: 0.16, start: 0.08 });
      break;
    case 'tick': blip(audio, 980, { type: 'sine', vol: vol * 0.5, dur: 0.05 }); break;
    case 'checkpoint':
      blip(audio, 740, { vol: vol * 0.9, dur: 0.1 });
      blip(audio, 988, { vol: vol * 0.9, dur: 0.16, start: 0.07 });
      break;
    case 'jump': blip(audio, 420, { type: 'triangle', vol: vol * 0.8, dur: 0.14, slideTo: 840 }); break;
    case 'fall': blip(audio, 500, { type: 'sawtooth', vol: vol * 0.7, dur: 0.3, slideTo: 120 }); break;
    case 'coin': // treasure pickup — classic coin ping
      blip(audio, 1318, { type: 'square', vol: vol * 0.6, dur: 0.07 });
      blip(audio, 1760, { type: 'square', vol: vol * 0.6, dur: 0.22, start: 0.06 });
      break;
    case 'win': // fanfare
      [523, 659, 784, 1046].forEach((f, i) => blip(audio, f, { type: 'triangle', vol, dur: 0.22, start: i * 0.12 }));
      break;
    case 'lose':
      [392, 330, 262].forEach((f, i) => blip(audio, f, { type: 'triangle', vol: vol * 0.8, dur: 0.26, start: i * 0.16 }));
      break;
    case 'success':
      blip(audio, FREQS.success, { vol, dur: 0.12, slideTo: 1320 });
      break;
    default:
      blip(audio, FREQS[kind] || 660, { vol });
      if (kind === 'success') { /* legacy: success already slides */ }
  }
}