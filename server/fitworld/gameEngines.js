// Server-authoritative game engines for FitWorld Game Center & Board Game Club.
// All move validation, turn management, win/draw detection, and hidden card state
// are enforced strictly on the server. No client-reported results are ever trusted.

import { Chess } from 'chess.js';

// ---------------------------------------------------------------------------
// 1. CHESS (Full FIDE rules via chess.js)
// ---------------------------------------------------------------------------

export function createChessGame(playerIds) {
  const chess = new Chess();
  return {
    type: 'chess',
    chess,
    players: { w: playerIds[0], b: playerIds[1] },
    status: 'playing', // playing | finished
    winnerId: null,
    outcome: null, // checkmate | stalemate | draw | resign
    history: [],
    startedAt: Date.now(),
    endedAt: null,
  };
}

export function applyChessMove(state, userId, action) {
  if (state.status !== 'playing') return { ok: false, error: 'Trận đấu đã kết thúc.' };

  if (action.kind === 'resign') {
    const loserColor = state.players.w === userId ? 'w' : state.players.b === userId ? 'b' : null;
    if (!loserColor) return { ok: false, error: 'Bạn không thuộc trận đấu này.' };
    const winnerColor = loserColor === 'w' ? 'b' : 'w';
    state.status = 'finished';
    state.winnerId = state.players[winnerColor];
    state.outcome = 'resign';
    state.endedAt = Date.now();
    return { ok: true, finished: true };
  }

  const turnColor = state.chess.turn();
  if (state.players[turnColor] !== userId) {
    return { ok: false, error: 'Chưa đến lượt của bạn.' };
  }

  try {
    const move = state.chess.move({
      from: String(action.from || ''),
      to: String(action.to || ''),
      promotion: action.promotion ? String(action.promotion).toLowerCase() : 'q',
    });
    if (!move) return { ok: false, error: 'Nước đi không hợp lệ.' };
    state.history.push({ san: move.san, from: move.from, to: move.to, color: move.color, by: userId });

    if (state.chess.isCheckmate()) {
      state.status = 'finished';
      state.winnerId = userId;
      state.outcome = 'checkmate';
      state.endedAt = Date.now();
    } else if (state.chess.isDraw() || state.chess.isStalemate() || state.chess.isThreefoldRepetition() || state.chess.isInsufficientMaterial()) {
      state.status = 'finished';
      state.winnerId = null;
      state.outcome = state.chess.isStalemate() ? 'stalemate' : 'draw';
      state.endedAt = Date.now();
    }
    return { ok: true, move, finished: state.status === 'finished' };
  } catch {
    return { ok: false, error: 'Nước đi không hợp lệ.' };
  }
}

export function serializeChess(state) {
  return {
    type: 'chess',
    fen: state.chess.fen(),
    turn: state.chess.turn(),
    players: state.players,
    inCheck: state.chess.inCheck(),
    status: state.status,
    winnerId: state.winnerId,
    outcome: state.outcome,
    history: state.history,
    startedAt: state.startedAt,
    endedAt: state.endedAt,
  };
}

// ---------------------------------------------------------------------------
// 2. TIC TAC TOE (3x3)
// ---------------------------------------------------------------------------

const TTT_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function createTicTacToeGame(playerIds) {
  return {
    type: 'tic-tac-toe',
    board: Array(9).fill(null),
    players: { X: playerIds[0], O: playerIds[1] },
    turn: 'X',
    status: 'playing',
    winnerId: null,
    winLine: null,
    outcome: null,
    startedAt: Date.now(),
    endedAt: null,
  };
}

