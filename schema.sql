PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (
 id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE, display_name TEXT NOT NULL,
 password_hash TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('super_admin','president','vice_president','treasurer','finance_officer','auditor','member')),
 student_id TEXT, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS sessions (
 token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), expires_at INTEGER NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS bank_accounts (
 id TEXT PRIMARY KEY, bank_name TEXT NOT NULL, account_name TEXT NOT NULL, purpose TEXT NOT NULL,
 opening_balance INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS transactions (
 id TEXT PRIMARY KEY, type TEXT NOT NULL CHECK(type IN ('income','expense','transfer_in','transfer_out','contribution')),
 account_id TEXT NOT NULL REFERENCES bank_accounts(id), amount INTEGER NOT NULL CHECK(amount > 0),
 category TEXT NOT NULL, description TEXT NOT NULL, transaction_date TEXT NOT NULL, created_by TEXT NOT NULL REFERENCES users(id),
 proof_key TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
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
