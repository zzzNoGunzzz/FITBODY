import { Router } from 'express';
import { pool } from './db.js';
import { csrfProtection, requireUser } from './security.js';

const router = Router();

router.get('/', requireUser, async (request, response, next) => {
  try {
    const result = await pool.query(
      'SELECT data, updated_at AS "updatedAt" FROM account_data WHERE user_id = $1',
      [request.user.id],
    );
    if (!result.rowCount) return response.json({ hasData: false, data: null });
    response.json({ hasData: true, data: result.rows[0].data, updatedAt: result.rows[0].updatedAt });
  } catch (error) {
    next(error);
  }
});

router.put('/', csrfProtection, requireUser, async (request, response, next) => {
  const {
    saved,
    history,
    activeSession,
    outfit = '',
    avatarGender = 'male',
    weekPlan,
  } = request.body || {};
  const hasWeekPlan = weekPlan !== undefined;
  const normalizedWeekPlan = hasWeekPlan ? weekPlan : null;
  const weekPlanDays = normalizedWeekPlan && Array.isArray(normalizedWeekPlan.days) ? normalizedWeekPlan.days : null;
  if (
    !Array.isArray(saved) || saved.length > 200
    || !Array.isArray(history) || history.length > 1000
    || (activeSession !== null && (typeof activeSession !== 'object' || Array.isArray(activeSession)))
    || typeof outfit !== 'string' || outfit.length > 80
    || !['male', 'female'].includes(avatarGender)
    || (hasWeekPlan && normalizedWeekPlan !== null && (
      typeof normalizedWeekPlan !== 'object'
      || Array.isArray(normalizedWeekPlan)
      || !weekPlanDays
      || weekPlanDays.length > 7
      || weekPlanDays.some((day) => !Array.isArray(day) || day.length > 20)
    ))
  ) {
    return response.status(400).json({ error: 'Dữ liệu tài khoản không hợp lệ hoặc vượt giới hạn.' });
  }
  try {
    const data = { saved, history, activeSession, outfit, avatarGender };
    if (hasWeekPlan) data.weekPlan = normalizedWeekPlan;
    const result = await pool.query(
      `INSERT INTO account_data (user_id, data, updated_at)
       VALUES ($1, $2::jsonb, now())
       ON CONFLICT (user_id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()
       RETURNING updated_at AS "updatedAt"`,
      [request.user.id, JSON.stringify(data)],
    );
    response.json({ updatedAt: result.rows[0].updatedAt });
  } catch (error) {
    next(error);
  }
});

router.use((error, request, response, next) => {
  if (response.headersSent) return next(error);
  console.error('Account data request failed.', error);
  response.status(500).json({ error: 'Không thể lưu dữ liệu tài khoản. Hãy thử lại sau.' });
});

export default router;