export function applyTicTacToeMove(state, userId, action) {
  if (state.status !== 'playing') return { ok: false, error: 'Trận đấu đã kết thúc.' };
  if (action.kind === 'resign') {
    const opp = state.players.X === userId ? state.players.O : state.players.X;
    state.status = 'finished';
    state.winnerId = opp;
    state.outcome = 'resign';
    state.endedAt = Date.now();
    return { ok: true, finished: true };
  }
  if (state.players[state.turn] !== userId) return { ok: false, error: 'Chưa đến lượt của bạn.' };
  const idx = Number(action.index);
  if (!Number.isInteger(idx) || idx < 0 || idx > 8) return { ok: false, error: 'Ô không hợp lệ.' };
  if (state.board[idx] !== null) return { ok: false, error: 'Ô này đã được đánh.' };

  state.board[idx] = state.turn;
  const line = TTT_LINES.find(([a, b, c]) => state.board[a] && state.board[a] === state.board[b] && state.board[a] === state.board[c]);
  if (line) {
    state.status = 'finished';
    state.winnerId = userId;
    state.winLine = line;
    state.outcome = 'win';
    state.endedAt = Date.now();
  } else if (state.board.every(Boolean)) {
    state.status = 'finished';
    state.winnerId = null;
    state.outcome = 'draw';
    state.endedAt = Date.now();
  } else {
    state.turn = state.turn === 'X' ? 'O' : 'X';
  }
  return { ok: true, finished: state.status === 'finished' };
}

// ---------------------------------------------------------------------------
// 3. CONNECT FOUR (7 columns x 6 rows)
// ---------------------------------------------------------------------------

const C4_ROWS = 6;
const C4_COLS = 7;

export function createConnectFourGame(playerIds) {
  return {
    type: 'connect-four',
    board: Array.from({ length: C4_ROWS }, () => Array(C4_COLS).fill(null)),
    players: { R: playerIds[0], Y: playerIds[1] },
    turn: 'R',
    status: 'playing',
    winnerId: null,
    outcome: null,
    lastDrop: null,
    startedAt: Date.now(),
    endedAt: null,
  };
}

function checkC4Win(board, row, col, sym) {
  const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (const [dr, dc] of dirs) {
    let count = 1;
    for (const sign of [-1, 1]) {
      let r = row + dr * sign;
      let c = col + dc * sign;
      while (r >= 0 && r < C4_ROWS && c >= 0 && c < C4_COLS && board[r][c] === sym) {
        count += 1;
        r += dr * sign;
        c += dc * sign;
      }
    }
    if (count >= 4) return true;
  }
  return false;
}

export function applyConnectFourMove(state, userId, action) {
  if (state.status !== 'playing') return { ok: false, error: 'Trận đấu đã kết thúc.' };
  if (action.kind === 'resign') {
    const opp = state.players.R === userId ? state.players.Y : state.players.R;
    state.status = 'finished';
    state.winnerId = opp;
    state.outcome = 'resign';
    state.endedAt = Date.now();
    return { ok: true, finished: true };
  }
  if (state.players[state.turn] !== userId) return { ok: false, error: 'Chưa đến lượt của bạn.' };
  const col = Number(action.col);
  if (!Number.isInteger(col) || col < 0 || col >= C4_COLS) return { ok: false, error: 'Cột không hợp lệ.' };

  let row = -1;
  for (let r = C4_ROWS - 1; r >= 0; r -= 1) {
    if (state.board[r][col] === null) {
      row = r;
      break;
    }
  }
  if (row < 0) return { ok: false, error: 'Cột này đã đầy.' };

  state.board[row][col] = state.turn;
  state.lastDrop = { row, col, sym: state.turn };

  if (checkC4Win(state.board, row, col, state.turn)) {
    state.status = 'finished';
    state.winnerId = userId;
    state.outcome = 'win';
    state.endedAt = Date.now();
  } else if (state.board[0].every(Boolean)) {
    state.status = 'finished';
    state.winnerId = null;
    state.outcome = 'draw';
    state.endedAt = Date.now();
  } else {
    state.turn = state.turn === 'R' ? 'Y' : 'R';
  }
  return { ok: true, finished: state.status === 'finished' };
}

// ---------------------------------------------------------------------------
// 4. CHECKERS (8x8 diagonal moves, captures & kings)
// ---------------------------------------------------------------------------

