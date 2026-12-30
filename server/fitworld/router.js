// Express REST API for FitWorld (/api/fitworld).
// Uses existing FitBody session auth (`requireUser` + `csrfProtection`).
// Never exposes emails, phone numbers, or auth secrets.

import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { pool } from '../db.js';
import { csrfProtection, randomToken, requireUser, tokenHash } from '../security.js';
import {
  DEFAULT_AVATAR,
  CHAT_RATE_LIMIT_MS,
  FITWORLD_ZONES,
  GAME_DEFINITIONS,
  MAX_CHAT_LENGTH,
  MAX_INSTANCE_CAPACITY,
  SHOP_ITEMS,
  levelFromXp,
  sanitizeAvatar,
  sanitizeDisplayName,
  moderateChatMessage,
} from './constants.js';
import { RoomManager } from './roomManager.js';

const router = Router();

let schemaPromise = null;
const presenceLastChatAt = new Map();
const restRoomManager = new RoomManager();

router.post('/ws-ticket', csrfProtection, requireUser, async (request, response, next) => {
  try {
    const ticket = randomToken(24);
    await pool.query('DELETE FROM fitworld_ws_tickets WHERE expires_at <= now()');
    await pool.query(
      `INSERT INTO fitworld_ws_tickets (token_hash, user_id, expires_at)
       VALUES ($1, $2, now() + interval '1 minute')`,
      [tokenHash(ticket), request.user.id],
    );
    response.json({ ticket });
  } catch (error) {
    next(error);
  }
});

function roomBucket(roomId) {
  return `fw-room:${String(roomId || '').toUpperCase()}`;
}

// Cross-instance safe room persistence: room payload merges atomically into the
// stored JSONB (members/lobby from the latest write, game state from the
// newest action), so two serverless instances racing on the same room cannot
// clobber each other's fields silently.
async function saveRestRoom(room) {
  if (!room) return;
  const payload = restRoomManager.serializeRoomForStorage(room);
  const payloadJson = JSON.stringify(payload);
  await pool.query(
    `INSERT INTO fw_room_state (room_id, payload, updated_at)
     VALUES ($1, $2::jsonb, now())
     ON CONFLICT (room_id) DO UPDATE
       SET payload = fw_room_state.payload || $2::jsonb,
           updated_at = now()`,
    [room.id, payloadJson],
  );
}

async function loadRestRoom(roomId) {
  const normalized = String(roomId || '').toUpperCase();
  const existing = restRoomManager.rooms.get(normalized);
  if (existing) return existing;
  const result = await pool.query(
    `SELECT payload FROM fw_room_state WHERE room_id = $1 AND updated_at > now() - interval '12 hours'`,
    [normalized],
  );
  if (!result.rowCount) return null;
  return restRoomManager.hydrateRoom(result.rows[0].payload);
}

async function listRestRooms() {
  await pool.query(`DELETE FROM fw_room_state WHERE updated_at < now() - interval '12 hours'`);
  const result = await pool.query(
    `SELECT payload FROM fw_room_state WHERE updated_at > now() - interval '12 hours' ORDER BY updated_at DESC LIMIT 60`,
  );
  for (const row of result.rows) restRoomManager.hydrateRoom(row.payload);
  return restRoomManager.listPublicRooms();
}

async function findRestRoomOfUser(user) {
  for (const room of restRoomManager.rooms.values()) {
    if (room.members.some((member) => member.userId === user.id && member.connected !== false)) return room;
  }
  const result = await pool.query(
    `SELECT payload FROM fw_room_state WHERE updated_at > now() - interval '12 hours' ORDER BY updated_at DESC LIMIT 200`,
  );
  for (const row of result.rows) {
    const room = restRoomManager.hydrateRoom(row.payload);
    if (room && room.members.some((member) => member.userId === user.id && member.connected !== false)) return room;
  }
  return null;
}

function roomMember(room, user) {
  return room.members.find((member) => member.userId === user.id) || null;
}

