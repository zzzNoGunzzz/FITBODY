// Authoritative Room & Match Lifecycle Manager.
// Supports public/private rooms, invitations, ready states, host transfer on
// disconnect, game start, authoritative moves, rematch, and match history callback.

import { randomUUID } from 'node:crypto';
import { GAME_DEFINITIONS } from './constants.js';
import { applyGameAction, createGameState, serializeGameState } from './gameEngines.js';

function shortRoomCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

export class RoomManager {
  constructor({ onMatchFinished = null } = {}) {
    /** @type {Map<string, object>} */
    this.rooms = new Map();
    /** @type {Map<string, string>} userId -> roomId */
    this.userToRoom = new Map();
    this.onMatchFinished = onMatchFinished;
  }

  createRoom({ hostUser, gameType = 'chess', name = '', isPrivate = false, zoneId = 'game-center' }) {
    const def = GAME_DEFINITIONS[gameType] || GAME_DEFINITIONS.chess;
    this.leaveRoom(hostUser.userId);

    let id = shortRoomCode();
    while (this.rooms.has(id)) id = shortRoomCode();

    const room = {
      id,
      zoneId,
      gameType: def.id,
      name: String(name || `${def.name} · ${hostUser.displayName}`).slice(0, 60),
      hostId: hostUser.userId,
      isPrivate: Boolean(isPrivate),
      maxPlayers: def.maxPlayers,
      minPlayers: def.minPlayers,
      status: 'waiting', // waiting | playing | finished
      members: [
        {
          userId: hostUser.userId,
          displayName: hostUser.displayName,
          avatar: hostUser.avatar,
          ready: true,
          joinedAt: Date.now(),
        },
      ],
      game: null,
      matchId: null,
      createdAt: Date.now(),
    };

    this.rooms.set(id, room);
    this.userToRoom.set(hostUser.userId, id);
    return this.serializeRoom(room);
  }

  joinRoom(roomId, user) {
    const room = this.rooms.get(String(roomId || '').toUpperCase());
    if (!room) return { ok: false, error: 'Không tìm thấy phòng chơi.' };

    const already = room.members.find((m) => m.userId === user.userId);
    if (already) {
      return { ok: true, room: this.serializeRoom(room) };
    }
    if (room.status === 'playing') return { ok: false, error: 'Phòng đang trong trận đấu.' };
    if (room.members.length >= room.maxPlayers) return { ok: false, error: 'Phòng đã đầy.' };

    this.leaveRoom(user.userId);
    room.members.push({
      userId: user.userId,
      displayName: user.displayName,
      avatar: user.avatar,
      ready: true,
      joinedAt: Date.now(),
    });
    this.userToRoom.set(user.userId, room.id);
    return { ok: true, room: this.serializeRoom(room) };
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
      return { roomId, closed: true, room: null, previousGame: null };
    }

    // Transfer host automatically if host left.
    if (room.hostId === userId) {
      room.hostId = room.members[0].userId;
    }

    // If a player disconnects during an active match, treat as forfeit.
    if (wasPlaying && room.game && room.game.status === 'playing') {
      applyGameAction(room.game, userId, { kind: 'resign' });
      room.status = 'finished';
      if (this.onMatchFinished) {
        void this.onMatchFinished(room, room.game);
      }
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
    room.gameType = def.id;
    room.maxPlayers = def.maxPlayers;
    room.minPlayers = def.minPlayers;
    room.game = null;
    room.status = 'waiting';
    return { ok: true, room: this.serializeRoom(room) };
  }

  setReady(userId, ready) {
    const room = this.getRoomOf(userId);
    if (!room) return { ok: false, error: 'Bạn chưa ở trong phòng.' };
    const member = room.members.find((m) => m.userId === userId);
    if (!member) return { ok: false, error: 'Bạn không thuộc phòng này.' };
    member.ready = Boolean(ready);
    return { ok: true, room: this.serializeRoom(room) };
  }

  startMatch(userId) {
    const room = this.getRoomOf(userId);
    if (!room) return { ok: false, error: 'Bạn chưa ở trong phòng.' };
    if (room.hostId !== userId) return { ok: false, error: 'Chỉ chủ phòng mới có thể bắt đầu trận.' };
    if (room.members.length < room.minPlayers) {
      return { ok: false, error: `Cần tối thiểu ${room.minPlayers} người chơi để bắt đầu.` };
    }
    const playerIds = room.members.slice(0, room.maxPlayers).map((m) => m.userId);
    room.game = createGameState(room.gameType, playerIds);
    room.matchId = randomUUID();
    room.status = 'playing';
    return { ok: true, room: this.serializeRoom(room) };
  }

  submitAction(userId, action) {
    const room = this.getRoomOf(userId);
    if (!room || !room.game) return { ok: false, error: 'Không có trận đấu nào đang diễn ra.' };
    const result = applyGameAction(room.game, userId, action || {});
    if (!result.ok) return result;
    if (result.finished || room.game.status === 'finished') {
      room.status = 'finished';
      if (this.onMatchFinished) {
        void this.onMatchFinished(room, room.game);
      }
    }
    return { ok: true, finished: room.status === 'finished', room: this.serializeRoom(room) };
  }

  getRoomOf(userId) {
    const id = this.userToRoom.get(userId);
    return id ? this.rooms.get(id) || null : null;
  }

  listPublicRooms() {
    return [...this.rooms.values()]
      .filter((r) => !r.isPrivate && r.status !== 'closed')
      .map((r) => ({
        id: r.id,
        name: r.name,
        gameType: r.gameType,
        zoneId: r.zoneId,
        hostId: r.hostId,
        playerCount: r.members.length,
        maxPlayers: r.maxPlayers,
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
      maxPlayers: room.maxPlayers,
      minPlayers: room.minPlayers,
      status: room.status,
      matchId: room.matchId,
      members: room.members.map((m) => ({
        userId: m.userId,
        displayName: m.displayName,
        avatar: m.avatar,
        ready: m.ready,
      })),
      game: serializeGameState(room.game),
      createdAt: room.createdAt,
    };
  }
}