export function createCheckersGame(playerIds, config = {}) {
  const board = Array.from({ length: 8 }, () => Array(8).fill(null));
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if ((r + c) % 2 === 1) board[r][c] = { color: 'b', king: false };
    }
  }
  for (let r = 5; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if ((r + c) % 2 === 1) board[r][c] = { color: 'r', king: false };
    }
  }
  return {
    type: 'checkers',
    board,
    players: { r: playerIds[0], b: playerIds[1] }, // r moves up (row-1), b moves down (row+1)
    turn: 'r',
    status: 'playing',
    winnerId: null,
    outcome: null,
    continuation: null,
    forcedCapture: config.forcedCapture !== false && process.env.FITWORLD_ENFORCE_FORCED_CAPTURE !== 'false',
    ruleVariant: 'English draughts · bắt quân bắt buộc · ăn liên hoàn',
    startedAt: Date.now(),
    endedAt: null,
  };
}

function getCheckersDirs(piece) {
  if (piece.king) return [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  return piece.color === 'r' ? [[-1, -1], [-1, 1]] : [[1, -1], [1, 1]];
}

function hasAnyCheckersCapture(board, color) {
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const p = board[r][c];
      if (p && p.color === color && hasCheckersJumpFrom(board, r, c, p)) return true;
    }
  }
  return false;
}

function hasCheckersJumpFrom(board, r, c, piece) {
  for (const [dr, dc] of getCheckersDirs(piece)) {
    const nr = r + dr;
    const nc = c + dc;
    const jr = r + dr * 2;
    const jc = c + dc * 2;
    if (jr >= 0 && jr < 8 && jc >= 0 && jc < 8 && board[nr]?.[nc] && board[nr][nc].color !== piece.color && !board[jr][jc]) return true;
  }
  return false;
}

function hasAnyCheckersMove(board, color) {
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const p = board[r][c];
      if (!p || p.color !== color) continue;
      for (const [dr, dc] of getCheckersDirs(p)) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && !board[nr][nc]) return true;
        const jr = r + dr * 2;
        const jc = c + dc * 2;
        if (
          jr >= 0 && jr < 8 && jc >= 0 && jc < 8
          && board[nr]?.[nc] && board[nr][nc].color !== color
          && !board[jr][jc]
        ) return true;
      }
    }
  }
  return false;
}

export function applyCheckersMove(state, userId, action) {
  if (state.status !== 'playing') return { ok: false, error: 'Trận đấu đã kết thúc.' };
  if (action.kind === 'resign') {
    const opp = state.players.r === userId ? state.players.b : state.players.r;
    state.status = 'finished';
    state.winnerId = opp;
    state.outcome = 'resign';
    state.endedAt = Date.now();
    return { ok: true, finished: true };
  }
  if (state.players[state.turn] !== userId) return { ok: false, error: 'Chưa đến lượt của bạn.' };
  const fromR = Number(action.fromR);
  const fromC = Number(action.fromC);
  const toR = Number(action.toR);
  const toC = Number(action.toC);
  if ([fromR, fromC, toR, toC].some((v) => !Number.isInteger(v) || v < 0 || v > 7)) {
    return { ok: false, error: 'Tọa độ không hợp lệ.' };
  }
  const piece = state.board[fromR][fromC];
  if (!piece || piece.color !== state.turn) return { ok: false, error: 'Không có quân hợp lệ.' };
  if (state.board[toR][toC]) return { ok: false, error: 'Ô đích đã có quân.' };

  const dr = toR - fromR;
  const dc = toC - fromC;
  const dirs = getCheckersDirs(piece);
  const isStep = Math.abs(dr) === 1 && Math.abs(dc) === 1 && dirs.some(([r, c]) => r === dr && c === dc);
  const isJump = Math.abs(dr) === 2 && Math.abs(dc) === 2 && dirs.some(([r, c]) => r === dr / 2 && c === dc / 2);

  // Standard English draughts: captures are mandatory when any capture exists.
  const anyCapture = state.forcedCapture !== false && hasAnyCheckersCapture(state.board, state.turn);
  if (anyCapture && !isJump) return { ok: false, error: 'Luật bắt quân: bạn phải thực hiện nước ăn quân.' };
  if (!isStep && !isJump) return { ok: false, error: 'Nước đi không hợp lệ.' };
  if (state.continuation && !isJump) return { ok: false, error: 'Bạn còn lượt ăn quân liên hoàn.' };
  if (state.continuation && (fromR !== state.continuation.row || fromC !== state.continuation.col)) {
    return { ok: false, error: 'Phải tiếp tục ăn quân bằng quân vừa đi.' };
  }

  if (isJump) {
    const midR = fromR + dr / 2;
    const midC = fromC + dc / 2;
    const midPiece = state.board[midR][midC];
    if (!midPiece || midPiece.color === state.turn) return { ok: false, error: 'Cần có quân đối thủ để ăn.' };
    state.board[midR][midC] = null;
  }

  state.board[fromR][fromC] = null;
  const crowned = (piece.color === 'r' && toR === 0) || (piece.color === 'b' && toR === 7);
  const movedPiece = { ...piece, king: piece.king || crowned };
  state.board[toR][toC] = movedPiece;

  // Multi-capture continuation: the same piece may keep jumping before turn passes.
  if (isJump && !crowned && hasCheckersJumpFrom(state.board, toR, toC, movedPiece)) {
    state.continuation = { row: toR, col: toC };
    return { ok: true, finished: false, continuation: true };
  }
  state.continuation = null;

  const oppColor = state.turn === 'r' ? 'b' : 'r';
  if (!hasAnyCheckersMove(state.board, oppColor)) {
    state.status = 'finished';
    state.winnerId = userId;
    state.outcome = 'win';
    state.endedAt = Date.now();
  } else {
    state.turn = oppColor;
  }
  return { ok: true, finished: state.status === 'finished' };
}