function ensureRoomMember(room, user) {
  const member = roomMember(room, user);
  if (member) {
    member.connected = true;
    member.displayName = sanitizeDisplayName(user.name || member.displayName);
  }
  return member;
}

function clampNumber(value, min, max, fallback = 0) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(min, Math.min(max, number));
}

async function ensureFitWorldSchema() {
  if (!schemaPromise) {
    schemaPromise = pool.query(`
      CREATE TABLE IF NOT EXISTS fw_profiles (
        user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
        display_name text NOT NULL,
        bio text NOT NULL DEFAULT '',
        avatar jsonb NOT NULL DEFAULT '{}'::jsonb,
        xp integer NOT NULL DEFAULT 0 CHECK (xp >= 0),
        level integer NOT NULL DEFAULT 1 CHECK (level >= 1),
        status text NOT NULL DEFAULT 'online',
        privacy jsonb NOT NULL DEFAULT '{"allowFriendRequests":true,"allowInvites":true,"showOnline":true}'::jsonb,
        equipped_items jsonb NOT NULL DEFAULT '{}'::jsonb,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT fw_display_name_length CHECK (char_length(display_name) BETWEEN 1 AND 32),
        CONSTRAINT fw_bio_length CHECK (char_length(bio) <= 160)
      );
      CREATE TABLE IF NOT EXISTS fw_friends (
        requester_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        addressee_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        status text NOT NULL CHECK (status IN ('pending', 'accepted', 'blocked')),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        PRIMARY KEY (requester_id, addressee_id),
        CONSTRAINT fw_friends_no_self CHECK (requester_id <> addressee_id)
      );
      CREATE INDEX IF NOT EXISTS fw_friends_addressee_idx ON fw_friends(addressee_id, status);
      CREATE TABLE IF NOT EXISTS fw_rooms (
        id text PRIMARY KEY,
        zone_id text NOT NULL,
        game_type text NOT NULL,
        host_id uuid REFERENCES users(id) ON DELETE SET NULL,
        name text NOT NULL,
        is_private boolean NOT NULL DEFAULT false,
        max_players integer NOT NULL DEFAULT 2 CHECK (max_players BETWEEN 2 AND 16),
        status text NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'playing', 'finished', 'closed')),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX IF NOT EXISTS fw_rooms_status_idx ON fw_rooms(status, game_type);
      CREATE TABLE IF NOT EXISTS fw_matches (
        id uuid PRIMARY KEY,
        room_id text,
        game_type text NOT NULL,
        winner_id uuid REFERENCES users(id) ON DELETE SET NULL,
        outcome text NOT NULL DEFAULT 'completed',
        state_summary jsonb NOT NULL DEFAULT '{}'::jsonb,
        started_at timestamptz NOT NULL DEFAULT now(),
        ended_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX IF NOT EXISTS fw_matches_game_idx ON fw_matches(game_type, ended_at DESC);
      CREATE TABLE IF NOT EXISTS fw_match_players (
        match_id uuid NOT NULL REFERENCES fw_matches(id) ON DELETE CASCADE,
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        seat integer NOT NULL DEFAULT 0,
        score integer NOT NULL DEFAULT 0,
        outcome text NOT NULL DEFAULT 'draw' CHECK (outcome IN ('win', 'loss', 'draw', 'abandoned')),
        PRIMARY KEY (match_id, user_id)
      );
      CREATE INDEX IF NOT EXISTS fw_match_players_user_idx ON fw_match_players(user_id);
      CREATE TABLE IF NOT EXISTS fw_inventory (
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        item_id text NOT NULL,
        unlocked_at timestamptz NOT NULL DEFAULT now(),
        PRIMARY KEY (user_id, item_id)
      );
      CREATE TABLE IF NOT EXISTS fw_achievements (
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        achievement_id text NOT NULL,
        unlocked_at timestamptz NOT NULL DEFAULT now(),
        PRIMARY KEY (user_id, achievement_id)
      );
      CREATE TABLE IF NOT EXISTS fw_challenge_records (
        id uuid PRIMARY KEY,
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        exercise_kind text NOT NULL,
        target integer NOT NULL CHECK (target >= 1 AND target <= 500),
        valid_count integer NOT NULL DEFAULT 0 CHECK (valid_count >= 0),
        completed boolean NOT NULL DEFAULT false,
        consent_saved boolean NOT NULL DEFAULT true,
        created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX IF NOT EXISTS fw_challenge_user_idx ON fw_challenge_records(user_id, created_at DESC);
      CREATE TABLE IF NOT EXISTS fw_reports (
        id uuid PRIMARY KEY,
        reporter_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        target_user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        reason text NOT NULL,
        context text NOT NULL DEFAULT '',
        status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'reviewed', 'dismissed')),
        created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX IF NOT EXISTS fw_reports_status_idx ON fw_reports(status, created_at DESC);
      CREATE TABLE IF NOT EXISTS fw_presence (
        user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
        zone_id varchar(32) NOT NULL,
        instance_id varchar(64) NOT NULL,
        x double precision NOT NULL DEFAULT 0,
        y double precision NOT NULL DEFAULT 0,
        z double precision NOT NULL DEFAULT 6,
        rotation_y double precision NOT NULL DEFAULT 0,
        animation varchar(32) NOT NULL DEFAULT 'idle',
        display_name varchar(32) NOT NULL,
        avatar jsonb NOT NULL DEFAULT '{}'::jsonb,
        last_seen timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX IF NOT EXISTS fw_presence_zone_seen_idx
        ON fw_presence(zone_id, last_seen DESC);
      CREATE TABLE IF NOT EXISTS fw_presence_events (
        id uuid PRIMARY KEY,
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        zone_id varchar(32) NOT NULL DEFAULT 'plaza',
        event_type varchar(32) NOT NULL,
        payload jsonb NOT NULL DEFAULT '{}'::jsonb,
        created_at timestamptz NOT NULL DEFAULT now()
      );
      ALTER TABLE fw_presence_events
        ADD COLUMN IF NOT EXISTS zone_id varchar(32) NOT NULL DEFAULT 'plaza';
      CREATE INDEX IF NOT EXISTS fw_presence_events_zone_created_idx
        ON fw_presence_events(zone_id, created_at DESC);
      CREATE TABLE IF NOT EXISTS fw_room_state (
        room_id text PRIMARY KEY,
        payload jsonb NOT NULL,
        updated_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX IF NOT EXISTS fw_room_state_updated_idx ON fw_room_state(updated_at DESC);
    `).catch((error) => {
      schemaPromise = null;
      throw error;
    });
  }
  await schemaPromise;
}

