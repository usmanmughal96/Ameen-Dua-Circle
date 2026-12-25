CREATE TABLE IF NOT EXISTS ameen_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  display_name TEXT NOT NULL,
  client_id TEXT NOT NULL UNIQUE,
  consent_analytics INTEGER NOT NULL DEFAULT 1,
  consent_version TEXT NOT NULL,
  consented_at TEXT NOT NULL,
  first_seen_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  visit_count INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS ameen_activity (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES ameen_users(id) ON DELETE CASCADE,
  activity_type TEXT NOT NULL CHECK (activity_type IN ('visit','dua_prepared','worker_started')),
  category TEXT,
  content_reference TEXT,
  automated INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_ameen_activity_created ON ameen_activity(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ameen_activity_user ON ameen_activity(user_id);