// ---------------------------------------------------------------------------
// 5. MEMORY CARD (Server-shuffled, hidden faces sent to clients)
// ---------------------------------------------------------------------------

const MEMORY_SYMBOLS = ['🍎', '🚀', '⚽', '🎵', '🌟', '🐱', '🍀', '🎯'];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createMemoryCardGame(playerIds, config = {}) {
  const pairCount = Math.max(4, Math.min(MEMORY_SYMBOLS.length, Math.floor(Number(config.deckPairs) || MEMORY_SYMBOLS.length)));
  const symbols = MEMORY_SYMBOLS.slice(0, pairCount);
  const deck = shuffle([...symbols, ...symbols]).map((symbol, index) => ({
    index,
    symbol,
    matched: false,
    matchedBy: null,
  }));
  const scores = {};
  playerIds.forEach((id) => { scores[id] = 0; });
  return {
    type: 'memory-card',
    deck,
    playerIds: [...playerIds],
    turnIndex: 0,
    flipped: [], // up to 2 currently revealed indexes
    pendingHide: false,
    scores,
    status: 'playing',
    winnerId: null,
    outcome: null,
    startedAt: Date.now(),
    endedAt: null,
  };
}

export function applyMemoryMove(state, userId, action) {
  if (state.status !== 'playing') return { ok: false, error: 'Trận đấu đã kết thúc.' };
  if (action.kind === 'resign') {
    const remaining = state.playerIds.filter((id) => id !== userId);
    state.status = 'finished';
    state.winnerId = remaining[0] || null;
    state.outcome = 'resign';
    state.endedAt = Date.now();
    return { ok: true, finished: true };
  }

  // Acknowledge hiding mismatched cards before next turn proceeds.
  if (state.pendingHide && action.kind === 'ack-hide') {
    if (state.playerIds[state.turnIndex] !== userId) return { ok: false, error: 'Chỉ người đang mở bài được xác nhận.' };
    state.flipped = [];
    state.pendingHide = false;
    state.turnIndex = (state.turnIndex + 1) % state.playerIds.length;
    return { ok: true, finished: false };
  }

  const activeUser = state.playerIds[state.turnIndex];
  if (activeUser !== userId) return { ok: false, error: 'Chưa đến lượt của bạn.' };
  if (state.pendingHide) return { ok: false, error: 'Đang ẩn cặp bài trước khi chuyển lượt.' };

  const index = Number(action.index);
  const card = state.deck[index];
  if (!card || card.matched || state.flipped.includes(index)) {
    return { ok: false, error: 'Lá bài không hợp lệ.' };
  }

  state.flipped.push(index);
  if (state.flipped.length === 2) {
    const [a, b] = state.flipped.map((i) => state.deck[i]);
    if (a.symbol === b.symbol) {
      a.matched = true;
      b.matched = true;
      a.matchedBy = userId;
      b.matchedBy = userId;
      state.scores[userId] = (state.scores[userId] || 0) + 1;
      state.flipped = [];
      if (state.deck.every((c) => c.matched)) {
        state.status = 'finished';
        const sorted = Object.entries(state.scores).sort((x, y) => y[1] - x[1]);
        state.winnerId = sorted[0]?.[1] === sorted[1]?.[1] ? null : sorted[0]?.[0] || null;
        state.outcome = state.winnerId ? 'win' : 'draw';
        state.endedAt = Date.now();
      }
      return { ok: true, match: true, finished: state.status === 'finished' };
    }
    state.pendingHide = true;
    return { ok: true, match: false, pendingHide: true, finished: false };
  }
  return { ok: true, finished: false };
}