function chooseRestInstance(zoneId, allRows, selfUserId) {
  const counts = new Map();
  for (const row of allRows) {
    if (row.zoneId !== zoneId) continue;
    counts.set(row.instanceId, (counts.get(row.instanceId) || 0) + 1);
  }
  const selfRow = allRows.find((row) => row.userId === selfUserId);
  if (selfRow?.instanceId && selfRow.zoneId === zoneId) return selfRow.instanceId;
  for (let number = 1; number <= 1000; number += 1) {
    const instanceId = `${zoneId}-${number}`;
    if ((counts.get(instanceId) || 0) < MAX_INSTANCE_CAPACITY) return instanceId;
  }
  return `${zoneId}-overflow`;
}

// Public metadata (safe without login).
router.get('/meta', (_req, res) => {
  res.json({
    zones: FITWORLD_ZONES,
    games: Object.values(GAME_DEFINITIONS),
    shopItems: SHOP_ITEMS,
  });
});

// ---- PostgreSQL-backed FitWorld rooms for the authenticated REST API ----
async function persistRestRoomsForUser(room) {
  if (!room) return;
  try {
    await saveRestRoom(room);
  } catch (error) {
    console.error('[fitworld] Failed to persist room state.', error);
  }
}

router.get('/rooms', requireUser, async (_req, res, next) => {
  try {
    await ensureFitWorldSchema();
    await listRestRooms();
    res.json({ rooms: restRoomManager.listPublicRooms() });
  } catch (error) { next(error); }
});

