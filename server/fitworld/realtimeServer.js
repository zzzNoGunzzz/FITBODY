// Authoritative WebSocket Realtime Server for FitWorld.
// Attaches cleanly to the existing Node HTTP server on path `/ws`.
// Authenticates via FitBody's existing `fitbody.sid` HttpOnly session cookie
// (SHA-256 hashed in `user_sessions`). Supports an optional `authResolver`
// override for isolated automated multi-client tests.

import { WebSocketServer } from 'ws';
import { pool } from '../db.js';
import { tokenHash } from '../security.js';
import {
  CHAT_RATE_LIMIT_MS,
  DEFAULT_AVATAR,
  computeMatchPoints,
  MAX_INSTANCE_CAPACITY,
  MAX_MOVE_SPEED,
  VALID_ANIMATIONS,
  VALID_ZONE_IDS,
  WORLD_BOUNDS,
  levelFromXp,
  moderateChatMessage,
  sanitizeAvatar,
  sanitizeDisplayName,
} from './constants.js';
import { InstanceManager } from './instanceManager.js';
import { RoomManager } from './roomManager.js';

function parseCookies(header = '') {
  const map = {};
  for (const part of String(header || '').split(';')) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try {
      map[k] = decodeURIComponent(v);
    } catch {
      map[k] = v;
    }
  }
  return map;
}

