-- Discord contribution reminders, one-time checkout intents, and payment handoff.
-- Additive only: preserves existing users, contribution periods, payments, and Discord links.

ALTER TABLE discord_oauth_states
  ADD COLUMN replace_existing INTEGER NOT NULL DEFAULT 0 CHECK(replace_existing IN (0,1));

ALTER TABLE discord_oauth_states
  ADD COLUMN payment_intent_hash TEXT;

ALTER TABLE contribution_payments
  ADD COLUMN discord_intent_hash TEXT;

CREATE UNIQUE INDEX idx_contribution_payments_discord_intent
  ON contribution_payments(discord_intent_hash)
  WHERE discord_intent_hash IS NOT NULL;

ALTER TABLE contribution_reminder_runs
  ADD COLUMN discord_sent_at TEXT;

CREATE TABLE discord_payment_intents (
  token_hash TEXT PRIMARY KEY,
  discord_user_id TEXT NOT NULL,
  interaction_token_enc TEXT,
  interaction_application_id TEXT,
  interaction_expires_at INTEGER,
  expires_at INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'open'
    CHECK(status IN ('open','submitted','cancelled','expired')),
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  period_id TEXT REFERENCES contribution_periods(id) ON DELETE SET NULL,
  payment_id TEXT REFERENCES contribution_payments(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  submitted_at TEXT
);

CREATE INDEX idx_discord_payment_intents_expiry
  ON discord_payment_intents(expires_at,status);

CREATE INDEX idx_discord_payment_intents_discord_user
  ON discord_payment_intents(discord_user_id,created_at DESC);

CREATE TABLE discord_reminder_deliveries (
  run_key TEXT NOT NULL,
  delivery_type TEXT NOT NULL CHECK(delivery_type IN ('channel','dm')),
  recipient_key TEXT NOT NULL,
  discord_user_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','sent','failed')),
  sent_at TEXT,
  last_error TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(run_key,delivery_type,recipient_key)
);

CREATE INDEX idx_discord_reminder_deliveries_status
  ON discord_reminder_deliveries(run_key,status);
