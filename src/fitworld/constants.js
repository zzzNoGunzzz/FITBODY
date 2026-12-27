// FitWorld frontend constants (kept in sync with server/fitworld/constants.js).

import { FITNESS_ART, GAME_ART, ITEM_ART } from './assets/art.js';

export const MAX_INSTANCE_CAPACITY = 50;

export const FITWORLD_ZONES = [
  { id: 'plaza', name: 'FitWorld Plaza', shortName: 'Plaza', spawn: { x: 0, z: 6 }, portal: { x: 0, z: 0 }, color: '#60a5fa', desc: 'Quảng trường trung tâm' },
  { id: 'game-center', name: 'Game Center', shortName: 'Games', spawn: { x: -16, z: -12 }, portal: { x: -16, z: -12 }, color: '#f472b6', desc: 'Mini games nhiều người' },
  { id: 'board-club', name: 'Board Game Club', shortName: 'Cờ & Bài', spawn: { x: 16, z: -12 }, portal: { x: 16, z: -12 }, color: '#a78bfa', desc: 'Cờ vua, Cờ đam, Caro, Nối 4, Bài trí nhớ' },
  { id: 'fitness-arena', name: 'Fitness Arena', shortName: 'Fitness', spawn: { x: 0, z: -20 }, portal: { x: 0, z: -20 }, color: '#34d399', desc: 'Thử thách AI tự nguyện' },
  { id: 'social-lounge', name: 'Social Lounge', shortName: 'Lounge', spawn: { x: -18, z: 10 }, portal: { x: -18, z: 10 }, color: '#fbbf24', desc: 'Trò chuyện & kết bạn' },
];

export const LANDMARK_INTERACTIONS = [
  { id: 'game-center', label: 'Mở Game Center', x: -16, z: -12, radius: 6, action: 'games' },
  { id: 'board-club', label: 'Vào Board Game Club', x: 16, z: -12, radius: 6, action: 'board' },
  { id: 'fitness-arena', label: 'Vào Fitness Arena', x: 0, z: -20, radius: 6, action: 'fitness' },
  { id: 'social-lounge', label: 'Mở Social Lounge', x: -18, z: 10, radius: 6, action: 'social' },
  { id: 'shop', label: 'Mở Avatar Shop', x: 18, z: 10, radius: 5.5, action: 'shop' },
  { id: 'leaderboard', label: 'Xem Bảng Xếp Hạng', x: 11, z: 2, radius: 4.5, action: 'leaderboard' },
  { id: 'npc-mia', label: 'Chào hỏi NPC Mia', x: -14, z: 6.5, radius: 3, action: 'npc', npcId: 'mia' },
  { id: 'npc-leo', label: 'Chào hỏi NPC Leo', x: -12.5, z: -8.5, radius: 3, action: 'npc', npcId: 'leo' },
  { id: 'checkin-board', label: 'Check-in tại Plaza', x: 5.4, z: 5.4, radius: 2.8, action: 'checkin' },
];

export const GAMES_CATALOG = [
  { id: 'chess', name: 'Cờ vua', category: 'board', minPlayers: 2, maxPlayers: 2, players: '2 người', emoji: '♟️', duration: '10–20 phút', difficulty: 'Trung bình', desc: 'Luật chuẩn FIDE, chiếu & chiếu hết xác thực server.' },
  { id: 'checkers', name: 'Cờ đam', category: 'board', minPlayers: 2, maxPlayers: 2, players: '2 người', emoji: '🔴', duration: '8–15 phút', difficulty: 'Cơ bản', desc: 'Bắt quân bắt buộc, ăn liên hoàn và phong vua.' },
  { id: 'tic-tac-toe', name: 'Cờ caro 3×3', category: 'board', minPlayers: 2, maxPlayers: 2, players: '2 người', emoji: '❌', duration: '2–3 phút', difficulty: 'Dễ', desc: 'Nhanh gọn, 3 quân liên tiếp để thắng.' },
  { id: 'connect-four', name: 'Nối 4 quân', category: 'board', minPlayers: 2, maxPlayers: 2, players: '2 người', emoji: '🟡', duration: '3–6 phút', difficulty: 'Cơ bản', desc: 'Thả quân theo cột, nối 4 quân thẳng/chéo.' },
  { id: 'memory-card', name: 'Lật bài trí nhớ', category: 'card', minPlayers: 2, maxPlayers: 4, players: '2–4 người', emoji: '🃏', duration: '4–8 phút', difficulty: 'Dễ', desc: 'Ghép cặp lá bài theo lượt (không cá cược).' },
  { id: 'reaction-test', name: 'Thử thách phản xạ', category: 'mini', minPlayers: 2, maxPlayers: 6, players: '2–6 người', emoji: '⚡', duration: '1–2 phút', difficulty: 'Dễ', desc: 'Bấm ngay khi server bật tín hiệu xanh!' },
  { id: 'parkour-race', name: 'Parkour Race', category: 'mini', minPlayers: 2, maxPlayers: 8, players: '2–8 người', emoji: '🏃', duration: '2–4 phút', difficulty: 'Trung bình', desc: 'Đua parkour: checkpoint, nhảy nền, server tính giờ & xếp hạng.' },
  { id: 'treasure-hunt', name: 'Treasure Hunt', category: 'mini', minPlayers: 2, maxPlayers: 8, players: '2–8 người', emoji: '💎', duration: '3–5 phút', difficulty: 'Dễ', desc: 'Săn kho báu: thu thập vật phẩm nhanh nhất, đồng bộ toàn phòng.' },
].map((g) => ({ ...g, art: GAME_ART[g.id] || '' }));

