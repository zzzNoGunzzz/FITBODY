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
