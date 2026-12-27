-- Developer identity is separate from users.role so existing role checks and privileges remain unchanged.
CREATE TABLE IF NOT EXISTS developer_accounts (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE RESTRICT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS developer_releases (
  version TEXT PRIMARY KEY,
  description TEXT NOT NULL,
  snapshot_key TEXT NOT NULL,
  created_by TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 0 CHECK (active IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_developer_releases_single_active
  ON developer_releases(active) WHERE active = 1;

CREATE TABLE IF NOT EXISTS developer_release_targets (
  version TEXT NOT NULL REFERENCES developer_releases(version) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('super_admin','president','vice_president','treasurer','finance_officer','auditor','member')),
  priority_order INTEGER NOT NULL CHECK (priority_order > 0),
  PRIMARY KEY (version, role),
  UNIQUE (version, priority_order)
);

CREATE TABLE IF NOT EXISTS developer_user_versions (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  version TEXT NOT NULL REFERENCES developer_releases(version),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS system_maintenance (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  enabled INTEGER NOT NULL DEFAULT 0 CHECK (enabled IN (0, 1)),
  start_at INTEGER,
  end_at INTEGER,
  no_end INTEGER NOT NULL DEFAULT 0 CHECK (no_end IN (0, 1)),
  image_key TEXT,
  image_type TEXT,
  updated_by TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  end_notified_at INTEGER,
  start_notified_at TEXT,
  CHECK (no_end = 1 OR end_at IS NULL OR start_at IS NULL OR end_at > start_at)
);

INSERT OR IGNORE INTO system_maintenance (id, enabled, start_at, end_at, no_end)
VALUES (1, 0, NULL, NULL, 0);
