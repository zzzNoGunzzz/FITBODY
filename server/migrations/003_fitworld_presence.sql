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