router.get('/room/current', requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const room = await findRestRoomOfUser(req.user);
    res.json({ room: room ? restRoomManager.serializeRoom(room) : null });
  } catch (error) { next(error); }
});

router.post('/rooms', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const existing = await findRestRoomOfUser(req.user);
    if (existing) restRoomManager.leaveRoom(req.user.id);
    const room = restRoomManager.createRoom({
      hostUser: { userId: req.user.id, displayName: sanitizeDisplayName(req.user.name), avatar: DEFAULT_AVATAR },
      gameType: req.body?.gameType || 'chess',
      name: req.body?.name,
      isPrivate: Boolean(req.body?.isPrivate),
      zoneId: req.body?.zoneId || 'game-center',
      config: req.body?.config || req.body?.settings || {},
    });
    const stored = restRoomManager.rooms.get(room.id);
    await persistRestRoomsForUser(stored);
    res.json({ room });
  } catch (error) { next(error); }
});

router.post('/rooms/:roomId/join', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const room = await loadRestRoom(req.params.roomId);
    if (!room) return res.status(404).json({ error: 'Không tìm thấy phòng chơi.' });
    const result = restRoomManager.joinRoom(req.params.roomId, {
      userId: req.user.id,
      displayName: sanitizeDisplayName(req.user.name),
      avatar: DEFAULT_AVATAR,
    }, { password: req.body?.password || '' });
    if (!result.ok) return res.status(400).json({ error: result.error });
    const stored = restRoomManager.rooms.get(room.id);
    await persistRestRoomsForUser(stored);
    res.json({ room: restRoomManager.serializeRoom(stored) });
  } catch (error) { next(error); }
});

router.post('/rooms/:roomId/config', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const room = await loadRestRoom(req.params.roomId);
    if (!room) return res.status(404).json({ error: 'Không tìm thấy phòng chơi.' });
    const result = restRoomManager.updateConfig(req.user.id, req.body?.config || req.body?.settings || {});
    if (!result.ok) return res.status(400).json({ error: result.error });
    await persistRestRoomsForUser(restRoomManager.rooms.get(room.id));
    res.json({ room: result.room });
  } catch (error) { next(error); }
});

router.post('/rooms/:roomId/ready', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const room = await loadRestRoom(req.params.roomId);
    if (!room) return res.status(404).json({ error: 'Không tìm thấy phòng chơi.' });
    const result = restRoomManager.setReady(req.user.id, Boolean(req.body?.ready));
    if (!result.ok) return res.status(400).json({ error: result.error });
    await persistRestRoomsForUser(restRoomManager.rooms.get(room.id));
    res.json({ room: result.room });
  } catch (error) { next(error); }
});

router.post('/rooms/:roomId/start', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const room = await loadRestRoom(req.params.roomId);
    if (!room) return res.status(404).json({ error: 'Không tìm thấy phòng chơi.' });
    const result = restRoomManager.startMatch(req.user.id);
    if (!result.ok) return res.status(400).json({ error: result.error });
    await persistRestRoomsForUser(restRoomManager.rooms.get(room.id));
    res.json({ room: result.room });
  } catch (error) { next(error); }
});

router.post('/rooms/:roomId/action', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const room = await loadRestRoom(req.params.roomId);
    if (!room) return res.status(404).json({ error: 'Không tìm thấy phòng chơi.' });
    const result = restRoomManager.submitAction(req.user.id, req.body?.action || {});
    if (!result.ok) return res.status(400).json({ error: result.error });
    await persistRestRoomsForUser(restRoomManager.rooms.get(room.id));
    res.json({ room: result.room, finished: Boolean(result.finished) });
  } catch (error) { next(error); }
});