function sendJson(ws, payload) {
  if (ws && ws.readyState === 1 /* OPEN */) {
    ws.send(JSON.stringify(payload));
  }
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

async function defaultAuthResolver(request) {
  if (!pool) return null;
  const cookies = parseCookies(request.headers?.cookie || '');
  const sid = cookies['fitbody.sid'];
  if (!sid) return null;
  const res = await pool.query(
    `SELECT u.id AS user_id, u.name, p.display_name, p.avatar, p.xp, p.level
     FROM user_sessions s
     JOIN users u ON u.id = s.user_id
     LEFT JOIN fw_profiles p ON p.user_id = u.id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [tokenHash(sid)],
  );
  if (!res.rowCount) return null;
  const row = res.rows[0];
  return {
    userId: row.user_id,
    displayName: sanitizeDisplayName(row.display_name || row.name),
    avatar: sanitizeAvatar(row.avatar || DEFAULT_AVATAR),
    xp: row.xp || 0,
    level: row.level || levelFromXp(row.xp || 0),
  };
}

async function defaultPersistMatch(room, game) {
  if (!pool || !room.matchId) return;
  try {
    await pool.query(
      `INSERT INTO fw_matches (id, room_id, game_type, winner_id, outcome, state_summary, started_at, ended_at)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, to_timestamp($7/1000.0), to_timestamp($8/1000.0))
       ON CONFLICT (id) DO NOTHING`,
      [
        room.matchId,
        room.id,
        game.type,
        game.winnerId || null,
        game.outcome || 'completed',
        JSON.stringify({ winnerId: game.winnerId || null, outcome: game.outcome || 'completed', matchPoints: computeMatchPoints({ gameType: game.type, winnerId: game.winnerId || null, playerIds: room.members.map((m) => m.userId), outcome: game.outcome || 'completed', rounds: room.config?.rounds || 1 }) }),
        game.startedAt || Date.now(),
        game.endedAt || Date.now(),
      ],
    );
    for (let i = 0; i < room.members.length; i += 1) {
      const m = room.members[i];
      const isWinner = game.winnerId && game.winnerId === m.userId;
      const outcome = !game.winnerId ? 'draw' : isWinner ? 'win' : 'loss';
      const matchPoints = computeMatchPoints({ gameType: game.type, winnerId: game.winnerId || null, playerIds: room.members.map((member) => member.userId), outcome: game.outcome || 'completed', rounds: room.config?.rounds || 1 });
      const xpGain = matchPoints[m.userId] || (isWinner ? 30 : 12);
      await pool.query(
        `INSERT INTO fw_match_players (match_id, user_id, seat, score, outcome)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (match_id, user_id) DO NOTHING`,
        [room.matchId, m.userId, i, game.scores?.[m.userId] ?? matchPoints[m.userId] ?? (isWinner ? 1 : 0), outcome],
      );
      await pool.query(
        `UPDATE fw_profiles
         SET xp = xp + $2, level = GREATEST(1, FLOOR((xp + $2) / 100) + 1), updated_at = now()
         WHERE user_id = $1`,
        [m.userId, xpGain],
      );
    }
  } catch (error) {
    console.error('[fitworld] Failed to persist match result.', error);
  }
}

export function attachFitWorldRealtime(httpServer, options = {}) {
  const path = options.path || '/ws';
  const authResolver = options.authResolver || defaultAuthResolver;
  const maxCapacity = options.maxCapacity || MAX_INSTANCE_CAPACITY;
  const persistMatch = options.persistMatch || defaultPersistMatch;

  const instanceManager = new InstanceManager(maxCapacity);
  const clients = new Map(); // userId -> { ws, user, lastChatAt, lastMoveAt, blockedIds: Set }
  const roomManager = new RoomManager({ onMatchFinished: persistMatch, onRoomChanged: (room) => {
    if (room && !roomManager.rooms.has(room.id)) return;
    broadcastToRoom(room, { type: 'room_state', room: roomManager.serializeRoom(room) });
    broadcastRoomsList();
  } });

  const wss = new WebSocketServer({ noServer: true, maxPayload: 16 * 1024 });

  function broadcastToInstance(instanceId, payload, excludeUserId = null) {
    const inst = instanceManager.instances.get(instanceId);
    if (!inst) return;
    for (const uid of inst.players.keys()) {
      if (uid === excludeUserId) continue;
      const client = clients.get(uid);
      if (client) sendJson(client.ws, payload);
    }
  }

  function broadcastToRoom(room, payload) {
    if (!room) return;
    for (const member of room.members) {
      const client = clients.get(member.userId);
      if (client) sendJson(client.ws, payload);
    }
  }

  function broadcastRoomsList() {
    const rooms = roomManager.listPublicRooms();
    const payload = { type: 'rooms_list', rooms };
    for (const client of clients.values()) {
      sendJson(client.ws, payload);
    }
  }

  function broadcastPresence() {
    const payload = {
      type: 'presence',
      totalOnline: instanceManager.getTotalOnline(),
      instances: instanceManager.listInstances(),
    };
    for (const client of clients.values()) {
      sendJson(client.ws, payload);
    }
  }

  async function handleJoinZone(client, zoneId, opts = {}) {
    const prevInst = instanceManager.getInstanceOf(client.user.userId);
    if (prevInst) {
      broadcastToInstance(prevInst.instanceId, { type: 'player_left', userId: client.user.userId }, client.user.userId);
    }

    const targetZone = VALID_ZONE_IDS.has(zoneId) ? zoneId : 'plaza';
    const { instance, player } = instanceManager.joinZone(
      client.user.userId,
      {
        userId: client.user.userId,
        displayName: client.user.displayName,
        avatar: client.user.avatar,
        level: client.user.level,
        status: client.user.status || 'online',
        roomId: roomManager.getRoomOf(client.user.userId)?.id || null,
      },
      targetZone,
      {
        preferredInstanceId: opts.preferredInstanceId || null,
        friendUserIds: Array.isArray(opts.friendUserIds) ? opts.friendUserIds : [],
      },
    );

    const snapshot = [...instance.players.values()].map((p) => ({
      userId: p.userId,
      displayName: p.displayName,
      avatar: p.avatar,
      level: p.level,
      x: p.x,
      y: p.y,
      z: p.z,
      rotationY: p.rotationY,
      animation: p.animation,
      status: p.status,
      roomId: p.roomId,
    }));

    sendJson(client.ws, {
      type: 'zone_joined',
      zoneId: instance.zoneId,
      instanceId: instance.instanceId,
      maxCapacity: instance.maxCapacity,
      playerCount: instance.players.size,
      self: player,
      players: snapshot,
    });

    broadcastToInstance(
      instance.instanceId,
      { type: 'player_joined', player },
      client.user.userId,
    );
    broadcastPresence();
  }

  function handleMessage(client, raw) {
    let msg;
    try {
      msg = JSON.parse(String(raw));
    } catch {
      return sendJson(client.ws, { type: 'error', error: 'Dữ liệu gói tin không hợp lệ.' });
    }
    if (!msg || typeof msg.type !== 'string') return;

    const uid = client.user.userId;
    const now = Date.now();

    switch (msg.type) {
      case 'ping':
        return sendJson(client.ws, { type: 'pong', t: now });

      case 'join_zone':
        return void handleJoinZone(client, msg.zoneId, {
          preferredInstanceId: msg.instanceId || null,
          friendUserIds: msg.friendUserIds || [],
        });

      case 'move': {
        const inst = instanceManager.getInstanceOf(uid);
        const player = inst?.players.get(uid);
        if (!inst || !player) return;

        // Server-side speed & world bounds validation (anti-teleport).
        const dtSec = clamp((now - (client.lastMoveAt || now - 60)) / 1000, 0.03, 1.0);
        client.lastMoveAt = now;
        const maxDist = MAX_MOVE_SPEED * dtSec + 1.5;

        const targetX = clamp(Number(msg.x) || 0, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX);
        const targetZ = clamp(Number(msg.z) || 0, WORLD_BOUNDS.minZ, WORLD_BOUNDS.maxZ);
        const targetY = clamp(Number(msg.y) || 0, 0, 6);

        const dx = targetX - player.x;
        const dz = targetZ - player.z;
        const dist = Math.hypot(dx, dz);
        if (dist > maxDist && dist > 0) {
          const ratio = maxDist / dist;
          player.x += dx * ratio;
          player.z += dz * ratio;
        } else {
          player.x = targetX;
          player.z = targetZ;
        }
        player.y = targetY;
        player.rotationY = Number.isFinite(Number(msg.rotationY)) ? Number(msg.rotationY) : player.rotationY;
        player.animation = VALID_ANIMATIONS.has(msg.animation) ? msg.animation : 'idle';
        player.updatedAt = now;

        broadcastToInstance(
          inst.instanceId,
          {
            type: 'player_moved',
            userId: uid,
            x: Number(player.x.toFixed(2)),
            y: Number(player.y.toFixed(2)),
            z: Number(player.z.toFixed(2)),
            rotationY: Number(player.rotationY.toFixed(3)),
            animation: player.animation,
          },
          uid,
        );
        return;
      }

      case 'emote': {
        const inst = instanceManager.getInstanceOf(uid);
        if (!inst) return;
        const emoteId = String(msg.emote || '').slice(0, 20);
        if (!emoteId) return;
        broadcastToInstance(inst.instanceId, { type: 'player_emote', userId: uid, emote: emoteId, at: now });
        return;
      }

      case 'avatar_update': {
        client.user.avatar = sanitizeAvatar(msg.avatar);
        if (msg.displayName) client.user.displayName = sanitizeDisplayName(msg.displayName, client.user.displayName);
        const inst = instanceManager.getInstanceOf(uid);
        const player = inst?.players.get(uid);
        if (player) {
          player.avatar = client.user.avatar;
          player.displayName = client.user.displayName;
          broadcastToInstance(inst.instanceId, {
            type: 'player_updated',
            userId: uid,
            displayName: player.displayName,
            avatar: player.avatar,
          });
        }
        return;
      }

      case 'chat': {
        if (now - client.lastChatAt < CHAT_RATE_LIMIT_MS) {
          return sendJson(client.ws, { type: 'error', error: 'Bạn đang gửi tin nhắn hơi nhanh. Hãy chờ một chút.' });
        }
        client.lastChatAt = now;
        const checked = moderateChatMessage(msg.text);
        if (!checked.ok) return;

        const scope = msg.scope === 'room' ? 'room' : 'zone';
        const packet = {
          type: 'chat_message',
          id: `${now}-${Math.random().toString(36).slice(2, 7)}`,
          scope,
          userId: uid,
          displayName: client.user.displayName,
          text: checked.text,
          at: now,
        };

        if (scope === 'room') {
          const room = roomManager.getRoomOf(uid);
          if (!room) return sendJson(client.ws, { type: 'error', error: 'Bạn chưa ở trong phòng chơi.' });
          broadcastToRoom(room, packet);
        } else {
          const inst = instanceManager.getInstanceOf(uid);
          if (!inst) return;
          for (const targetUid of inst.players.keys()) {
            const target = clients.get(targetUid);
            if (!target || target.blockedIds.has(uid)) continue;
            sendJson(target.ws, packet);
          }
        }
        return;
      }

      case 'block_user': {
        const targetId = String(msg.targetUserId || '');
        if (!targetId || targetId === uid) return;
        if (msg.blocked === false) client.blockedIds.delete(targetId);
        else client.blockedIds.add(targetId);
        return sendJson(client.ws, { type: 'block_updated', blockedIds: [...client.blockedIds] });
      }

      case 'list_rooms':
        return sendJson(client.ws, { type: 'rooms_list', rooms: roomManager.listPublicRooms() });

      case 'list_online':
        return sendJson(client.ws, {
          type: 'online_list',
          players: instanceManager.getAllOnlineUsers(),
          instances: instanceManager.listInstances(),
        });

      case 'create_room': {
        const room = roomManager.createRoom({
          hostUser: client.user,
          gameType: msg.gameType,
          name: msg.name,
          isPrivate: Boolean(msg.isPrivate),
          zoneId: msg.zoneId || 'game-center',
          config: {
            ...(msg.config || msg.settings || {}),
            ...(msg.visibility ? { visibility: msg.visibility } : {}),
            ...(msg.description ? { description: msg.description } : {}),
            ...(msg.password ? { password: msg.password } : {}),
          },
        });
        sendJson(client.ws, { type: 'room_state', room });
        broadcastRoomsList();
        return;
      }

      case 'join_room': {
        const result = roomManager.joinRoom(msg.roomId, client.user, { password: msg.password || '' });
        if (!result.ok) return sendJson(client.ws, { type: 'error', error: result.error });
        broadcastToRoom(result.room, { type: 'room_state', room: result.room });
        broadcastRoomsList();
        return;
      }

      case 'update_room_config': {
        const result = roomManager.updateConfig(uid, msg.config || msg.settings || {});
        if (!result.ok) return sendJson(client.ws, { type: 'error', error: result.error });
        broadcastToRoom(result.room, { type: 'room_state', room: result.room });
        broadcastRoomsList();
        return;
      }

      case 'kick_member': {
        const result = roomManager.kickMember(uid, String(msg.targetUserId || ''));
        if (!result.ok) return sendJson(client.ws, { type: 'error', error: result.error });
        const target = clients.get(result.kickedUserId);
        if (target) sendJson(target.ws, { type: 'room_state', room: null, kicked: true });
        broadcastToRoom(result.room, { type: 'room_state', room: result.room });
        broadcastRoomsList();
        return;
      }

      case 'transfer_host': {
        const result = roomManager.transferHost(uid, String(msg.targetUserId || ''));
        if (!result.ok) return sendJson(client.ws, { type: 'error', error: result.error });
        broadcastToRoom(result.room, { type: 'room_state', room: result.room });
        return;
      }

      case 'vote_rematch': {
        const result = roomManager.voteRematch(uid);
        if (!result.ok) return sendJson(client.ws, { type: 'error', error: result.error });
        broadcastToRoom(result.room, { type: 'room_state', room: result.room });
        broadcastRoomsList();
        return;
      }

      case 'leave_room': {
        const res = roomManager.leaveRoom(uid);
        sendJson(client.ws, { type: 'room_state', room: null });
        if (res && !res.closed && res.room) {
          broadcastToRoom(res.room, { type: 'room_state', room: res.room });
        }
        broadcastRoomsList();
        return;
      }

      case 'invite_room': {
        const room = roomManager.getRoomOf(uid);
        const target = clients.get(String(msg.targetUserId || ''));
        if (!room || !target) return sendJson(client.ws, { type: 'error', error: 'Không thể gửi lời mời.' });
        sendJson(target.ws, {
          type: 'room_invite',
          fromUserId: uid,
          fromName: client.user.displayName,
          roomId: room.id,
          roomName: room.name,
          gameType: room.gameType,
        });
        return;
      }

      case 'set_room_game': {
        const result = roomManager.setGameType(uid, msg.gameType);
        if (!result.ok) return sendJson(client.ws, { type: 'error', error: result.error });
        broadcastToRoom(result.room, { type: 'room_state', room: result.room });
        broadcastRoomsList();
        return;
      }

      case 'set_ready': {
        const result = roomManager.setReady(uid, msg.ready);
        if (!result.ok) return sendJson(client.ws, { type: 'error', error: result.error });
        broadcastToRoom(result.room, { type: 'room_state', room: result.room });
        return;
      }

      case 'start_match': {
        const result = roomManager.startMatch(uid);
        if (!result.ok) return sendJson(client.ws, { type: 'error', error: result.error });
        broadcastToRoom(result.room, { type: 'room_state', room: result.room });
        broadcastRoomsList();
        // If it's a reaction test, schedule a go signal broadcast so clients light up in sync.
        if (result.room.game?.type === 'reaction-test' && result.room.game.goAt) {
          const roomRef = result.room;
          const delay = Math.max(0, roomRef.game.goAt - Date.now());
          setTimeout(() => {
            const liveRoom = roomManager.rooms.get(roomRef.id);
            if (liveRoom && liveRoom.game?.type === 'reaction-test' && liveRoom.game.status === 'playing') {
              broadcastToRoom(liveRoom, { type: 'room_state', room: roomManager.serializeRoom(liveRoom) });
            }
          }, delay + 10);
        }
        return;
      }

      case 'game_action': {
        const result = roomManager.submitAction(uid, msg.action);
        if (!result.ok) return sendJson(client.ws, { type: 'error', error: result.error });
        if (!result.duplicate) {
          broadcastToRoom(result.room, { type: 'room_state', room: result.room });
        }
        if (result.finished) {
          broadcastRoomsList();
        }
        return;
      }

      default:
        return;
    }
  }

  function handleDisconnect(client) {
    const uid = client.user.userId;
    if (clients.get(uid) === client) {
      clients.delete(uid);
    }
    const leftInst = instanceManager.leave(uid);
    if (leftInst) {
      broadcastToInstance(leftInst.instanceId, { type: 'player_left', userId: uid });
    }
    const pendingRoom = roomManager.markDisconnected(uid);
    if (pendingRoom?.immediate) {
      if (pendingRoom.immediate.closed) {
        for (const member of pendingRoom.room.members) {
          const target = clients.get(member.userId);
          if (target) sendJson(target.ws, { type: 'room_state', room: null });
        }
      } else if (pendingRoom.immediate.room) {
        broadcastToRoom(pendingRoom.immediate.room, { type: 'room_state', room: pendingRoom.immediate.room });
      }
    } else if (pendingRoom?.room) {
      broadcastToRoom(pendingRoom.room, { type: 'room_state', room: roomManager.serializeRoom(pendingRoom.room) });
    }
    broadcastRoomsList();
    broadcastPresence();
  }

  // HTTP upgrade handler for `/ws`.
  const onUpgrade = async (request, socket, head) => {
    let url;
    try {
      url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
    } catch {
      socket.destroy();
      return;
    }
    if (url.pathname !== path) return;

    let user = null;
    try {
      user = await authResolver(request);
    } catch (error) {
      console.error('[fitworld] WS auth error:', error);
    }
    if (!user || !user.userId) {
      socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
      socket.destroy();
      return;
    }

    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit('connection', ws, user);
    });
  };

  httpServer.on('upgrade', onUpgrade);

  wss.on('connection', (ws, user) => {
    // Disconnect any stale previous socket for the same user cleanly.
    const existing = clients.get(user.userId);
    if (existing && existing.ws !== ws) {
      try { existing.ws.close(1000, 'replaced'); } catch { /* ignore */ }
    }

    const client = {
      ws,
      user: { ...user },
      isAlive: true,
      lastChatAt: 0,
      lastMoveAt: 0,
      blockedIds: new Set(),
    };
    clients.set(user.userId, client);

    ws.on('pong', () => { client.isAlive = true; });
    ws.on('message', (data) => handleMessage(client, data));
    ws.on('close', () => handleDisconnect(client));
    ws.on('error', () => handleDisconnect(client));

    sendJson(ws, {
      type: 'welcome',
      self: {
        userId: user.userId,
        displayName: user.displayName,
        avatar: user.avatar,
        xp: user.xp || 0,
        level: user.level || 1,
      },
      maxInstanceCapacity: maxCapacity,
      rooms: roomManager.listPublicRooms(),
      instances: instanceManager.listInstances(),
    });
  });

  // Heartbeat sweep every 25s to drop dead connections cleanly.
  const heartbeat = setInterval(() => {
    for (const client of clients.values()) {
      if (!client.isAlive) {
        try { client.ws.terminate(); } catch { /* ignore */ }
        handleDisconnect(client);
        continue;
      }
      client.isAlive = false;
      try { client.ws.ping(); } catch { /* ignore */ }
    }
  }, 25000);
  heartbeat.unref?.();

  return {
    wss,
    instanceManager,
    roomManager,
    close() {
      clearInterval(heartbeat);
      httpServer.off('upgrade', onUpgrade);
      for (const client of clients.values()) {
        try { client.ws.close(1001, 'shutdown'); } catch { /* ignore */ }
      }
      wss.close();
    },
  };
}
