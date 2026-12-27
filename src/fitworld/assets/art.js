// FitWorld Asset System — procedural SVG illustrations generated as data URIs.
// Everything is drawn locally in the FitWorld palette (no external images,
// no placeholders, unique art per item). Data URIs never 404 and degrade
// gracefully because they are inline.

const FW = {
  sky: '#7dd3fc',
  skyDeep: '#38bdf8',
  mint: '#34d399',
  mintDeep: '#10b981',
  pink: '#f472b6',
  pinkDeep: '#ec4899',
  violet: '#a78bfa',
  violetDeep: '#8b5cf6',
  amber: '#fbbf24',
  amberDeep: '#f59e0b',
  cream: '#fffdf7',
  ink: '#1e293b',
  slate: '#475569',
};

const svg = (inner, { w = 320, h = 180, bg = '#e0f2fe' } = {}) => {
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ''}${inner}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};

const deco = (colors) => {
  let s = '';
  for (let i = 0; i < 6; i += 1) {
    const x = (i * 61) % 300 + 14;
    const y = (i % 3) * 52 + 18;
    s += `<circle cx="${x}" cy="${y}" r="${9 + (i % 3) * 4}" fill="${colors[i % colors.length]}" opacity="0.28"/>`;
  }
  return s;
};

const star = (cx, cy, r, fill) => {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}"/>`;
};