router.post('/rooms/:roomId/rematch', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const room = await loadRestRoom(req.params.roomId);
    if (!room) return res.status(404).json({ error: 'Không tìm thấy phòng chơi.' });
    const result = restRoomManager.voteRematch(req.user.id);
    if (!result.ok) return res.status(400).json({ error: result.error });
    await persistRestRoomsForUser(restRoomManager.rooms.get(room.id));
    res.json({ room: result.room, rematchStarted: result.rematchStarted });
  } catch (error) { next(error); }
});

router.post('/rooms/leave', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const room = await findRestRoomOfUser(req.user);
    if (!room) return res.json({ ok: true, room: null });
    restRoomManager.leaveRoom(req.user.id);
    const remaining = restRoomManager.rooms.get(room.id);
    if (remaining) await persistRestRoomsForUser(remaining);
    else await pool.query('DELETE FROM fw_room_state WHERE room_id = $1', [room.id]);
    res.json({ ok: true, room: remaining ? restRoomManager.serializeRoom(remaining) : null });
  } catch (error) { next(error); }
});

// Get or auto-create FitWorld player profile linked to FitBody user.
router.get('/profile', requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const existing = await pool.query(
      `SELECT user_id AS "userId", display_name AS "displayName", bio, avatar, xp, level,
              status, privacy, equipped_items AS "equippedItems", created_at AS "createdAt"
       FROM fw_profiles WHERE user_id = $1`,
      [req.user.id],
    );
    if (existing.rowCount) {
      return res.json({ profile: existing.rows[0] });
    }
    const displayName = sanitizeDisplayName(req.user.name);
    const created = await pool.query(
      `INSERT INTO fw_profiles (user_id, display_name, avatar, xp, level)
       VALUES ($1, $2, $3::jsonb, 0, 1)
       ON CONFLICT (user_id) DO UPDATE SET updated_at = now()
       RETURNING user_id AS "userId", display_name AS "displayName", bio, avatar, xp, level,
                 status, privacy, equipped_items AS "equippedItems", created_at AS "createdAt"`,
      [req.user.id, displayName, JSON.stringify(DEFAULT_AVATAR)],
    );
    res.json({ profile: created.rows[0] });
  } catch (error) {
    next(error);
  }
});

router.put('/profile', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const displayName = sanitizeDisplayName(req.body?.displayName, req.user.name);
    const bio = String(req.body?.bio || '').replace(/[<>]/g, '').trim().slice(0, 160);
    const avatar = sanitizeAvatar(req.body?.avatar);
    const privacyInput = req.body?.privacy && typeof req.body.privacy === 'object' ? req.body.privacy : {};
    const privacy = {
      allowFriendRequests: privacyInput.allowFriendRequests !== false,
      allowInvites: privacyInput.allowInvites !== false,
      showOnline: privacyInput.showOnline !== false,
    };

    const result = await pool.query(
      `INSERT INTO fw_profiles (user_id, display_name, bio, avatar, privacy, updated_at)
       VALUES ($1, $2, $3, $4::jsonb, $5::jsonb, now())
       ON CONFLICT (user_id) DO UPDATE
         SET display_name = EXCLUDED.display_name,
             bio = EXCLUDED.bio,
             avatar = EXCLUDED.avatar,
             privacy = EXCLUDED.privacy,
             updated_at = now()
       RETURNING user_id AS "userId", display_name AS "displayName", bio, avatar, xp, level,
                 status, privacy, equipped_items AS "equippedItems"`,
      [req.user.id, displayName, bio, JSON.stringify(avatar), JSON.stringify(privacy)],
    );
    res.json({ profile: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// Leaderboard (public FitWorld displayName + xp/level only — never email!).
router.get('/leaderboard', async (_req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const result = await pool.query(
      `SELECT user_id AS "userId", display_name AS "displayName", avatar, xp, level
       FROM fw_profiles
       ORDER BY xp DESC, updated_at ASC
       LIMIT 25`,
    );
    res.json({ leaderboard: result.rows });
  } catch (error) {
    next(error);
  }
});

// Friends & Requests
router.get('/friends', requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const result = await pool.query(
      `SELECT f.requester_id AS "requesterId", f.addressee_id AS "addresseeId", f.status,
              CASE WHEN f.requester_id = $1 THEN p2.user_id ELSE p1.user_id END AS "userId",
              CASE WHEN f.requester_id = $1 THEN COALESCE(p2.display_name, u2.name) ELSE COALESCE(p1.display_name, u1.name) END AS "displayName",
              CASE WHEN f.requester_id = $1 THEN p2.avatar ELSE p1.avatar END AS "avatar",
              CASE WHEN f.requester_id = $1 THEN COALESCE(p2.level, 1) ELSE COALESCE(p1.level, 1) END AS "level"
       FROM fw_friends f
       JOIN users u1 ON u1.id = f.requester_id
       JOIN users u2 ON u2.id = f.addressee_id
       LEFT JOIN fw_profiles p1 ON p1.user_id = f.requester_id
       LEFT JOIN fw_profiles p2 ON p2.user_id = f.addressee_id
       WHERE f.requester_id = $1 OR f.addressee_id = $1
       ORDER BY f.updated_at DESC`,
      [req.user.id],
    );
    res.json({ relations: result.rows });
  } catch (error) {
    next(error);
  }
});