export function serializeMemory(state) {
  return {
    type: 'memory-card',
    playerIds: state.playerIds,
    turnUserId: state.playerIds[state.turnIndex],
    scores: state.scores,
    pendingHide: state.pendingHide,
    flipped: state.flipped,
    // Hide unflipped/unmatched symbols so clients cannot cheat via DevTools!
    cards: state.deck.map((c) => ({
      index: c.index,
      matched: c.matched,
      matchedBy: c.matchedBy,
      symbol: c.matched || state.flipped.includes(c.index) ? c.symbol : null,
    })),
    status: state.status,
    winnerId: state.winnerId,
    outcome: state.outcome,
    startedAt: state.startedAt,
    endedAt: state.endedAt,
  };
}

// ---------------------------------------------------------------------------
// 6. REACTION TEST (Server-timed go signal, anti-cheat early click check)
// ---------------------------------------------------------------------------

export function createReactionGame(playerIds, config = {}) {
  const minDelayMs = Math.max(600, Math.min(5000, Number(config.minDelayMs) || 1800));
  const maxDelayMs = Math.max(minDelayMs + 200, Math.min(8000, Number(config.maxDelayMs) || 4200));
  const delayMs = minDelayMs + Math.floor(Math.random() * Math.max(1, maxDelayMs - minDelayMs));
  const times = {};
  playerIds.forEach((id) => { times[id] = null; });
  return {
    type: 'reaction-test',
    playerIds: [...playerIds],
    startedAt: Date.now(),
    goAt: Date.now() + delayMs,
    times, // userId -> reaction ms (or 'early')
    status: 'playing',
    winnerId: null,
    outcome: null,
    endedAt: null,
  };
}

export function applyReactionMove(state, userId, action) {
  if (state.status !== 'playing') return { ok: false, error: 'Trận đấu đã kết thúc.' };
  if (!state.playerIds.includes(userId)) return { ok: false, error: 'Bạn không thuộc trận đấu này.' };
  if (state.times[userId] !== null) return { ok: false, error: 'Bạn đã bấm rồi.' };

  if (action.kind === 'click') {
    const now = Date.now();
    if (now < state.goAt) {
      state.times[userId] = 'early';
    } else {
      state.times[userId] = now - state.goAt;
    }
  }

  if (state.playerIds.every((id) => state.times[id] !== null)) {
    const valid = state.playerIds
      .filter((id) => typeof state.times[id] === 'number')
      .sort((a, b) => state.times[a] - state.times[b]);
    state.status = 'finished';
    state.winnerId = valid[0] || null;
    state.outcome = state.winnerId ? 'win' : 'draw';
    state.endedAt = Date.now();
  }
  return { ok: true, finished: state.status === 'finished' };
}

export function serializeReaction(state) {
  return {
    type: 'reaction-test',
    playerIds: state.playerIds,
    goAt: state.goAt,
    isGo: Date.now() >= state.goAt,
    times: state.times,
    status: state.status,
    winnerId: state.winnerId,
    outcome: state.outcome,
    startedAt: state.startedAt,
    endedAt: state.endedAt,
  };
}

