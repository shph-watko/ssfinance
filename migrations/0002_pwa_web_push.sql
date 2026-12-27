-- Progressive Web App and Web Push support. Additive only; existing finance data is untouched.
ALTER TABLE system_maintenance ADD COLUMN start_notified_at TEXT;
ALTER TABLE system_maintenance ADD COLUMN end_notified_at TEXT;

CREATE TABLE IF NOT EXISTS web_push_subscriptions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  expiration_time INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_web_push_subscriptions_user
  ON web_push_subscriptions(user_id);

CREATE TABLE IF NOT EXISTS web_push_announcements (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  image_key TEXT,
  image_type TEXT,
  target_type TEXT NOT NULL CHECK(target_type IN ('url','view')),
  target_url TEXT,
  target_view TEXT,
  created_by TEXT NOT NULL REFERENCES users(id),
  sent_count INTEGER NOT NULL DEFAULT 0,
  failed_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_web_push_announcements_created
  ON web_push_announcements(created_at DESC);
