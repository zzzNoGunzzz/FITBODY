// FitWorld FX engine — GPU-composited particles, screen-shake and juice.
// Zero dependencies. Particle pool is pre-allocated and recycled (no GC churn).
// Everything is disabled automatically when the hub runs in reduced-motion
// or Low (performance) mode.

const POOL_SIZE = 48;

let rootEl = null;
let canvasEl = null;
let ctx2d = null;
let rafId = 0;
let lastTime = 0;
let enabled = true;

// Particle pool (fixed size, index-recycled).
const pool = Array.from({ length: POOL_SIZE }, () => ({ alive: false, x: 0, y: 0, vx: 0, vy: 0, life: 0, ttl: 0, size: 0, color: '#fff', gravity: 0, shape: 'dot' }));
let cursor = 0;

function ensureCanvas() {
  if (typeof document === 'undefined') return false;
  if (canvasEl && canvasEl.isConnected) return true;
  rootEl = document.querySelector('.fw-root');
  if (!rootEl) return false;
  canvasEl = document.createElement('canvas');
  canvasEl.className = 'fw-fx-canvas';
  canvasEl.setAttribute('aria-hidden', 'true');
  rootEl.appendChild(canvasEl);
  ctx2d = canvasEl.getContext('2d');
  resize();
  window.addEventListener('resize', resize, { passive: true });
  return true;
}

function resize() {
  if (!canvasEl) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5); // cap DPR for perf
  canvasEl.width = Math.floor(window.innerWidth * dpr);
  canvasEl.height = Math.floor(window.innerHeight * dpr);
  canvasEl.style.width = `${window.innerWidth}px`;
  canvasEl.style.height = `${window.innerHeight}px`;
  if (ctx2d) ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
}

/** Master switch: called from FitWorldHub when reduced-motion / quality changes. */
export function setFxEnabled(next) {
  enabled = Boolean(next);
  if (!enabled) {
    stopLoop();
    pool.forEach((p) => { p.alive = false; });
    if (ctx2d) ctx2d.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

function stopLoop() {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
  lastTime = 0;
}

function loop(now) {
  if (!enabled || !ctx2d) { stopLoop(); return; }
  const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016; // delta-time, clamped
  lastTime = now;
  ctx2d.clearRect(0, 0, window.innerWidth, window.innerHeight);
  let anyAlive = false;
  for (const p of pool) {
    if (!p.alive) continue;
    anyAlive = true;
    p.life += dt;
    if (p.life >= p.ttl) { p.alive = false; continue; }
    p.vy += p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    const t = p.life / p.ttl;
    const alpha = t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3; // fade out tail
    ctx2d.globalAlpha = alpha;
    ctx2d.fillStyle = p.color;
    const s = p.size * (1 - t * 0.5);
    if (p.shape === 'spark') {
      ctx2d.save();
      ctx2d.translate(p.x, p.y);
      ctx2d.rotate(Math.atan2(p.vy, p.vx));
      ctx2d.fillRect(-s * 1.6, -s * 0.35, s * 3.2, s * 0.7);
      ctx2d.restore();
    } else {
      ctx2d.beginPath();
      ctx2d.arc(p.x, p.y, s, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }
  ctx2d.globalAlpha = 1;
  if (anyAlive) {
    rafId = requestAnimationFrame(loop);
  } else {
    stopLoop();
  }
}

function spawn(x, y, opts = {}) {
  const count = Math.min(opts.count ?? 12, POOL_SIZE);
  const colors = opts.colors || ['#38bdf8', '#8b5cf6', '#ec4899', '#f59e0b'];
  for (let i = 0; i < count; i += 1) {
    const p = pool[cursor];
    cursor = (cursor + 1) % POOL_SIZE;
    const angle = opts.angle != null ? opts.angle + (Math.random() - 0.5) * (opts.spread ?? 1.2) : Math.random() * Math.PI * 2;
    const speed = (opts.speed ?? 160) * (0.5 + Math.random() * 0.8);
    p.alive = true;
    p.x = x; p.y = y;
    p.vx = Math.cos(angle) * speed;
    p.vy = Math.sin(angle) * speed - (opts.lift ?? 40);
    p.life = 0;
    p.ttl = (opts.ttl ?? 0.7) * (0.7 + Math.random() * 0.6);
    p.size = (opts.size ?? 4) * (0.6 + Math.random() * 0.8);
    p.color = colors[Math.floor(Math.random() * colors.length)];
    p.gravity = opts.gravity ?? 320;
    p.shape = opts.shape || 'dot';
  }
  if (!rafId) rafId = requestAnimationFrame(loop);
}

/** Burst particles centered on a DOM element. */
export function burstAtEl(el, opts = {}) {
  if (!enabled || !el || typeof el.getBoundingClientRect !== 'function') return;
  if (!ensureCanvas()) return;
  const r = el.getBoundingClientRect();
  spawn(r.left + r.width / 2, r.top + r.height / 2, opts);
}

/** Burst at viewport coordinates. */
export function burstAt(x, y, opts = {}) {
  if (!enabled) return;
  if (!ensureCanvas()) return;
  spawn(x, y, opts);
}

/** Confetti celebration (wider spread, upward lift, spark shapes). */
export function celebrate() {
  if (!enabled || typeof window === 'undefined') return;
  if (!ensureCanvas()) return;
  const w = window.innerWidth;
  spawn(w * 0.3, window.innerHeight * 0.35, { count: 18, speed: 240, lift: 120, gravity: 380, ttl: 1.1, size: 5, shape: 'spark', spread: 2.4, colors: ['#fbbf24', '#34d399', '#38bdf8', '#f472b6', '#a78bfa'] });
  spawn(w * 0.7, window.innerHeight * 0.35, { count: 18, speed: 240, lift: 120, gravity: 380, ttl: 1.1, size: 5, shape: 'spark', spread: 2.4, colors: ['#fbbf24', '#34d399', '#38bdf8', '#f472b6', '#a78bfa'] });
}

/** Small hit-stop style impulse on a DOM node (controlled screen-shake). */
export function shakeEl(el, strength = 'sm') {
  if (!enabled || !el || !el.classList) return;
  const cls = strength === 'lg' ? 'fw-shake-lg' : 'fw-shake-sm';
  el.classList.remove('fw-shake-sm', 'fw-shake-lg');
  // Force reflow so the animation restarts even on repeat hits.
  void el.offsetWidth;
  el.classList.add(cls);
  const clear = () => el.classList.remove(cls);
  el.addEventListener('animationend', clear, { once: true });
}

/** Quick scale "pop" on a DOM node (juice on pickup / match). */
export function popEl(el) {
  if (!enabled || !el || !el.classList) return;
  el.classList.remove('fw-pop');
  void el.offsetWidth;
  el.classList.add('fw-pop');
  el.addEventListener('animationend', () => el.classList.remove('fw-pop'), { once: true });
}