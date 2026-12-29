CREATE TABLE IF NOT EXISTS native_auth_handoffs (
  token_hash char(64) PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  requires_two_factor boolean NOT NULL DEFAULT false,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS native_auth_handoffs_expires_at_idx
  ON native_auth_handoffs(expires_at);
