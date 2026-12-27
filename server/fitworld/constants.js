// FitWorld server constants, validation helpers, moderation, and reward catalog.

export const MAX_INSTANCE_CAPACITY = 50;
export const WORLD_BOUNDS = { minX: -48, maxX: 48, minZ: -48, maxZ: 48 };
export const MAX_MOVE_SPEED = 16; // units/sec ceiling for server anti-teleport clamping
export const MAX_CHAT_LENGTH = 180;
export const CHAT_RATE_LIMIT_MS = 900;

export const FITWORLD_ZONES = [
  { id: 'plaza', name: 'FitWorld Plaza', spawn: { x: 0, y: 0, z: 6 }, color: '#60a5fa' },
  { id: 'game-center', name: 'Game Center', spawn: { x: -16, y: 0, z: -12 }, color: '#f472b6' },
  { id: 'board-club', name: 'Board Game Club', spawn: { x: 16, y: 0, z: -12 }, color: '#a78bfa' },
  { id: 'fitness-arena', name: 'Fitness Arena', spawn: { x: 0, y: 0, z: -20 }, color: '#34d399' },
  { id: 'social-lounge', name: 'Social Lounge', spawn: { x: -18, y: 0, z: 10 }, color: '#fbbf24' },
];

export const VALID_ZONE_IDS = new Set(FITWORLD_ZONES.map((z) => z.id));

export const GAME_DEFINITIONS = {
  chess: { id: 'chess', name: 'Cờ vua', category: 'board', minPlayers: 2, maxPlayers: 2, description: 'Luật chuẩn FIDE, xác thực nước đi & chiếu hết trên server.', duration: '10–20 phút', difficulty: 'Trung bình', settings: ['turnTimeSec', 'allowDrawOffer'] },
  checkers: { id: 'checkers', name: 'Cờ đam', category: 'board', minPlayers: 2, maxPlayers: 2, description: 'Cờ đam 8×8: bắt quân bắt buộc, ăn liên hoàn và phong vua.', duration: '8–15 phút', difficulty: 'Cơ bản', settings: ['forcedCapture', 'turnTimeSec'] },
  'tic-tac-toe': { id: 'tic-tac-toe', name: 'Cờ caro 3×3', category: 'board', minPlayers: 2, maxPlayers: 2, description: 'Nhanh gọn, xếp 3 quân liên tiếp để thắng.', duration: '2–3 phút', difficulty: 'Dễ', settings: ['rounds', 'turnTimeSec'] },
  'connect-four': { id: 'connect-four', name: 'Nối 4 quân', category: 'board', minPlayers: 2, maxPlayers: 2, description: 'Thả quân theo cột, nối 4 quân ngang/dọc/chéo.', duration: '3–6 phút', difficulty: 'Cơ bản', settings: ['rounds', 'turnTimeSec'] },
  'memory-card': { id: 'memory-card', name: 'Lật bài trí nhớ', category: 'card', minPlayers: 2, maxPlayers: 4, description: 'Tìm cặp bài giống nhau theo lượt (không cá cược).', duration: '4–8 phút', difficulty: 'Dễ', settings: ['deckPairs', 'turnTimeSec'] },
  'reaction-test': { id: 'reaction-test', name: 'Thử thách phản xạ', category: 'mini', minPlayers: 2, maxPlayers: 6, description: 'Server phát tín hiệu ngẫu nhiên, so tốc độ phản xạ ms.', duration: '1–2 phút', difficulty: 'Dễ', settings: ['rounds', 'minDelayMs', 'maxDelayMs'] },
  'parkour-race': { id: 'parkour-race', name: 'Parkour Race', category: 'mini', minPlayers: 2, maxPlayers: 8, description: 'Đua parkour nhiều người: checkpoint, nhảy nền và tính giờ trên server.', duration: '2–4 phút', difficulty: 'Trung bình', settings: ['timeLimitSec'] },
  'treasure-hunt': { id: 'treasure-hunt', name: 'Treasure Hunt', category: 'mini', minPlayers: 2, maxPlayers: 8, description: 'Săn kho báu: thu thập vật phẩm nhanh nhất, đồng bộ giữa mọi người chơi.', duration: '3–5 phút', difficulty: 'Dễ', settings: ['targetCount', 'timeLimitSec'] },
};

export const VALID_ROOM_VISIBILITY = new Set(['public', 'private', 'friends', 'invite']);
export const VALID_ROOM_PHASES = new Set(['waiting', 'configuring', 'ready_check', 'starting', 'playing', 'finished', 'closed']);

export const VALID_ANIMATIONS = new Set([
  'idle', 'walk', 'run', 'jump', 'fall', 'land', 'sit', 'wave', 'cheer', 'dance', 'sad', 'laugh', 'interact',
]);

export const QUICK_MESSAGES = [
  'Xin chào mọi người! 👋',
  'Ai chơi cờ vua không? ♟️',
  'Tạo phòng mini game đi nào! 🎮',
  'Chơi hay lắm! 🎉',
  'Đợi mình một chút nhé!',
  'Cảm ơn bạn nhiều! ✨',
  'Đi Fitness Arena tập nhẹ không? 💪',
  'Chúc mọi người buổi tập vui vẻ!',
];

export const EMOTES = [
  { id: 'wave', label: 'Vẫy tay', emoji: '👋' },
  { id: 'cheer', label: 'Cổ vũ', emoji: '🎉' },
  { id: 'dance', label: 'Nhảy múa', emoji: '💃' },
  { id: 'heart', label: 'Thả tim', emoji: '💖' },
  { id: 'smile', label: 'Cười tươi', emoji: '😊' },
  { id: 'muscle', label: 'Cố lên', emoji: '💪' },
];

