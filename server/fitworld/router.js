// Express REST API for FitWorld (/api/fitworld).
// Uses existing FitBody session auth (`requireUser` + `csrfProtection`).
// Never exposes emails, phone numbers, or auth secrets.

import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { pool } from '../db.js';
import { csrfProtection, requireUser } from '../security.js';
import {
  DEFAULT_AVATAR,
  FITWORLD_ZONES,
  GAME_DEFINITIONS,
  SHOP_ITEMS,
  levelFromXp,
  sanitizeAvatar,
  sanitizeDisplayName,
} from './constants.js';

const router = Router();

// Public metadata (safe without login).
router.get('/meta', (_req, res) => {
  res.json({
    zones: FITWORLD_ZONES,
    games: Object.values(GAME_DEFINITIONS),
    shopItems: SHOP_ITEMS,
  });
});

// Get or auto-create FitWorld player profile linked to FitBody user.
router.get('/profile', requireUser, async (req, res, next) => {
  try {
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

// Voluntary Fitness Challenge result (saved ONLY when user explicitly consents).
router.post('/challenges', csrfProtection, requireUser, async (req, res, next) => {
  try {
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
