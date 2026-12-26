-- Store release targeting mode separately so the existing role CHECK constraint stays unchanged.
CREATE TABLE IF NOT EXISTS developer_release_modes (
  version TEXT PRIMARY KEY REFERENCES developer_releases(version) ON DELETE CASCADE,
  all_roles INTEGER NOT NULL DEFAULT 0 CHECK (all_roles IN (0, 1))
);