// ---------------------------------------------------------------------------
// 7. PARKOUR RACE (Server-side deterministic course; server times finishers)
// Players send discrete jump actions and server-side forward progress.
// ---------------------------------------------------------------------------

export const PARKOUR_STAGES = [
  { kind: 'start', label: 'Xuất phát' },
  { kind: 'run', label: 'Chạy thẳng' },
  { kind: 'checkpoint', label: 'Checkpoint 1' },
  { kind: 'platform', label: 'Nhảy nền 1' },
  { kind: 'platform', label: 'Nhảy nền 2' },
  { kind: 'moving', label: 'Nền di chuyển' },
  { kind: 'checkpoint', label: 'Checkpoint 2' },
  { kind: 'platform', label: 'Nhảy nền 3' },
  { kind: 'gap', label: 'Hố gap' },
  { kind: 'finish', label: 'Đích đến' },
];

export function createParkourGame(playerIds, config = {}) {
  const timeLimitSec = Math.max(30, Math.min(300, Math.floor(Number(config.timeLimitSec) || 120)));
  const players = {};
  playerIds.forEach((id) => {
    players[id] = {
      stage: 0,
      fallen: false,
      finishedAt: null,
      progress: 0,
      lastStepAt: Date.now(),
    };
  });
  return {
    type: 'parkour-race',
    playerIds: [...playerIds],
    players,
    stages: PARKOUR_STAGES.map((s, i) => ({ ...s, index: i })),
    startedAt: Date.now(),
    deadlineAt: Date.now() + timeLimitSec * 1000,
    timeLimitSec,
    status: 'playing',
    winnerId: null,
    outcome: null,
    endedAt: null,
  };
}

function finishParkourIfEveryoneDone(state, now) {
  const allDone = Object.values(state.players).every((player) => player.finishedAt || player.fallen);
  if (!allDone) return false;
  state.status = 'finished';
  state.endedAt = now;
  if (!state.winnerId) state.outcome = 'draw';
  return true;
}

function finishParkourOnTimeout(state, now) {
  const players = Object.entries(state.players);
  const finishers = players
    .filter(([, player]) => player.finishedAt)
    .sort(([, a], [, b]) => a.finishedAt - b.finishedAt);
  if (finishers.length) {
    state.winnerId = finishers[0][0];
    state.outcome = 'timeout';
  } else {
    const bestProgress = Math.max(...players.map(([, player]) => player.progress));
    const leaders = players.filter(([, player]) => player.progress === bestProgress);
    state.winnerId = leaders.length === 1 ? leaders[0][0] : null;
    state.outcome = state.winnerId ? 'timeout' : 'draw';
  }
  state.status = 'finished';
  state.endedAt = now;
}

function finishTreasureOnTimeout(state, now) {
  const scores = Object.entries(state.scores).sort((a, b) => b[1] - a[1]);
  state.winnerId = scores[0]?.[1] === scores[1]?.[1] ? null : scores[0]?.[0] || null;
  state.outcome = state.winnerId ? 'timeout' : 'draw';
  state.status = 'finished';
  state.endedAt = now;
}

export function expireTimedGame(state, now = Date.now()) {
  if (state?.status !== 'playing' || !Number.isFinite(state.deadlineAt) || now < state.deadlineAt) {
    return false;
  }
  if (state.type === 'parkour-race') {
    finishParkourOnTimeout(state, now);
    return true;
  }
  if (state.type === 'treasure-hunt') {
    finishTreasureOnTimeout(state, now);
    return true;
  }
  return false;
}