export const DEFAULT_AVATAR = {
  skinColor: '#fbd3b3',
  hairStyle: 'round', // round | bob | spiky | twin
  hairColor: '#3b2f2f',
  faceStyle: 'happy', // happy | wink | cool | shy
  topColor: '#38bdf8',
  bottomColor: '#334155',
  shoeColor: '#f8fafc',
  accessory: 'none', // none | cap | glasses | headphones | crown
};

export const SHOP_ITEMS = [
  { id: 'acc-none', slot: 'accessory', name: 'Mặc định', unlockXp: 0, free: true },
  { id: 'acc-cap', slot: 'accessory', name: 'Mũ lưỡi trai Pastel', unlockXp: 0, free: true },
  { id: 'acc-glasses', slot: 'accessory', name: 'Kính tròn thời trang', unlockXp: 50, free: false },
  { id: 'acc-headphones', slot: 'accessory', name: 'Tai nghe Studio', unlockXp: 120, free: false },
  { id: 'acc-crown', slot: 'accessory', name: 'Vương miện Tinh Anh', unlockXp: 300, free: false },
  { id: 'top-coral', slot: 'topColor', name: 'Áo San Hô', value: '#fb7185', unlockXp: 0, free: true },
  { id: 'top-mint', slot: 'topColor', name: 'Áo Bạc Hà', value: '#34d399', unlockXp: 0, free: true },
  { id: 'top-lavender', slot: 'topColor', name: 'Áo Oải Hương', value: '#a78bfa', unlockXp: 80, free: false },
  { id: 'top-gold', slot: 'topColor', name: 'Áo Nắng Vàng', value: '#fbbf24', unlockXp: 180, free: false },
];

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const HAIR_STYLES = new Set(['round', 'bob', 'spiky', 'twin']);
const FACE_STYLES = new Set(['happy', 'wink', 'cool', 'shy']);
const ACCESSORIES = new Set(['none', 'cap', 'glasses', 'headphones', 'crown']);

export function sanitizeAvatar(raw = {}) {
  const input = raw && typeof raw === 'object' ? raw : {};
  return {
    skinColor: HEX_COLOR_RE.test(input.skinColor) ? input.skinColor : DEFAULT_AVATAR.skinColor,
    hairStyle: HAIR_STYLES.has(input.hairStyle) ? input.hairStyle : DEFAULT_AVATAR.hairStyle,
    hairColor: HEX_COLOR_RE.test(input.hairColor) ? input.hairColor : DEFAULT_AVATAR.hairColor,
    faceStyle: FACE_STYLES.has(input.faceStyle) ? input.faceStyle : DEFAULT_AVATAR.faceStyle,
    topColor: HEX_COLOR_RE.test(input.topColor) ? input.topColor : DEFAULT_AVATAR.topColor,
    bottomColor: HEX_COLOR_RE.test(input.bottomColor) ? input.bottomColor : DEFAULT_AVATAR.bottomColor,
    shoeColor: HEX_COLOR_RE.test(input.shoeColor) ? input.shoeColor : DEFAULT_AVATAR.shoeColor,
    accessory: ACCESSORIES.has(input.accessory) ? input.accessory : DEFAULT_AVATAR.accessory,
  };
}

export function sanitizeDisplayName(raw, fallback = 'Bạn FitWorld') {
  const cleaned = String(raw || '').replace(/[<>"'`\u0000-\u001f]/g, '').trim().slice(0, 32);
  return cleaned.length >= 1 ? cleaned : fallback;
}

const BLOCKED_WORDS = ['địt', 'đụ', 'lồn', 'cặc', 'chó đẻ', 'dm', 'vcl', 'fuck', 'shit', 'bitch'];

export function moderateChatMessage(raw) {
  let text = String(raw || '').replace(/\s+/g, ' ').replace(/[\u0000-\u001f]/g, '').trim();
  if (!text) return { ok: false, reason: 'empty', text: '' };
  if (text.length > MAX_CHAT_LENGTH) text = text.slice(0, MAX_CHAT_LENGTH);
  let flagged = false;
  for (const word of BLOCKED_WORDS) {
    const pattern = new RegExp(`(^|\\s)${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$|[!?.,])`, 'gi');
    if (pattern.test(text)) {
      flagged = true;
      text = text.replace(pattern, (match) => match.replace(new RegExp(word, 'i'), '***'));
    }
  }
  return { ok: true, flagged, text };
}

export function computeMatchPoints({ gameType = 'chess', winnerId = null, playerIds = [], outcome = 'completed', rounds = 1 } = {}) {
  const points = {};
  const roundCount = Math.max(1, Math.min(5, Number(rounds) || 1));
  for (const id of playerIds) {
    if (!id) continue;
    if (!winnerId) points[id] = 4 * roundCount;
    else if (id === winnerId) points[id] = 10 * roundCount;
    else points[id] = outcome === 'abandoned' ? 1 : 3 * roundCount;
  }
  if (gameType === 'reaction-test' && winnerId) points[winnerId] = 8 * roundCount;
  return points;
}

export function levelFromXp(xp = 0) {
  const safeXp = Math.max(0, Number(xp) || 0);
  return Math.max(1, Math.floor(safeXp / 100) + 1);
}
