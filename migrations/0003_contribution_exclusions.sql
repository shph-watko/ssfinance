-- Suppress contribution charges for a specific member and week after an explicit permanent removal.
-- The exclusion is operational state, not a user-visible history entry.
CREATE TABLE IF NOT EXISTS contribution_period_exclusions (
  period_id TEXT NOT NULL REFERENCES contribution_periods(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (period_id, user_id)
);