export function applyParkourMove(state, userId, action) {
  if (state.status !== 'playing') return { ok: false, error: 'Trận đấu đã kết thúc.' };
  const p = state.players[userId];
  if (!p) return { ok: false, error: 'Bạn không thuộc trận đấu này.' };
  if (p.finishedAt || p.fallen) return { ok: false, error: 'Bạn đã kết thúc lượt đua.' };
  const now = Date.now();
  if (expireTimedGame(state, now)) return { ok: true, finished: true, expired: true };
  if (action.kind === 'resign') {
    p.fallen = true;
    return { ok: true, finished: finishParkourIfEveryoneDone(state, now) };
  }

  const current = state.stages[p.stage];
  if (!current) return { ok: false, error: 'Bạn đã đến đích.' };

  const canJump = action.kind === 'jump' && ['platform', 'gap', 'moving'].includes(current.kind);
  const canMove = action.kind === 'move' && ['run', 'checkpoint', 'start'].includes(current.kind);
  if (!canJump && !canMove && action.kind !== 'fall') {
    return { ok: false, error: 'Hành động không hợp lệ.' };
  }

  // Rate limit: minimum 300ms between valid steps to avoid spam.
  if (now - p.lastStepAt < 300) return { ok: false, error: 'Đợi một chút!' };
  p.lastStepAt = now;

  if (canJump) {
    // Successful jump to next stage.
    p.stage += 1;
    p.progress = p.stage;
    if (p.stage >= state.stages.length - 1 && state.stages[state.stages.length - 1].kind === 'finish') {
      p.finishedAt = now;
      p.progress = state.stages.length;
      // First finisher wins.
      if (!state.winnerId) {
        state.winnerId = userId;
        state.outcome = 'win';
      }
      // All players finished or fell -> game over
      finishParkourIfEveryoneDone(state, now);
    }
    return { ok: true, finished: state.status === 'finished' };
  }

  if (canMove) {
    p.stage += 1;
    p.progress = p.stage;
    return { ok: true, finished: false };
  }

  if (action.kind === 'fall') {
    p.fallen = true;
    return { ok: true, finished: finishParkourIfEveryoneDone(state, now) };
  }

  return { ok: false, error: 'Hành động không hợp lệ.' };
}

export function serializeParkour(state) {
  return {
    type: 'parkour-race',
    playerIds: state.playerIds,
    stages: state.stages,
    players: state.players,
    startedAt: state.startedAt,
    deadlineAt: state.deadlineAt,
    status: state.status,
    winnerId: state.winnerId,
    outcome: state.outcome,
    endedAt: state.endedAt,
  };
}

// ---------------------------------------------------------------------------
// 8. TREASURE HUNT (Server places items; clients claim collection)
// Server validates each claim, tracks per-player collection, first-to-target wins.
// ---------------------------------------------------------------------------

export function createTreasureHuntGame(playerIds, config = {}) {
  const targetCount = Math.max(3, Math.min(15, Math.floor(Number(config.targetCount) || 8)));
  const timeLimitSec = Math.max(30, Math.min(600, Math.floor(Number(config.timeLimitSec) || 180)));
  const items = [];
  for (let i = 0; i < targetCount; i += 1) {
    items.push({
      id: `item-${i}`,
      collectedBy: null,
      collectedAt: null,
    });
  }
  const scores = {};
  playerIds.forEach((id) => { scores[id] = 0; });
  return {
    type: 'treasure-hunt',
    playerIds: [...playerIds],
    items,
    scores,
    targetCount,
    startedAt: Date.now(),
    deadlineAt: Date.now() + timeLimitSec * 1000,
    timeLimitSec,
    status: 'playing',
    winnerId: null,
    outcome: null,
    endedAt: null,
  };
}

export function applyTreasureMove(state, userId, action) {
  if (state.status !== 'playing') return { ok: false, error: 'Trận đấu đã kết thúc.' };
  if (!state.playerIds.includes(userId)) return { ok: false, error: 'Bạn không thuộc trận đấu này.' };
  if (expireTimedGame(state)) return { ok: true, finished: true, expired: true };
  if (action.kind === 'resign') {
    state.scores[userId] = 0;
    // Check if all others finished
    return { ok: true, finished: false };
  }

  const itemId = String(action.itemId || '');
  const item = state.items.find((i) => i.id === itemId);
  if (!item) return { ok: false, error: 'Vật phẩm không tồn tại.' };
  if (item.collectedBy) return { ok: false, error: 'Vật phẩm đã được thu thập.' };

  item.collectedBy = userId;
  item.collectedAt = Date.now();
  state.scores[userId] = (state.scores[userId] || 0) + 1;

  // First to target wins
  if (state.scores[userId] >= state.targetCount) {
    state.status = 'finished';
    state.winnerId = userId;
    state.outcome = 'win';
    state.endedAt = Date.now();
    return { ok: true, finished: true };
  }

  // All items collected -> game over
  if (state.items.every((i) => i.collectedBy)) {
    state.status = 'finished';
    const sorted = Object.entries(state.scores).sort((x, y) => y[1] - x[1]);
    state.winnerId = sorted[0]?.[1] === sorted[1]?.[1] ? null : sorted[0]?.[0] || null;
    state.outcome = state.winnerId ? 'win' : 'draw';
    state.endedAt = Date.now();
    return { ok: true, finished: true };
  }

  return { ok: true, finished: false };
}

