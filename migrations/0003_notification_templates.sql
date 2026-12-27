-- Notification templates and Web Push audience/retry metadata.
-- Additive migration: preserve all existing announcements, subscriptions and finance records.
ALTER TABLE web_push_notifications ADD COLUMN audience_roles TEXT NOT NULL DEFAULT '[]';
ALTER TABLE web_push_notifications ADD COLUMN failed_count INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS web_push_templates (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  target_type TEXT NOT NULL DEFAULT 'internal',
  target_value TEXT NOT NULL DEFAULT 'dashboard',
  audience_roles TEXT NOT NULL DEFAULT '[]',
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_web_push_templates_name ON web_push_templates(name);

CREATE TABLE IF NOT EXISTS system_announcement_templates (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  button_label TEXT,
  button_type TEXT NOT NULL DEFAULT 'none',
  button_target TEXT,
  audience_type TEXT NOT NULL DEFAULT 'all',
  audience_roles TEXT NOT NULL DEFAULT '[]',
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_system_announcement_templates_name
  ON system_announcement_templates(name);
