export function isValidNativeAuthTicket(ticket) {
  return /^[\w-]{32,256}$/.test(String(ticket || ''));
}

export async function consumeNativeAuthHandoff(pool, ticketHash) {
  const result = await pool.query(
    `DELETE FROM native_auth_handoffs
     WHERE token_hash = $1 AND expires_at > now()
     RETURNING user_id, requires_two_factor`,
    [ticketHash],
  );
  if (!result.rowCount) return null;
  return result.rows[0];
}
