CREATE TABLE admin_factors (
  principal_id UUID PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
  ciphertext VARCHAR(256) NOT NULL,
  recovery_hash VARCHAR(64) NOT NULL,
  last_step BIGINT NOT NULL
);
UPDATE login_sessions SET expires_at = CURRENT_TIMESTAMP WHERE account_id IN (SELECT id FROM accounts WHERE user_role = 'ADMIN') AND expires_at > CURRENT_TIMESTAMP;

CREATE TABLE sign_in_history (
  id UUID PRIMARY KEY,
  principal_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  happened_at BIGINT NOT NULL
);
CREATE INDEX sign_in_recent ON sign_in_history(principal_id, happened_at DESC);
