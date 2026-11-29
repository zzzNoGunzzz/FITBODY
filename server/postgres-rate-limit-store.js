import { createHash } from 'node:crypto';
import { pool } from './db.js';

export default class PostgresRateLimitStore {
  constructor(prefix) {
    this.prefix = prefix;
    this.localKeys = false;
    this.windowMs = 0;
    this.lastCleanupAt = 0;
  }

  init(options) {
    this.windowMs = options.windowMs;
  }

  hashKey(key) {
    return createHash('sha256').update(`${this.prefix}:${key}`).digest('hex');
  }

  async increment(key) {
    if (!Number.isFinite(this.windowMs) || this.windowMs <= 0) {
      throw new Error('Rate-limit window must be a positive number.');
    }
    const keyHash = this.hashKey(key);
    const result = await pool.query(
      `INSERT INTO auth_rate_limits (key_hash, hit_count, reset_at)
       VALUES ($1, 1, now() + ($2 * interval '1 millisecond'))
       ON CONFLICT (key_hash) DO UPDATE
       SET hit_count = CASE
             WHEN auth_rate_limits.reset_at <= now() THEN 1
             ELSE auth_rate_limits.hit_count + 1
           END,
           reset_at = CASE
             WHEN auth_rate_limits.reset_at <= now() THEN EXCLUDED.reset_at
             ELSE auth_rate_limits.reset_at
           END
       RETURNING hit_count, reset_at`,
      [keyHash, this.windowMs],
    );

    if (Date.now() - this.lastCleanupAt > 60_000) {
      this.lastCleanupAt = Date.now();
      void pool.query("DELETE FROM auth_rate_limits WHERE reset_at < now() - interval '1 day'")
        .catch((error) => console.error('Unable to clean expired rate-limit counters.', error));
    }

    return {
      totalHits: Number(result.rows[0].hit_count),
      resetTime: result.rows[0].reset_at,
    };
  }

  async decrement(key) {
    await pool.query(
      'UPDATE auth_rate_limits SET hit_count = GREATEST(hit_count - 1, 0) WHERE key_hash = $1',
      [this.hashKey(key)],
    );
  }

  async resetKey(key) {
    await pool.query('DELETE FROM auth_rate_limits WHERE key_hash = $1', [this.hashKey(key)]);
  }
}
