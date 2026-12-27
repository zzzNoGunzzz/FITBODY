// Authoritative Room & Match Lifecycle Manager.
// Supports public/private rooms, invitations, ready states, host transfer on
// disconnect, game start, authoritative moves, rematch, and match history callback.

import { randomUUID } from 'node:crypto';
import { GAME_DEFINITIONS, VALID_ROOM_VISIBILITY, computeMatchPoints } from './constants.js';
import {
  applyGameAction,
  createGameState,
  deserializeGameForStorage,
  expireTimedGame,
  serializeGameForStorage,
  serializeGameState,
} from './gameEngines.js';

function shortRoomCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

const MAX_PLAYERS_BY_GAME = {
  chess: 2,
  checkers: 2,
  'tic-tac-toe': 2,
  'connect-four': 2,
  'memory-card': 4,
  'reaction-test': 6,
  'parkour-race': 8,
  'treasure-hunt': 8,
};

function normalizeRoomConfig(def, input = {}, existing = {}) {
  const maxAllowed = MAX_PLAYERS_BY_GAME[def.id] || def.maxPlayers;
  const requestedMax = Number(input.maxPlayers ?? existing.maxPlayers ?? def.maxPlayers);
  const maxPlayers = Math.max(def.minPlayers, Math.min(maxAllowed, Number.isFinite(requestedMax) ? Math.floor(requestedMax) : def.maxPlayers));
  const requestedMin = Number(input.minPlayers ?? existing.minPlayers ?? def.minPlayers);
  const minPlayers = Math.max(def.minPlayers, Math.min(maxPlayers, Number.isFinite(requestedMin) ? Math.floor(requestedMin) : def.minPlayers));
  const rounds = Math.max(1, Math.min(5, Math.floor(Number(input.rounds ?? existing.rounds ?? 1) || 1)));
  const turnTimeSec = Math.max(10, Math.min(180, Math.floor(Number(input.turnTimeSec ?? existing.turnTimeSec ?? 45) || 45)));
  const visibility = VALID_ROOM_VISIBILITY.has(input.visibility)
    ? input.visibility
    : (input.isPrivate ? 'private' : (VALID_ROOM_VISIBILITY.has(existing.visibility) ? existing.visibility : 'public'));
  const deckPairs = Math.max(4, Math.min(8, Math.floor(Number(input.deckPairs ?? existing.deckPairs ?? 8) || 8)));
  const minDelayMs = Math.max(600, Math.min(5000, Math.floor(Number(input.minDelayMs ?? existing.minDelayMs ?? 1800) || 1800)));
  const maxDelayMs = Math.max(minDelayMs + 200, Math.min(8000, Math.floor(Number(input.maxDelayMs ?? existing.maxDelayMs ?? 4200) || 4200)));
  const timeLimitSec = Math.max(30, Math.min(600, Math.floor(Number(input.timeLimitSec ?? existing.timeLimitSec ?? 120) || 120)));
  const targetCount = Math.max(3, Math.min(15, Math.floor(Number(input.targetCount ?? existing.targetCount ?? 8) || 8)));
  return {
    maxPlayers,
    minPlayers,
    rounds,
    turnTimeSec,
    visibility,
    password: String(input.password ?? existing.password ?? '').slice(0, 32),
    description: String(input.description ?? existing.description ?? '').replace(/[<>]/g, '').slice(0, 120),
    allowInvites: input.allowInvites !== false && existing.allowInvites !== false,
    allowSpectators: input.allowSpectators !== false && existing.allowSpectators !== false,
    forcedCapture: input.forcedCapture !== false,
    deckPairs,
    minDelayMs,
    maxDelayMs,
    timeLimitSec,
    targetCount,
    matchMode: String(input.matchMode ?? existing.matchMode ?? 'casual').slice(0, 24),
  };
}

export class RoomManager {
  constructor({ onMatchFinished = null, onRoomChanged = null } = {}) {
    /** @type {Map<string, object>} */
    this.rooms = new Map();
    /** @type {Map<string, string>} userId -> roomId */
    this.userToRoom = new Map();
    this.onMatchFinished = onMatchFinished;
    this.onRoomChanged = onRoomChanged;
    this.gameTimeouts = new Map();
  }