router.post('/friends/request', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const targetId = String(req.body?.targetUserId || '');
    if (!targetId || targetId === req.user.id) {
      return res.status(400).json({ error: 'Người chơi không hợp lệ.' });
    }
    await pool.query(
      `INSERT INTO fw_friends (requester_id, addressee_id, status, updated_at)
       VALUES ($1, $2, 'pending', now())
       ON CONFLICT (requester_id, addressee_id) DO UPDATE
         SET status = CASE WHEN fw_friends.status = 'blocked' THEN 'blocked' ELSE 'pending' END,
             updated_at = now()`,
      [req.user.id, targetId],
    );
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

router.post('/friends/respond', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const requesterId = String(req.body?.requesterId || '');
    const accept = Boolean(req.body?.accept);
    if (!requesterId) return res.status(400).json({ error: 'Thiếu thông tin lời mời.' });
    if (accept) {
      await pool.query(
        `UPDATE fw_friends SET status = 'accepted', updated_at = now()
         WHERE requester_id = $1 AND addressee_id = $2 AND status = 'pending'`,
        [requesterId, req.user.id],
      );
    } else {
      await pool.query(
        `DELETE FROM fw_friends WHERE requester_id = $1 AND addressee_id = $2 AND status = 'pending'`,
        [requesterId, req.user.id],
      );
    }
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

router.post('/players/report', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const targetUserId = String(req.body?.targetUserId || '');
    const reason = String(req.body?.reason || '').trim().slice(0, 100);
    const context = String(req.body?.context || '').trim().slice(0, 300);
    if (!targetUserId || !reason) return res.status(400).json({ error: 'Vui lòng nêu lý do báo cáo.' });
    await pool.query(
      `INSERT INTO fw_reports (id, reporter_id, target_user_id, reason, context)
       VALUES ($1, $2, $3, $4, $5)`,
      [randomUUID(), req.user.id, targetUserId, reason, context],
    );
    res.json({ ok: true, message: 'Đã ghi nhận báo cáo để xem xét.' });
  } catch (error) {
    next(error);
  }
});