const scenes = {
  chess: svg(
    deco([FW.violet, FW.amber]) +
    `<rect x="60" y="118" width="200" height="14" rx="7" fill="#7c6bd8"/>` +
    `<rect x="72" y="104" width="176" height="16" rx="6" fill="#a78bfa"/>` +
    Array.from({ length: 8 }, (_, i) => `<rect x="${72 + i * 22}" y="104" width="22" height="8" fill="${i % 2 ? '#ede9fe' : '#8b5cf6'}"/>`).join('') +
    `<g><circle cx="130" cy="70" r="16" fill="#1e293b"/><rect x="118" y="82" width="24" height="24" rx="8" fill="#1e293b"/><rect x="122" y="60" width="6" height="14" rx="3" fill="#1e293b"/><rect x="132" y="58" width="6" height="16" rx="3" fill="#1e293b"/></g>` +
    `<g><circle cx="196" cy="72" r="15" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/><rect x="184" y="83" width="24" height="23" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/></g>` +
    star(250, 46, 14, FW.amber),
    { bg: '#ede9fe' },
  ),
  checkers: svg(
    deco([FW.pink, FW.amber]) +
    `<rect x="70" y="96" width="180" height="56" rx="14" fill="#9f1239"/>` +
    `<circle cx="110" cy="96" r="26" fill="#ef4444" stroke="#991b1b" stroke-width="4"/>` +
    `<circle cx="110" cy="90" r="26" fill="#f87171" stroke="#991b1b" stroke-width="4"/>` +
    `<circle cx="182" cy="102" r="26" fill="#0f172a" stroke="#020617" stroke-width="4"/>` +
    `<circle cx="182" cy="96" r="26" fill="#334155" stroke="#020617" stroke-width="4"/>` +
    star(238, 52, 13, FW.amber) +
    `<circle cx="240" cy="130" r="14" fill="#fbbf24" stroke="#b45309" stroke-width="4"/><path d="M234 130h12M240 124v12" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>`,
    { bg: '#fce7f3' },
  ),
  'tic-tac-toe': svg(
    deco([FW.sky, FW.pink]) +
    `<g stroke="${FW.ink}" stroke-width="8" stroke-linecap="round">` +
    `<path d="M130 46v88M190 46v88M96 74h128M96 112h128"/></g>` +
    `<g stroke="#0ea5e9" stroke-width="9" stroke-linecap="round"><path d="M104 54l20 20M124 54l-20 20"/></g>` +
    `<circle cx="160" cy="93" r="13" fill="none" stroke="#ec4899" stroke-width="9"/>` +
    `<g stroke="#0ea5e9" stroke-width="9" stroke-linecap="round"><path d="M166 18l20 20M186 118l-20 20"/></g>` +
    star(250, 50, 13, FW.amber),
    { bg: '#e0f2fe' },
  ),
  'connect-four': svg(
    deco([FW.amber, FW.sky]) +
    `<rect x="76" y="46" width="168" height="96" rx="16" fill="#1d4ed8"/>` +
    Array.from({ length: 3 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<circle cx="${112 + c * 32}" cy="${72 + r * 24}" r="11" fill="#dbeafe"/>`).join('')).join('') +
    `<circle cx="112" cy="120" r="11" fill="#ef4444"/><circle cx="144" cy="120" r="11" fill="#ef4444"/><circle cx="176" cy="120" r="11" fill="#ef4444"/><circle cx="208" cy="120" r="11" fill="#facc15"/>` +
    `<circle cx="176" cy="40" r="11" fill="#facc15"/>`,
    { bg: '#dbeafe' },
  ),
  'memory-card': svg(
    deco([FW.violet, FW.mint]) +
    `<g transform="rotate(-8 110 92)"><rect x="70" y="46" width="72" height="96" rx="12" fill="#818cf8"/><rect x="82" y="58" width="48" height="72" rx="8" fill="#a5b4fc"/><circle cx="106" cy="94" r="12" fill="#eef2ff"/></g>` +
    `<g transform="rotate(7 210 92)"><rect x="178" y="46" width="72" height="96" rx="12" fill="#fff" stroke="#c7d2fe" stroke-width="3"/><text x="214" y="106" font-size="44" text-anchor="middle" fill="#ec4899" font-family="system-ui">♥</text></g>` +
    star(60, 40, 11, FW.amber) + star(268, 140, 11, FW.pink),
    { bg: '#ede9fe' },
  ),
  'reaction-test': svg(
    deco([FW.mint, FW.sky]) +
    `<rect x="56" y="62" width="208" height="56" rx="28" fill="#22c55e"/>` +
    `<rect x="56" y="62" width="208" height="56" rx="28" fill="none" stroke="#166534" stroke-width="4"/>` +
    `<circle cx="98" cy="90" r="14" fill="#dcfce7"/>` +
    `<path d="M140 90h90" stroke="#166534" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M210 74l22 16-22 16" fill="none" stroke="#166534" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` +
    star(258, 44, 13, FW.amber) + star(50, 138, 10, FW.sky),
    { bg: '#dcfce7' },
  ),
  'parkour-race': svg(
    deco([FW.amber, FW.mint]) +
    `<rect x="40" y="120" width="70" height="16" rx="8" fill="#f59e0b"/>` +
    `<rect x="140" y="96" width="70" height="16" rx="8" fill="#34d399"/>` +
    `<rect x="236" y="72" width="60" height="16" rx="8" fill="#f472b6"/>` +
    `<circle cx="172" cy="66" r="16" fill="#fbd3b3" stroke="#eab994" stroke-width="3"/>` +
    `<path d="M158 58a16 16 0 0 1 28 0" fill="#3b2f2f"/>` +
    `<path d="M120 130l14-14M96 108l14-14" stroke="${FW.slate}" stroke-width="6" stroke-linecap="round"/>` +
    `<rect x="250" y="34" width="34" height="24" rx="6" fill="${FW.ink}"/><path d="M250 46h34M267 34v24" stroke="#fff" stroke-width="5"/>`,
    { bg: '#fef3c7' },
  ),
  'treasure-hunt': svg(
    deco([FW.amber, FW.pink]) +
    `<rect x="96" y="86" width="128" height="60" rx="12" fill="#b45309"/>` +
    `<path d="M96 92a64 30 0 0 1 128 0v10H96z" fill="#d97706"/>` +
    `<rect x="96" y="98" width="128" height="10" fill="#92400e"/>` +
    `<circle cx="160" cy="112" r="10" fill="#fde047" stroke="#b45309" stroke-width="4"/>` +
    star(80, 52, 14, FW.amber) + star(244, 44, 12, FW.amber) + star(276, 84, 9, FW.pink),
    { bg: '#fef9c3' },
  ),
};

// Fitness activity illustrations
const fitScenes = {
  'push-up': svg(
    deco([FW.mint, FW.sky]) +
    `<path d="M40 132h240" stroke="#86efac" stroke-width="10" stroke-linecap="round"/>` +
    `<circle cx="110" cy="96" r="18" fill="#fbd3b3" stroke="#eab994" stroke-width="3"/>` +
    `<path d="M96 86a18 18 0 0 1 30-2" fill="#1e293b"/>` +
    `<path d="M126 104l36 16 34-6" stroke="#38bdf8" stroke-width="14" stroke-linecap="round" fill="none"/>` +
    `<path d="M132 118l-6 14M196 114l2 18" stroke="#334155" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M210 92q16-10 30 2" stroke="${FW.mintDeep}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    { bg: '#d1fae5' },
  ),
  squat: svg(
    deco([FW.mint, FW.amber]) +
    `<path d="M40 138h240" stroke="#86efac" stroke-width="10" stroke-linecap="round"/>` +
    `<circle cx="160" cy="52" r="18" fill="#fbd3b3" stroke="#eab994" stroke-width="3"/>` +
    `<path d="M146 44a18 0 0 1 30-2" fill="#92400e"/>` +
    `<rect x="146" y="70" width="28" height="34" rx="12" fill="#fb7185"/>` +
    `<path d="M150 104l-14 18 4 16M170 104l14 18-4 16" stroke="#334155" stroke-width="11" stroke-linecap="round" fill="none"/>` +
    `<path d="M146 80l-22 10M174 80l22 10" stroke="#fbd3b3" stroke-width="9" stroke-linecap="round"/>`,
    { bg: '#d1fae5' },
  ),
  plank: svg(
    deco([FW.sky, FW.mint]) +
    `<path d="M40 134h240" stroke="#86efac" stroke-width="10" stroke-linecap="round"/>` +
    `<circle cx="90" cy="92" r="16" fill="#fbd3b3" stroke="#eab994" stroke-width="3"/>` +
    `<path d="M78 84a16 16 0 0 1 26-2" fill="#3b2f2f"/>` +
    `<path d="M104 102l110 20" stroke="#a78bfa" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M108 110l-4 24M210 120l6 16" stroke="#334155" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M240 96q14 8 26 0" stroke="${FW.violetDeep}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    { bg: '#e0f2fe' },
  ),
  'bicep-curl': svg(
    deco([FW.pink, FW.violet]) +
    `<circle cx="160" cy="60" r="20" fill="#fbd3b3" stroke="#eab994" stroke-width="3"/>` +
    `<path d="M145 51a20 20 0 0 1 32-2" fill="#ec4899"/>` +
    `<rect x="142" y="82" width="36" height="42" rx="14" fill="#34d399"/>` +
    `<path d="M148 96l-8 20 14 12" stroke="#fbd3b3" stroke-width="10" fill="none" stroke-linecap="round"/>` +
    `<rect x="150" y="118" width="52" height="10" rx="5" fill="${FW.ink}"/><circle cx="152" cy="123" r="12" fill="#475569"/><circle cx="200" cy="123" r="12" fill="#475569"/>` +
    star(248, 52, 13, FW.amber),
    { bg: '#fce7f3' },
  ),
};

// Avatar shop item illustrations (vector chips)
const shopArt = {
  cap: svg(`<path d="M60 100a50 38 0 0 1 100 0z" fill="#f472b6"/><rect x="52" y="98" width="80" height="12" rx="6" fill="#db2777"/><circle cx="110" cy="62" r="6" fill="#fbcfe8"/>`, { w: 160, h: 140, bg: '#fdf2f8' }),
  glasses: svg(`<circle cx="55" cy="70" r="24" fill="none" stroke="#1e293b" stroke-width="7"/><circle cx="105" cy="70" r="24" fill="none" stroke="#1e293b" stroke-width="7"/><path d="M79 70h2M31 64l-12-8M129 64l12-8" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>`, { w: 160, h: 140, bg: '#f1f5f9' }),
  headphones: svg(`<path d="M40 84a40 40 0 0 1 80 0" fill="none" stroke="#6366f1" stroke-width="10" stroke-linecap="round"/><rect x="30" y="80" width="20" height="34" rx="9" fill="#818cf8"/><rect x="110" y="80" width="20" height="34" rx="9" fill="#818cf8"/>`, { w: 160, h: 140, bg: '#eef2ff' }),
  crown: svg(`<path d="M40 100l6-46 22 18 12-26 12 26 22-18 6 46z" fill="#fbbf24" stroke="#d97706" stroke-width="5" stroke-linejoin="round"/><circle cx="46" cy="56" r="5" fill="#f472b6"/><circle cx="114" cy="56" r="5" fill="#38bdf8"/>`, { w: 160, h: 140, bg: '#fffbeb' }),
};

const shirt = (color) => svg(
  `<path d="M52 44l28-14a30 16 0 0 0 40 0l28 14-14 28-16-8v58H58v-58l-16 8z" fill="${color}" stroke="rgba(0,0,0,0.18)" stroke-width="4" stroke-linejoin="round"/>` +
  `<path d="M92 34a14 8 0 0 1 16 0" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="5"/>`,
  { w: 180, h: 150, bg: '#f8fafc' },
);

const itemArt = {
  'acc-none': svg(`<circle cx="80" cy="66" r="30" fill="none" stroke="#94a3b8" stroke-width="8" stroke-dasharray="10 8"/>`, { w: 160, h: 140, bg: '#f8fafc' }),
  'acc-cap': shopArt.cap,
  'acc-glasses': shopArt.glasses,
  'acc-headphones': shopArt.headphones,
  'acc-crown': shopArt.crown,
  'top-coral': shirt('#fb7185'),
  'top-mint': shirt('#34d399'),
  'top-lavender': shirt('#a78bfa'),
  'top-gold': shirt('#fbbf24'),
};

// Empty-state illustrations
const emptyStates = {
  friends: svg(
    `<circle cx="130" cy="66" r="24" fill="#bae6fd"/><path d="M106 60a24 24 0 0 1 46-4" fill="#7dd3fc"/>` +
    `<circle cx="196" cy="86" r="18" fill="#fbcfe8"/><path d="M110 120q20-24 44-6M182 122q14-16 30-4" stroke="#94a3b8" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    `<path d="M226 44l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#fde047"/>`,
    { w: 320, h: 170, bg: '#f0f9ff' },
  ),
  rooms: svg(
    `<rect x="86" y="58" width="148" height="76" rx="16" fill="#c7d2fe"/><rect x="86" y="58" width="148" height="26" rx="13" fill="#a5b4fc"/>` +
    `<circle cx="120" cy="106" r="10" fill="#eef2ff"/><circle cx="158" cy="106" r="10" fill="#eef2ff"/><circle cx="196" cy="106" r="10" fill="#eef2ff"/>`,
    { w: 320, h: 170, bg: '#eef2ff' },
  ),
  leaderboard: svg(
    `<rect x="90" y="86" width="42" height="52" rx="8" fill="#fdba74"/><rect x="140" y="58" width="42" height="80" rx="8" fill="#fde047"/><rect x="190" y="76" width="42" height="62" rx="8" fill="#93c5fd"/>` +
    star(161, 40, 12, FW.amber),
    { w: 320, h: 170, bg: '#fffbeb' },
  ),
};

export const GAME_ART = scenes;
export const FITNESS_ART = fitScenes;
export const ITEM_ART = itemArt;
export const EMPTY_ART = emptyStates;

// Small avatar-bust SVG for lists (avatar art without a 3D canvas per row).
export function avatarBust(avatar = {}, size = 44) {
  const cfg = { skinColor: '#fbd3b3', hairColor: '#3b2f2f', topColor: '#38bdf8', hairStyle: 'round', ...avatar };
  const hair = cfg.hairStyle === 'spiky'
    ? `<path d="M20 26l4-9 4 6 4-10 4 10 4-6 4 9z" fill="${cfg.hairColor}"/>`
    : cfg.hairStyle === 'twin'
      ? `<path d="M20 26a14 14 0 0 1 28 0z" fill="${cfg.hairColor}"/><circle cx="18" cy="22" r="6" fill="${cfg.hairColor}"/><circle cx="50" cy="22" r="6" fill="${cfg.hairColor}"/>`
      : `<path d="M19 27a15 15 0 0 1 30 0l-3-2-4 2-5-4-6 4-5-3-4 3z" fill="${cfg.hairColor}"/>`;
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 68 68" width="${size}" height="${size}"><circle cx="34" cy="34" r="34" fill="#e0f2fe"/><circle cx="34" cy="30" r="15" fill="${cfg.skinColor}"/>${hair}<path d="M14 66q6-18 20-18t20 18z" fill="${cfg.topColor}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
}