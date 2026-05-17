CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,
  google_id TEXT UNIQUE,
  display_name TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS addictions (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  quit_style TEXT NOT NULL,
  why TEXT,
  triggers JSONB NOT NULL DEFAULT '[]'::jsonb,
  goals JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS urge_logs (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  addiction_id UUID REFERENCES addictions(id) ON DELETE CASCADE,
  intensity INTEGER NOT NULL CHECK (intensity BETWEEN 1 AND 10),
  logged_at TIMESTAMP NOT NULL,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS relapse_logs (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  addiction_id UUID REFERENCES addictions(id) ON DELETE CASCADE,
  reason TEXT,
  emotional_state TEXT,
  trigger TEXT,
  location TEXT,
  intensity INTEGER CHECK (intensity BETWEEN 1 AND 10),
  relapsed_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS daily_checkins (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mood INTEGER CHECK (mood BETWEEN 1 AND 10),
  energy INTEGER CHECK (energy BETWEEN 1 AND 10),
  stress INTEGER CHECK (stress BETWEEN 1 AND 10),
  confidence INTEGER CHECK (confidence BETWEEN 1 AND 10),
  sleep_quality INTEGER CHECK (sleep_quality BETWEEN 1 AND 10),
  craving_intensity INTEGER CHECK (craving_intensity BETWEEN 1 AND 10),
  checkin_date DATE NOT NULL,
  UNIQUE (user_id, checkin_date)
);

CREATE TABLE IF NOT EXISTS ai_conversations (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mode TEXT NOT NULL,
  message_role TEXT NOT NULL,
  message_text TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