// REST presence fallback for serverless hosts that cannot accept WebSocket upgrades.
router.post('/presence/heartbeat', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const zoneId = FITWORLD_ZONES.some((zone) => zone.id === req.body?.zoneId)
      ? req.body.zoneId
      : 'plaza';
    const meta = FITWORLD_ZONES.find((zone) => zone.id === zoneId) || FITWORLD_ZONES[0];
    const profile = await pool.query(
      `SELECT display_name AS "displayName", avatar
       FROM fw_profiles WHERE user_id = $1`,
      [req.user.id],
    );
    const displayName = sanitizeDisplayName(profile.rows[0]?.displayName || req.user.name);
    const avatar = sanitizeAvatar(profile.rows[0]?.avatar);
    const state = req.body?.state && typeof req.body.state === 'object' ? req.body.state : {};
    const x = Number.isFinite(Number(state.x)) ? Number(state.x) : meta.spawn.x;
    const y = Number.isFinite(Number(state.y)) ? Number(state.y) : 0;
    const z = Number.isFinite(Number(state.z)) ? Number(state.z) : meta.spawn.z;
    const rotationY = Number.isFinite(Number(state.rotationY)) ? Number(state.rotationY) : 0;
    const animation = String(state.animation || 'idle').slice(0, 32);
    // Only inspect recent presence in the current zone; no full-table scan per heartbeat.
    const activeRows = await pool.query(
      `SELECT user_id AS "userId", zone_id AS "zoneId", instance_id AS "instanceId"
       FROM fw_presence
       WHERE zone_id = $1 AND last_seen >= now() - interval '30 seconds'`,
      [zoneId],
    );
    const instanceId = chooseRestInstance(zoneId, activeRows.rows, req.user.id);
    const clampedX = clampNumber(x, -48, 48, meta.spawn.x);
    const clampedY = clampNumber(y, 0, 6, 0);
    const clampedZ = clampNumber(z, -48, 48, meta.spawn.z);

    await pool.query(
      `INSERT INTO fw_presence
        (user_id, zone_id, instance_id, x, y, z, rotation_y, animation, display_name, avatar, last_seen)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, now())
       ON CONFLICT (user_id) DO UPDATE SET
        zone_id = EXCLUDED.zone_id,
        instance_id = EXCLUDED.instance_id,
        x = EXCLUDED.x,
        y = EXCLUDED.y,
        z = EXCLUDED.z,
        rotation_y = EXCLUDED.rotation_y,
        animation = EXCLUDED.animation,
        display_name = EXCLUDED.display_name,
        avatar = EXCLUDED.avatar,
        last_seen = now()`,
      [req.user.id, zoneId, instanceId, clampedX, clampedY, clampedZ, rotationY, animation, displayName, JSON.stringify(avatar)],
    );
    const players = await pool.query(
      `SELECT user_id AS "userId", zone_id AS "zoneId", instance_id AS "instanceId",
              x, y, z, rotation_y AS "rotationY", animation,
              display_name AS "displayName", avatar
       FROM fw_presence
       WHERE zone_id = $1 AND instance_id = $2 AND last_seen >= now() - interval '30 seconds'
       ORDER BY last_seen DESC
       LIMIT $3`,
      [zoneId, instanceId, MAX_INSTANCE_CAPACITY],
    );
    res.json({ ok: true, instanceId, players: players.rows, maxCapacity: MAX_INSTANCE_CAPACITY });
  } catch (error) {
    next(error);
  }
});