export function serializeTreasure(state) {
  return {
    type: 'treasure-hunt',
    playerIds: state.playerIds,
    items: state.items,
    scores: state.scores,
    targetCount: state.targetCount,
    startedAt: state.startedAt,
    deadlineAt: state.deadlineAt,
    status: state.status,
    winnerId: state.winnerId,
    outcome: state.outcome,
    endedAt: state.endedAt,
  };
}

// ---------------------------------------------------------------------------
// Dispatcher
// ---------------------------------------------------------------------------

export function createGameState(gameType, playerIds, config = {}) {
  switch (gameType) {
    case 'chess': return createChessGame(playerIds);
    case 'tic-tac-toe': return createTicTacToeGame(playerIds);
    case 'connect-four': return createConnectFourGame(playerIds);
    case 'checkers': return createCheckersGame(playerIds, config);
    case 'memory-card': return createMemoryCardGame(playerIds, config);
    case 'reaction-test': return createReactionGame(playerIds, config);
    case 'parkour-race': return createParkourGame(playerIds, config);
    case 'treasure-hunt': return createTreasureHuntGame(playerIds, config);
    default: throw new Error(`Unsupported game type: ${gameType}`);
  }
}

export function applyGameAction(state, userId, action) {
  switch (state.type) {
    case 'chess': return applyChessMove(state, userId, action);
    case 'tic-tac-toe': return applyTicTacToeMove(state, userId, action);
    case 'connect-four': return applyConnectFourMove(state, userId, action);
    case 'checkers': return applyCheckersMove(state, userId, action);
    case 'memory-card': return applyMemoryMove(state, userId, action);
    case 'reaction-test': return applyReactionMove(state, userId, action);
    case 'parkour-race': return applyParkourMove(state, userId, action);
    case 'treasure-hunt': return applyTreasureMove(state, userId, action);
    default: return { ok: false, error: 'Loại game không hợp lệ.' };
  }
}

export function serializeGameForStorage(state) {
  if (!state) return null;
  if (state.type === 'chess') {
    return {
      type: 'chess',
      fen: state.chess.fen(),
      players: state.players,
      status: state.status,
      winnerId: state.winnerId,
      outcome: state.outcome,
      history: state.history,
      startedAt: state.startedAt,
      endedAt: state.endedAt,
    };
  }
  // All other engines are plain JSON objects (memory deck keeps real symbols here).
  return JSON.parse(JSON.stringify(state));
}

export function deserializeGameForStorage(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (raw.type === 'chess') {
    const chess = new Chess(raw.fen || undefined);
    return {
      type: 'chess',
      chess,
      players: raw.players,
      status: raw.status || 'playing',
      winnerId: raw.winnerId || null,
      outcome: raw.outcome || null,
      history: Array.isArray(raw.history) ? raw.history : [],
      startedAt: raw.startedAt || Date.now(),
      endedAt: raw.endedAt || null,
    };
  }
  return raw;
}

export function serializeGameState(state) {
  if (!state) return null;
  switch (state.type) {
    case 'chess': return serializeChess(state);
    case 'memory-card': return serializeMemory(state);
    case 'reaction-test': return serializeReaction(state);
    case 'parkour-race': return serializeParkour(state);
    case 'treasure-hunt': return serializeTreasure(state);
    default: return state;
  }
}