  #clearGameTimeout(roomId) {
    const timer = this.gameTimeouts.get(roomId);
    if (timer) clearTimeout(timer);
    this.gameTimeouts.delete(roomId);
  }

  #refreshPreviewGame(room) {
    if (!room || room.status === 'playing' || room.status === 'finished') return;
    const playerIds = room.members
      .filter((member) => member.connected !== false)
      .slice(0, room.maxPlayers)
      .map((member) => member.userId);
    room.game = createGameState(room.gameType, playerIds, room.config);
    if (room.game?.status === 'playing') room.game.status = 'ready';
  }

  #scheduleGameTimeout(room) {
    this.#clearGameTimeout(room.id);
    const deadlineAt = room.game?.deadlineAt;
    if (room.status !== 'playing' || !Number.isFinite(deadlineAt)) return;
    const timer = setTimeout(() => {
      this.gameTimeouts.delete(room.id);
      const current = this.rooms.get(room.id);
      if (!current || current.status !== 'playing' || !expireTimedGame(current.game)) return;
      current.status = 'finished';
      this.#finishMatch(current);
      this.onRoomChanged?.(current);
    }, Math.max(0, deadlineAt - Date.now()) + 1);
    timer.unref?.();
    this.gameTimeouts.set(room.id, timer);
  }

  hydrateRoom(raw) {
    if (!raw || !raw.id || !GAME_DEFINITIONS[raw.gameType]) return null;
    if (this.rooms.has(raw.id)) return this.rooms.get(raw.id);
    const room = {
      id: raw.id,
      zoneId: raw.zoneId || 'game-center',
      gameType: raw.gameType,
      name: String(raw.name || GAME_DEFINITIONS[raw.gameType].name).slice(0, 60),
      hostId: raw.hostId,
      visibility: raw.visibility || (raw.isPrivate ? 'private' : 'public'),
      isPrivate: raw.isPrivate || (raw.visibility && raw.visibility !== 'public') || false,
      maxPlayers: Number(raw.maxPlayers) || GAME_DEFINITIONS[raw.gameType].maxPlayers,
      minPlayers: Number(raw.minPlayers) || GAME_DEFINITIONS[raw.gameType].minPlayers,
      config: normalizeRoomConfig(GAME_DEFINITIONS[raw.gameType], raw.config || {}, {}),
      status: raw.status || 'waiting',
      members: Array.isArray(raw.members) ? raw.members.map((m) => ({ ...m, ready: m.ready !== false, connected: m.connected !== false })) : [],
      game: deserializeGameForStorage(raw.game),
      matchId: raw.matchId || null,
      matchPoints: raw.matchPoints || {},
      rematchVotes: new Set(Array.isArray(raw.rematchVotes) ? raw.rematchVotes : []),
      pendingDisconnects: new Map(),
      createdAt: raw.createdAt || Date.now(),
    };
    if (!room.members.length) return null;
    this.rooms.set(room.id, room);
    for (const member of room.members) this.userToRoom.set(member.userId, room.id);
    this.#scheduleGameTimeout(room);
    return room;
  }

  serializeRoomForStorage(room) {
    if (!room) return null;
    return {
      id: room.id,
      zoneId: room.zoneId,
      gameType: room.gameType,
      name: room.name,
      hostId: room.hostId,
      visibility: room.visibility,
      isPrivate: room.isPrivate,
      maxPlayers: room.maxPlayers,
      minPlayers: room.minPlayers,
      config: room.config,
      status: room.status,
      members: room.members.map((m) => ({
        userId: m.userId,
        displayName: m.displayName,
        avatar: m.avatar,
        ready: Boolean(m.ready),
        connected: m.connected !== false,
        joinedAt: m.joinedAt || Date.now(),
        lastActionId: m.lastActionId || null,
      })),
      game: serializeGameForStorage(room.game),
      matchId: room.matchId,
      matchPoints: room.matchPoints || {},
      rematchVotes: [...(room.rematchVotes || [])],
      createdAt: room.createdAt,
    };
  }

  createRoom({ hostUser, gameType = 'chess', name = '', isPrivate = false, zoneId = 'game-center', config = {} }) {
    const def = GAME_DEFINITIONS[gameType] || GAME_DEFINITIONS.chess;
    this.leaveRoom(hostUser.userId);

    let id = shortRoomCode();
    while (this.rooms.has(id)) id = shortRoomCode();
    const normalized = normalizeRoomConfig(def, { ...config, isPrivate }, {});

    const room = {
      id,
      zoneId,
      gameType: def.id,
      name: String(name || `${def.name} · ${hostUser.displayName}`).slice(0, 60),
      hostId: hostUser.userId,
      isPrivate: normalized.visibility !== 'public',
      visibility: normalized.visibility,
      maxPlayers: normalized.maxPlayers,
      minPlayers: normalized.minPlayers,
      config: normalized,
      status: 'waiting', // waiting | configuring | ready_check | starting | playing | finished | closed
      members: [
        {
          userId: hostUser.userId,
          displayName: hostUser.displayName,
          avatar: hostUser.avatar,
          ready: true,
          joinedAt: Date.now(),
          connected: true,
          lastActionId: null,
        },
      ],
      game: null,
      matchId: null,
      matchPoints: {},
      rematchVotes: new Set(),
      pendingDisconnects: new Map(),
      createdAt: Date.now(),
    };

    this.rooms.set(id, room);
    this.userToRoom.set(hostUser.userId, id);
    this.#refreshPreviewGame(room);
    return this.serializeRoom(room);
  }

  joinRoom(roomId, user, { password = '' } = {}) {
    const room = this.rooms.get(String(roomId || '').toUpperCase());
    if (!room) return { ok: false, error: 'Không tìm thấy phòng chơi.' };

    const already = room.members.find((m) => m.userId === user.userId);
    if (already) {
      already.connected = true;
      if (room.pendingDisconnects.has(user.userId)) {
        clearTimeout(room.pendingDisconnects.get(user.userId).timer);
        room.pendingDisconnects.delete(user.userId);
      }
      return { ok: true, room: this.serializeRoom(room) };
    }
    if (room.status === 'playing') return { ok: false, error: 'Phòng đang trong trận đấu.' };
    if (room.status === 'starting') return { ok: false, error: 'Trận đấu đang bắt đầu.' };
    if (room.members.length >= room.maxPlayers) return { ok: false, error: 'Phòng đã đầy.' };
    if (room.config?.password && room.config.password !== String(password || '')) {
      return { ok: false, error: 'Mật khẩu phòng không đúng.' };
    }

    this.leaveRoom(user.userId);
    room.members.push({
      userId: user.userId,
      displayName: user.displayName,
      avatar: user.avatar,
      ready: false,
      joinedAt: Date.now(),
      connected: true,
      lastActionId: null,
    });
    this.userToRoom.set(user.userId, room.id);
    this.#refreshPreviewGame(room);
    return { ok: true, room: this.serializeRoom(room) };
  }

  updateConfig(userId, patch = {}) {
    const room = this.getRoomOf(userId);
    if (!room) return { ok: false, error: 'Bạn chưa ở trong phòng.' };
    if (room.hostId !== userId) return { ok: false, error: 'Chỉ chủ phòng mới được đổi cài đặt.' };
    if (room.status === 'playing' || room.status === 'starting') return { ok: false, error: 'Không thể đổi cài đặt khi trận đang diễn ra.' };
    const def = GAME_DEFINITIONS[room.gameType];
    room.config = normalizeRoomConfig(def, patch, room.config);
    room.maxPlayers = room.config.maxPlayers;
    room.minPlayers = room.config.minPlayers;
    room.visibility = room.config.visibility;
    room.isPrivate = room.visibility !== 'public';
    room.status = 'configuring';
    room.rematchVotes.clear();
    this.#refreshPreviewGame(room);
    return { ok: true, room: this.serializeRoom(room) };
  }

  kickMember(userId, targetUserId) {
    const room = this.getRoomOf(userId);
    if (!room) return { ok: false, error: 'Bạn chưa ở trong phòng.' };
    if (room.hostId !== userId) return { ok: false, error: 'Chỉ chủ phòng mới được mời ra khỏi phòng.' };
    if (!targetUserId || targetUserId === userId) return { ok: false, error: 'Không thể kick người chơi này.' };
    if (room.status === 'playing') return { ok: false, error: 'Không thể kick khi trận đang diễn ra.' };
    const target = room.members.find((m) => m.userId === targetUserId);
    if (!target) return { ok: false, error: 'Người chơi không ở trong phòng.' };
    room.members = room.members.filter((m) => m.userId !== targetUserId);
    this.userToRoom.delete(targetUserId);
    return { ok: true, room: this.serializeRoom(room), kickedUserId: targetUserId };
  }

  transferHost(userId, targetUserId) {
    const room = this.getRoomOf(userId);
    if (!room) return { ok: false, error: 'Bạn chưa ở trong phòng.' };
    if (room.hostId !== userId) return { ok: false, error: 'Chỉ chủ phòng mới có thể chuyển quyền.' };
    if (room.status === 'playing') return { ok: false, error: 'Không thể chuyển quyền khi trận đang diễn ra.' };
    const target = room.members.find((m) => m.userId === targetUserId);
    if (!target) return { ok: false, error: 'Người chơi không ở trong phòng.' };
    room.hostId = targetUserId;
    return { ok: true, room: this.serializeRoom(room) };
  }

  voteRematch(userId) {
    const room = this.getRoomOf(userId);
    if (!room) return { ok: false, error: 'Bạn chưa ở trong phòng.' };
    if (room.status !== 'finished') return { ok: false, error: 'Trận đấu chưa kết thúc.' };
    room.rematchVotes.add(userId);
    const allVoted = room.members.every((m) => room.rematchVotes.has(m.userId));
    if (allVoted) {
      room.rematchVotes.clear();
      room.game = null;
      room.status = 'waiting';
      this.#clearGameTimeout(room.id);
      this.#refreshPreviewGame(room);
    }
    return { ok: true, rematchStarted: allVoted, room: this.serializeRoom(room) };
  }

  markDisconnected(userId) {
    const room = this.getRoomOf(userId);
    if (!room) return null;
    const member = room.members.find((m) => m.userId === userId);
    if (!member) return null;
    member.connected = false;
    if (room.status !== 'playing') {
      return { room, immediate: this.leaveRoom(userId) };
    }
    if (room.pendingDisconnects.has(userId)) return { room, pending: true };
    const timer = setTimeout(() => {
      room.pendingDisconnects.delete(userId);
      const stillDisconnected = room.members.find((m) => m.userId === userId && m.connected === false);
      if (!stillDisconnected) return;
      this.leaveRoom(userId);
      if (this.onRoomChanged) this.onRoomChanged(room);
    }, 30000);
    timer.unref?.();
    room.pendingDisconnects.set(userId, { timer, at: Date.now() });
    return { room, pending: true };
  }

  leaveRoom(userId) {
    const roomId = this.userToRoom.get(userId);
    if (!roomId) return null;
    this.userToRoom.delete(userId);
    const room = this.rooms.get(roomId);
    if (!room) return null;

    const wasPlaying = room.status === 'playing';
    room.members = room.members.filter((m) => m.userId !== userId);

    if (room.members.length === 0) {
      this.rooms.delete(roomId);
      this.#clearGameTimeout(roomId);
      return { roomId, closed: true, room: null, previousGame: null };
    }

    if (room.status !== 'playing' && room.status !== 'finished') {
      this.#refreshPreviewGame(room);
    }

    // Transfer host automatically if host left.
    if (room.hostId === userId) {
      room.hostId = room.members[0].userId;
    }

    // If a player leaves during an active match, treat as forfeit.
    if (wasPlaying && room.game && room.game.status === 'playing') {
      const pending = room.pendingDisconnects.get(userId);
      if (pending) clearTimeout(pending.timer);
      room.pendingDisconnects.delete(userId);
      applyGameAction(room.game, userId, { kind: 'resign' });
      room.status = 'finished';
      this.#clearGameTimeout(room.id);
      this.#finishMatch(room);
    }
    if (room.members.length === 0) {
      for (const entry of room.pendingDisconnects.values()) clearTimeout(entry.timer);
      room.pendingDisconnects.clear();
    }

    return { roomId, closed: false, room: this.serializeRoom(room) };
  }

  setGameType(userId, gameType) {
    const room = this.getRoomOf(userId);
    if (!room) return { ok: false, error: 'Bạn chưa ở trong phòng.' };
    if (room.hostId !== userId) return { ok: false, error: 'Chỉ chủ phòng mới được đổi trò chơi.' };
    if (room.status === 'playing') return { ok: false, error: 'Không thể đổi trò khi đang đấu.' };
    const def = GAME_DEFINITIONS[gameType];
    if (!def) return { ok: false, error: 'Trò chơi không hợp lệ.' };
    this.#clearGameTimeout(room.id);
    room.gameType = def.id;
    room.config = normalizeRoomConfig(def, {}, {});
    room.maxPlayers = room.config.maxPlayers;
    room.minPlayers = room.config.minPlayers;
    room.visibility = room.config.visibility;
    room.isPrivate = room.visibility !== 'public';
    room.game = null;
    room.status = 'waiting';
    room.rematchVotes.clear();
    this.#refreshPreviewGame(room);
    return { ok: true, room: this.serializeRoom(room) };
  }

  setReady(userId, ready) {
    const room = this.getRoomOf(userId);
    if (!room) return { ok: false, error: 'Bạn chưa ở trong phòng.' };
    if (room.status === 'playing' || room.status === 'starting') return { ok: false, error: 'Trận đấu đang diễn ra.' };
    const member = room.members.find((m) => m.userId === userId);
    if (!member) return { ok: false, error: 'Bạn không thuộc phòng này.' };
    member.ready = Boolean(ready);
    room.status = room.members.every((m) => m.ready) ? 'ready_check' : 'waiting';
    return { ok: true, room: this.serializeRoom(room) };
  }

  startMatch(userId) {
    const room = this.getRoomOf(userId);
    if (!room) return { ok: false, error: 'Bạn chưa ở trong phòng.' };
    if (room.hostId !== userId) return { ok: false, error: 'Chỉ chủ phòng mới có thể bắt đầu trận.' };
    if (room.status === 'playing') return { ok: false, error: 'Trận đấu đang diễn ra.' };
    if (room.members.length < room.minPlayers) {
      return { ok: false, error: `Cần tối thiểu ${room.minPlayers} người chơi để bắt đầu.` };
    }
    const activeMembers = room.members.filter((m) => m.connected !== false).slice(0, room.maxPlayers);
    if (activeMembers.length < room.minPlayers) {
      return { ok: false, error: `Cần tối thiểu ${room.minPlayers} người chơi đang online để bắt đầu.` };
    }
    if (activeMembers.some((m) => !m.ready)) {
      return { ok: false, error: 'Tất cả người chơi phải sẵn sàng trước khi bắt đầu.' };
    }
    const playerIds = activeMembers.map((m) => m.userId);
    room.game = createGameState(room.gameType, playerIds, room.config);
    room.matchId = randomUUID();
    room.status = 'playing';
    room.rematchVotes.clear();
    room.matchPoints = {};
    this.#scheduleGameTimeout(room);
    return { ok: true, room: this.serializeRoom(room) };
  }

  submitAction(userId, action) {
    const room = this.getRoomOf(userId);
    if (!room || !room.game) return { ok: false, error: 'Không có trận đấu nào đang diễn ra.' };
    if (room.status !== 'playing') return { ok: false, error: 'Trận đấu không ở trạng thái đang chơi.' };
    const member = room.members.find((m) => m.userId === userId);
    if (!member) return { ok: false, error: 'Bạn không thuộc phòng này.' };
    const actionId = action?.actionId ? String(action.actionId) : null;
    if (actionId && member.lastActionId === actionId) {
      return { ok: true, duplicate: true, room: this.serializeRoom(room) };
    }
    const result = applyGameAction(room.game, userId, action || {});
    if (!result.ok) return result;
    if (actionId) member.lastActionId = actionId;
    if (result.finished || room.game.status === 'finished') {
      room.status = 'finished';
      this.#clearGameTimeout(room.id);
      this.#finishMatch(room);
    }
    return { ok: true, finished: room.status === 'finished', room: this.serializeRoom(room) };
  }

  #finishMatch(room) {
    room.matchPoints = computeMatchPoints({
      gameType: room.gameType,
      winnerId: room.game?.winnerId || null,
      playerIds: room.members.map((m) => m.userId),
      outcome: room.game?.outcome || 'completed',
      rounds: room.config?.rounds || 1,
    });
    if (this.onMatchFinished) {
      void this.onMatchFinished(room, room.game);
    }
  }

  getRoomOf(userId) {
    const id = this.userToRoom.get(userId);
    return id ? this.rooms.get(id) || null : null;
  }

  listPublicRooms() {
    return [...this.rooms.values()]
      .filter((r) => r.visibility === 'public' && r.status !== 'closed')
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.config?.description || '',
        gameType: r.gameType,
        zoneId: r.zoneId,
        hostId: r.hostId,
        visibility: r.visibility,
        playerCount: r.members.length,
        maxPlayers: r.maxPlayers,
        minPlayers: r.minPlayers,
        rounds: r.config?.rounds || 1,
        status: r.status,
        createdAt: r.createdAt,
      }));
  }

  serializeRoom(room) {
    if (!room) return null;
    return {
      id: room.id,
      name: room.name,
      gameType: room.gameType,
      zoneId: room.zoneId,
      hostId: room.hostId,
      isPrivate: room.isPrivate,
      visibility: room.visibility,
      description: room.config?.description || '',
      maxPlayers: room.maxPlayers,
      minPlayers: room.minPlayers,
      config: { ...(room.config || {}), password: undefined, hasPassword: Boolean(room.config?.password) },
      status: room.status,
      matchId: room.matchId,
      matchPoints: room.matchPoints || {},
      rematchVotes: [...(room.rematchVotes || [])],
      members: room.members.map((m) => ({
        userId: m.userId,
        displayName: m.displayName,
        avatar: m.avatar,
        ready: m.ready,
        connected: m.connected !== false,
      })),
      game: serializeGameState(room.game),
      createdAt: room.createdAt,
    };
  }
}