router.get('/presence/state', requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const zoneId = String(req.query.zoneId || 'plaza');
    await pool.query(`DELETE FROM fw_presence WHERE last_seen < now() - interval '30 seconds'`);
    const safeZoneId = FITWORLD_ZONES.some((zone) => zone.id === zoneId) ? zoneId : 'plaza';
    const activeRows = await pool.query(
      `SELECT user_id AS "userId", zone_id AS "zoneId", instance_id AS "instanceId"
       FROM fw_presence
       WHERE zone_id = $1 AND last_seen >= now() - interval '30 seconds'`,
      [safeZoneId],
    );
    const instanceId = chooseRestInstance(safeZoneId, activeRows.rows, req.user.id);
    const result = await pool.query(
      `SELECT user_id AS "userId", zone_id AS "zoneId", instance_id AS "instanceId",
              x, y, z, rotation_y AS "rotationY", animation,
              display_name AS "displayName", avatar
       FROM fw_presence
       WHERE zone_id = $1 AND instance_id = $2 AND last_seen >= now() - interval '30 seconds'
       ORDER BY last_seen DESC
       LIMIT $3`,
      [safeZoneId, instanceId, MAX_INSTANCE_CAPACITY],
    );
    const events = await pool.query(
      `SELECT id, user_id AS "userId", event_type AS "eventType", payload, created_at AS "createdAt"
       FROM fw_presence_events
       WHERE zone_id = $1 AND created_at >= now() - interval '2 minutes'
       ORDER BY created_at ASC
       LIMIT 100`,
      [safeZoneId],
    );
    res.json({
      players: result.rows,
      events: events.rows,
      instanceId,
      maxCapacity: MAX_INSTANCE_CAPACITY,
      totalOnline: activeRows.rows.length,
      sameInstancePlayers: result.rows,
      serverTime: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
});

router.post('/presence/event', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const eventType = String(req.body?.eventType || '');
    if (!['chat', 'emote'].includes(eventType)) {
      return res.status(400).json({ error: 'Sự kiện FitWorld không hợp lệ.' });
    }
    const rawText = String(req.body?.text || '').trim().slice(0, MAX_CHAT_LENGTH + 30);
    if (!rawText) return res.status(400).json({ error: 'Nội dung trống.' });
    let text = rawText;
    if (eventType === 'chat') {
      const now = Date.now();
      const lastChatAt = presenceLastChatAt.get(req.user.id) || 0;
      if (now - lastChatAt < CHAT_RATE_LIMIT_MS) {
        return res.status(429).json({ error: 'Bạn đang gửi tin nhắn hơi nhanh. Hãy chờ một chút.' });
      }
      presenceLastChatAt.set(req.user.id, now);
      if (presenceLastChatAt.size > 5000) presenceLastChatAt.clear();
      const checked = moderateChatMessage(rawText);
      if (!checked.ok) return res.status(400).json({ error: 'Nội dung trống.' });
      text = checked.text;
    }
    const zoneId = FITWORLD_ZONES.some((zone) => zone.id === req.body?.zoneId)
      ? req.body.zoneId
      : 'plaza';
    await pool.query(
      `INSERT INTO fw_presence_events (id, user_id, zone_id, event_type, payload)
       VALUES ($1, $2, $3, $4, $5::jsonb)`,
      [randomUUID(), req.user.id, zoneId, eventType, JSON.stringify({ text })],
    );
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

// Voluntary Fitness Challenge result (saved ONLY when user explicitly consents).
router.post('/challenges', csrfProtection, requireUser, async (req, res, next) => {
  try {
    await ensureFitWorldSchema();
    const consent = Boolean(req.body?.consentSaved);
    if (!consent) return res.json({ ok: true, saved: false });
    const exerciseKind = String(req.body?.exerciseKind || '').slice(0, 40);
    const target = Math.max(1, Math.min(500, Math.floor(Number(req.body?.target) || 10)));
    const validCount = Math.max(0, Math.min(500, Math.floor(Number(req.body?.validCount) || 0)));
    const completed = validCount >= target;
    await pool.query(
      `INSERT INTO fw_challenge_records (id, user_id, exercise_kind, target, valid_count, completed, consent_saved)
       VALUES ($1, $2, $3, $4, $5, $6, true)`,
      [randomUUID(), req.user.id, exerciseKind, target, validCount, completed],
    );
    const xpGain = completed ? 40 : 10;
    const updated = await pool.query(
      `UPDATE fw_profiles
       SET xp = xp + $2, level = $3, updated_at = now()
       WHERE user_id = $1
       RETURNING xp, level`,
      [req.user.id, xpGain, levelFromXp(xpGain)],
    );
    // Recompute exact level based on new total XP
    if (updated.rowCount) {
      const exactLevel = levelFromXp(updated.rows[0].xp);
      await pool.query('UPDATE fw_profiles SET level = $2 WHERE user_id = $1', [req.user.id, exactLevel]);
    }
    res.json({ ok: true, saved: true, completed, xpGain });
  } catch (error) {
    next(error);
  }
});

export default router;
