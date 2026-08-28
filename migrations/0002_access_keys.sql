-- Sustituye la identidad de Google por credenciales aleatorias administradas
-- por el profesor. Las claves legibles nunca se guardan en D1.
ALTER TABLE users ADD COLUMN access_key_hash TEXT;
ALTER TABLE users ADD COLUMN access_key_version INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN access_key_issued_at TEXT;
ALTER TABLE users ADD COLUMN access_key_last_used_at TEXT;
ALTER TABLE users ADD COLUMN failed_login_count INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN locked_until TEXT;

CREATE INDEX IF NOT EXISTS idx_users_access_ready
  ON users(role, status, access_key_version);

-- Ventanas breves para limitar intentos por cuenta y por origen sin guardar
-- la dirección IP en texto legible. bucket_key es una huella SHA-256.
CREATE TABLE IF NOT EXISTS auth_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  window_started_at TEXT NOT NULL,
  attempt_count INTEGER NOT NULL DEFAULT 1,
  blocked_until TEXT
);

CREATE INDEX IF NOT EXISTS idx_auth_rate_expiry
  ON auth_rate_limits(window_started_at, blocked_until);
