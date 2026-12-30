-- Discord bot notifications, OAuth account linking, and private report workflow
CREATE TABLE IF NOT EXISTS user_discord_accounts (
 user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 discord_user_id TEXT NOT NULL UNIQUE,
 username TEXT NOT NULL,
 global_name TEXT,
 avatar TEXT,
 linked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS discord_oauth_states (
 state_hash TEXT PRIMARY KEY,
 user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
 flow TEXT NOT NULL CHECK(flow IN ('login','link')),
 remember INTEGER NOT NULL DEFAULT 0 CHECK(remember IN (0,1)),
 code_verifier TEXT NOT NULL,
 expires_at INTEGER NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_discord_oauth_states_expiry ON discord_oauth_states(expires_at);
CREATE TABLE IF NOT EXISTS discord_reports (
 id TEXT PRIMARY KEY,
 report_code TEXT NOT NULL UNIQUE,
 reporter_discord_id TEXT NOT NULL,
 reporter_discord_username TEXT NOT NULL,
 linked_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
 details TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'open',
 public_channel_id TEXT,
 public_message_id TEXT,
 issues_channel_id TEXT,
 issue_message_id TEXT,
 initial_attachments_json TEXT NOT NULL DEFAULT '[]',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_discord_reports_reporter ON discord_reports(reporter_discord_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_discord_reports_status ON discord_reports(status,created_at DESC);
CREATE TABLE IF NOT EXISTS discord_report_replies (
 id TEXT PRIMARY KEY,
 report_id TEXT NOT NULL REFERENCES discord_reports(id) ON DELETE CASCADE,
 responder_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
 responder_discord_id TEXT NOT NULL,
 responder_discord_username TEXT NOT NULL,
 details TEXT NOT NULL,
 attachments_json TEXT NOT NULL DEFAULT '[]',
 delivery_status TEXT NOT NULL DEFAULT 'pending',
 delivery_error TEXT,
 dm_channel_id TEXT,
 dm_message_id TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_discord_report_replies_report ON discord_report_replies(report_id,created_at);

CREATE TABLE IF NOT EXISTS discord_interaction_receipts (
 interaction_id TEXT PRIMARY KEY,
 expires_at INTEGER NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_discord_interaction_receipts_expiry ON discord_interaction_receipts(expires_at);