export const ROOM_VISIBILITIES = [
  { id: 'public', label: 'Công khai' },
  { id: 'private', label: 'Riêng tư' },
  { id: 'friends', label: 'Chỉ bạn bè' },
  { id: 'invite', label: 'Chỉ được mời' },
];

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
  hairStyle: 'round',
  hairColor: '#3b2f2f',
  faceStyle: 'happy',
  topColor: '#38bdf8',
  bottomColor: '#334155',
  shoeColor: '#f8fafc',
  accessory: 'none',
};

export const AVATAR_OPTIONS = {
  skinColors: ['#fde2cc', '#fbd3b3', '#eab994', '#c9936d', '#8d5b3e'],
  hairColors: ['#3b2f2f', '#1e293b', '#92400e', '#f59e0b', '#ec4899', '#6366f1', '#22d3ee'],
  hairStyles: [
    { id: 'round', label: 'Tròn dễ thương' },
    { id: 'bob', label: 'Tóc ngắn Bob' },
    { id: 'spiky', label: 'Năng động' },
    { id: 'twin', label: 'Búi đôi' },
  ],
  faceStyles: [
    { id: 'happy', label: 'Vui vẻ' },
    { id: 'wink', label: 'Nháy mắt' },
    { id: 'cool', label: 'Tự tin' },
    { id: 'shy', label: 'Dễ thương' },
  ],
  topColors: ['#38bdf8', '#fb7185', '#34d399', '#a78bfa', '#fbbf24', '#f472b6', '#60a5fa'],
  bottomColors: ['#334155', '#1e293b', '#475569', '#6366f1', '#0f766e'],
  shoeColors: ['#f8fafc', '#fb7185', '#38bdf8', '#fbbf24', '#1e293b'],
  accessories: [
    { id: 'none', label: 'Không', unlockXp: 0 },
    { id: 'cap', label: 'Mũ lưỡi trai', unlockXp: 0 },
    { id: 'glasses', label: 'Kính tròn', unlockXp: 50 },
    { id: 'headphones', label: 'Tai nghe', unlockXp: 120 },
    { id: 'crown', label: 'Vương miện', unlockXp: 300 },
  ],
};

export const SHOP_ITEMS = [
  { id: 'acc-none', slot: 'accessory', value: 'none', name: 'Mặc định', unlockXp: 0, free: true },
  { id: 'acc-cap', slot: 'accessory', value: 'cap', name: 'Mũ lưỡi trai Pastel', unlockXp: 0, free: true },
  { id: 'acc-glasses', slot: 'accessory', value: 'glasses', name: 'Kính tròn thời trang', unlockXp: 50, free: false },
  { id: 'acc-headphones', slot: 'accessory', value: 'headphones', name: 'Tai nghe Studio', unlockXp: 120, free: false },
  { id: 'acc-crown', slot: 'accessory', value: 'crown', name: 'Vương miện Tinh Anh', unlockXp: 300, free: false },
  { id: 'top-coral', slot: 'topColor', value: '#fb7185', name: 'Áo San Hô', unlockXp: 0, free: true },
  { id: 'top-mint', slot: 'topColor', value: '#34d399', name: 'Áo Bạc Hà', unlockXp: 0, free: true },
  { id: 'top-lavender', slot: 'topColor', value: '#a78bfa', name: 'Áo Oải Hương', unlockXp: 80, free: false },
  { id: 'top-gold', slot: 'topColor', value: '#fbbf24', name: 'Áo Nắng Vàng', unlockXp: 180, free: false },
].map((item) => ({ ...item, art: ITEM_ART[item.id] || '' }));

export const VOLUNTARY_CHALLENGES = [
  { id: 'push-up', label: 'Chống đẩy nhẹ', target: 5, unit: 'lần', desc: 'Tùy chọn vui sau trận đấu — có thể bỏ qua bất cứ lúc nào.', how: 'Đặt tay rộng hơn vai, hạ người xuống rồi đẩy lên. AI sẽ đếm từng lần hợp lệ.' },
  { id: 'squat', label: 'Squat thư giãn', target: 8, unit: 'lần', desc: 'Giãn cơ chân nhẹ nhàng với AI đếm rep.', how: 'Đứng rộng vai, hạ hông như ngồi ghế, lưng thẳng. Giữ nhịp thở đều.' },
  { id: 'plank', label: 'Plank nhanh', target: 20, unit: 'giây', desc: 'Giữ core 20 giây, dừng ngay khi thấy mỏi.', how: 'Chống khuỷu tay, người thẳng một đường. Dừng ngay khi mệt — không cần chịu đựng.' },
  { id: 'bicep-curl', label: 'Curl tay nhẹ', target: 8, unit: 'lần', desc: 'Vận động tay nhẹ nhàng không cần tạ nặng.', how: 'Uốn khuỷu tay đưa tay lên vai rồi hạ chậm. Có thể dùng chai nước thay tạ.' },
].map((ch) => ({ ...ch, art: FITNESS_ART[ch.id] || '' }));
