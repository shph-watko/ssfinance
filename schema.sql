PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (
 id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE, display_name TEXT NOT NULL,
 password_hash TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('super_admin','president','vice_president','treasurer','member')),
 student_id TEXT, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS sessions (
 token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), expires_at INTEGER NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS bank_accounts (
 id TEXT PRIMARY KEY, bank_name TEXT NOT NULL, account_name TEXT NOT NULL, account_number TEXT NOT NULL DEFAULT '', purpose TEXT NOT NULL,
 opening_balance INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS transactions (
 id TEXT PRIMARY KEY, type TEXT NOT NULL CHECK(type IN ('income','expense','transfer_in','transfer_out','contribution')),
 account_id TEXT NOT NULL REFERENCES bank_accounts(id), amount INTEGER NOT NULL CHECK(amount > 0),
 category TEXT NOT NULL, description TEXT NOT NULL, transaction_date TEXT NOT NULL, created_by TEXT NOT NULL REFERENCES users(id),
 proof_key TEXT, project_id TEXT REFERENCES projects(id), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS audit_logs (
 id TEXT PRIMARY KEY, user_id TEXT, action TEXT NOT NULL, entity TEXT NOT NULL, entity_id TEXT,
 details TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS notifications (
 id TEXT PRIMARY KEY, user_id TEXT, title TEXT NOT NULL, body TEXT NOT NULL, read_at TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
INSERT OR IGNORE INTO bank_accounts(id,bank_name,account_name,purpose,opening_balance) VALUES
 ('ktb-main','ธนาคารกรุงไทย','บัญชีเงินกองกลางของสาขา','เงินกองกลาง',0),
 ('kbank-activity','ธนาคารกสิกรไทย','บัญชีเงินกิจกรรม','เงินกิจกรรม',0);
INSERT OR IGNORE INTO settings(key,value) VALUES
 ('contribution_amount','0'),('contribution_due_day','3'),('contribution_due_time','23:59'),('late_fee_per_day','5');

CREATE TABLE IF NOT EXISTS contribution_periods (
 id TEXT PRIMARY KEY, title TEXT NOT NULL, week_start TEXT NOT NULL, due_at TEXT NOT NULL,
 amount INTEGER NOT NULL CHECK(amount>=0), late_fee_per_day INTEGER NOT NULL DEFAULT 500 CHECK(late_fee_per_day>=0),
 created_by TEXT NOT NULL REFERENCES users(id), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS contribution_payments (
 id TEXT PRIMARY KEY, period_id TEXT NOT NULL REFERENCES contribution_periods(id),
 user_id TEXT NOT NULL REFERENCES users(id), amount INTEGER NOT NULL CHECK(amount>0),
 proof_key TEXT, status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
 submitted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, reviewed_by TEXT, reviewed_at TEXT, review_note TEXT, settled_at TEXT
);
CREATE TABLE IF NOT EXISTS reimbursement_requests (
 id TEXT PRIMARY KEY, requester_id TEXT NOT NULL REFERENCES users(id), purpose TEXT NOT NULL,
 amount INTEGER NOT NULL CHECK(amount>0), requested_date TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending_treasurer',
 proof_key TEXT, treasurer_id TEXT, treasurer_at TEXT, vice_president_id TEXT, vice_president_at TEXT,
 president_id TEXT, president_at TEXT, paid_by TEXT, paid_at TEXT, payment_proof_key TEXT, recipient_name TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS reimbursement_approvals (
 id TEXT PRIMARY KEY, request_id TEXT NOT NULL REFERENCES reimbursement_requests(id),
 actor_id TEXT NOT NULL REFERENCES users(id), stage TEXT NOT NULL, decision TEXT NOT NULL,
 note TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS projects (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT, budget_amount INTEGER NOT NULL DEFAULT 0 CHECK(budget_amount>=0),
 owner_id TEXT REFERENCES users(id), start_date TEXT, end_date TEXT, status TEXT NOT NULL DEFAULT 'active',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS documents (
 id TEXT PRIMARY KEY, title TEXT NOT NULL, category TEXT NOT NULL, object_key TEXT NOT NULL UNIQUE,
 content_type TEXT, size INTEGER NOT NULL DEFAULT 0, uploaded_by TEXT NOT NULL REFERENCES users(id),
 related_type TEXT, related_id TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS user_notification_preferences (
 user_id TEXT NOT NULL REFERENCES users(id), notification_type TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1,
 PRIMARY KEY(user_id,notification_type)
);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(transaction_date);
CREATE INDEX IF NOT EXISTS idx_contribution_payments_period ON contribution_payments(period_id,status);
CREATE UNIQUE INDEX IF NOT EXISTS idx_contribution_week_start_unique ON contribution_periods(week_start);
CREATE INDEX IF NOT EXISTS idx_reimbursements_status ON reimbursement_requests(status,created_at);
CREATE INDEX IF NOT EXISTS idx_documents_category ON documents(category,created_at);

-- Annual financial-year archives and controlled publication
CREATE TABLE IF NOT EXISTS financial_years (
 year INTEGER PRIMARY KEY,
 status TEXT NOT NULL DEFAULT 'available' CHECK(status IN ('active','available','archived')),
 created_by TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 published_at TEXT
);
CREATE TABLE IF NOT EXISTS financial_year_archives (
 year INTEGER PRIMARY KEY,
 archive_key TEXT NOT NULL,
 checksum TEXT NOT NULL,
 row_counts TEXT NOT NULL,
 archived_by TEXT,
 archived_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 format_version INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS financial_year_jobs (
 id TEXT PRIMARY KEY,
 source_year INTEGER NOT NULL,
 target_year INTEGER NOT NULL,
 job_type TEXT NOT NULL,
 status TEXT NOT NULL,
 phase TEXT NOT NULL,
 progress INTEGER NOT NULL DEFAULT 0,
 message TEXT NOT NULL,
 actor_id TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 error TEXT
);
CREATE TABLE IF NOT EXISTS user_year_updates (
 user_id TEXT PRIMARY KEY REFERENCES users(id),
 notice_version TEXT NOT NULL,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS system_announcements (
 id TEXT PRIMARY KEY,
 title TEXT NOT NULL,
 body TEXT NOT NULL,
 button_label TEXT,
 button_type TEXT,
 button_target TEXT,
 image_key TEXT,
 image_type TEXT,
 attachment_key TEXT,
 attachment_name TEXT,
 attachment_type TEXT,
 active INTEGER NOT NULL DEFAULT 1,
 created_by TEXT NOT NULL REFERENCES users(id),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 published_at TEXT
);
CREATE TABLE IF NOT EXISTS announcement_reads (
 announcement_id TEXT NOT NULL REFERENCES system_announcements(id),
 user_id TEXT NOT NULL REFERENCES users(id),
 read_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(announcement_id,user_id)
);
CREATE TABLE IF NOT EXISTS financial_year_imports (
 id TEXT PRIMARY KEY,
 source_year INTEGER NOT NULL,
 target_year INTEGER NOT NULL,
 resource TEXT NOT NULL,
 source_record_id TEXT NOT NULL,
 new_record_id TEXT,
 imported_by TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(target_year,resource,source_record_id)
);
INSERT OR IGNORE INTO settings(key,value) VALUES
 ('current_financial_year','2569'),('year_switch_lock',''),('year_notice','');
INSERT OR IGNORE INTO financial_years(year,status,created_at) VALUES (2569,'active',CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_annual_archives_date ON financial_year_archives(archived_at);
CREATE INDEX IF NOT EXISTS idx_announcement_active ON system_announcements(active,published_at);
CREATE INDEX IF NOT EXISTS idx_financial_year_jobs_status ON financial_year_jobs(status,created_at);
CREATE INDEX IF NOT EXISTS idx_financial_year_imports_target ON financial_year_imports(target_year,resource);

-- Multiple file attachments for transactions and reimbursement records
CREATE TABLE IF NOT EXISTS file_attachments (
 id TEXT PRIMARY KEY,
 entity_type TEXT NOT NULL,
 entity_id TEXT NOT NULL,
 field TEXT NOT NULL,
 object_key TEXT NOT NULL,
 file_name TEXT NOT NULL,
 content_type TEXT NOT NULL,
 size INTEGER NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_file_attachments_entity
 ON file_attachments(entity_type,entity_id,field,created_at);
CREATE INDEX IF NOT EXISTS idx_file_attachments_object
 ON file_attachments(object_key);

CREATE TABLE IF NOT EXISTS contribution_reminder_runs (
 run_key TEXT PRIMARY KEY, reminder_date TEXT NOT NULL, slot TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'running', sent_at TEXT, last_error TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS contribution_reminder_log (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL, period_id TEXT NOT NULL,
 reminder_date TEXT NOT NULL, slot TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(user_id,period_id,reminder_date,slot)
);
CREATE INDEX IF NOT EXISTS idx_contribution_reminder_user_date ON contribution_reminder_log(user_id,reminder_date,slot);
CREATE INDEX IF NOT EXISTS idx_contribution_reminder_period ON contribution_reminder_log(period_id,reminder_date,slot);


-- PWA and Web Push subscriptions and announcements
CREATE TABLE IF NOT EXISTS web_push_subscriptions (
 id TEXT PRIMARY KEY,
 user_id TEXT NOT NULL,
 endpoint TEXT NOT NULL UNIQUE,
 p256dh TEXT NOT NULL,
 auth TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 last_seen TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_web_push_subscriptions_user ON web_push_subscriptions(user_id);
CREATE TABLE IF NOT EXISTS web_push_notifications (
 id TEXT PRIMARY KEY,
 title TEXT NOT NULL,
 body TEXT NOT NULL,
 image_url TEXT,
 target_url TEXT NOT NULL DEFAULT '/',
 created_by TEXT,
 sent_count INTEGER NOT NULL DEFAULT 0,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 image_key TEXT
);
CREATE INDEX IF NOT EXISTS idx_web_push_notifications_created ON web_push_notifications(created_at DESC);


-- Maintenance scheduling and notification state
CREATE TABLE IF NOT EXISTS system_maintenance (
 id INTEGER PRIMARY KEY CHECK (id=1),
 enabled INTEGER NOT NULL DEFAULT 0 CHECK (enabled IN (0,1)),
 start_at INTEGER,
 end_at INTEGER,
 no_end INTEGER NOT NULL DEFAULT 0 CHECK (no_end IN (0,1)),
 image_key TEXT,
 image_type TEXT,
 updated_by TEXT,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 end_notified_at INTEGER,
 start_notified_at TEXT,
 CHECK (no_end=1 OR end_at IS NULL OR start_at IS NULL OR end_at>start_at)
);
INSERT OR IGNORE INTO system_maintenance(id,enabled,start_at,end_at,no_end) VALUES(1,0,NULL,NULL,0);


-- Web Push audience and reusable templates
ALTER TABLE web_push_notifications ADD COLUMN audience_roles TEXT NOT NULL DEFAULT '[]';
ALTER TABLE web_push_notifications ADD COLUMN failed_count INTEGER NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS web_push_templates (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL,
 target_type TEXT NOT NULL DEFAULT 'internal', target_value TEXT NOT NULL DEFAULT 'dashboard',
 audience_roles TEXT NOT NULL DEFAULT '[]', created_by TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_web_push_templates_name ON web_push_templates(name);
CREATE TABLE IF NOT EXISTS system_announcement_templates (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL,
 button_label TEXT, button_type TEXT NOT NULL DEFAULT 'none', button_target TEXT,
 audience_type TEXT NOT NULL DEFAULT 'all', audience_roles TEXT NOT NULL DEFAULT '[]', created_by TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_system_announcement_templates_name ON system_announcement_templates(name);

-- Account security, TOTP two-factor authentication, and verified email linking
CREATE TABLE IF NOT EXISTS user_security_settings (
 user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 totp_secret_enc TEXT, totp_pending_secret_enc TEXT, totp_pending_at INTEGER,
 totp_confirmed_at INTEGER, totp_enabled INTEGER NOT NULL DEFAULT 0 CHECK(totp_enabled IN (0,1)),
 email_address TEXT, email_verified_at INTEGER, email_google_sub TEXT,
 email_link_method TEXT CHECK(email_link_method IS NULL OR email_link_method IN ('otp','google')),
 email_notifications_enabled INTEGER NOT NULL DEFAULT 1 CHECK(email_notifications_enabled IN (0,1)),
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_security_email_unique ON user_security_settings(email_address) WHERE email_address IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_security_google_sub_unique ON user_security_settings(email_google_sub) WHERE email_google_sub IS NOT NULL;
CREATE TABLE IF NOT EXISTS email_otp_challenges (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 email_address TEXT NOT NULL, otp_hash TEXT NOT NULL, expires_at INTEGER NOT NULL,
 attempts INTEGER NOT NULL DEFAULT 0, consumed_at TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_email_otp_user_time ON email_otp_challenges(user_id,created_at DESC);
CREATE TABLE IF NOT EXISTS login_2fa_challenges (
 token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 remember INTEGER NOT NULL DEFAULT 0 CHECK(remember IN (0,1)), expires_at INTEGER NOT NULL,
 attempts INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_login_2fa_expiry ON login_2fa_challenges(expires_at);

-- WebAuthn passkeys
CREATE TABLE IF NOT EXISTS passkey_credentials (
 id TEXT PRIMARY KEY,
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 credential_id TEXT NOT NULL UNIQUE,
 public_key TEXT NOT NULL,
 algorithm INTEGER NOT NULL,
 sign_count INTEGER NOT NULL DEFAULT 0,
 transports TEXT NOT NULL DEFAULT '[]',
 device_name TEXT NOT NULL DEFAULT 'Passkey',
 rp_id TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 last_used_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_passkey_credentials_user ON passkey_credentials(user_id, created_at);
CREATE TABLE IF NOT EXISTS passkey_challenges (
 challenge TEXT PRIMARY KEY,
 user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
 purpose TEXT NOT NULL CHECK(purpose IN ('registration','authentication')),
 rp_id TEXT NOT NULL,
 origin TEXT NOT NULL,
 expires_at INTEGER NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_passkey_challenges_expiry ON passkey_challenges(expires_at);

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
