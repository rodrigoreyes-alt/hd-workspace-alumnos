PRAGMA foreign_keys = ON;

-- Grupos escolares. El modelo permite añadir más grupos o ciclos después.
CREATE TABLE IF NOT EXISTS cohorts (
  code TEXT PRIMARY KEY CHECK (code IN ('HD1', 'HD2', 'HD3')),
  grade_number INTEGER NOT NULL CHECK (grade_number BETWEEN 1 AND 3),
  display_name TEXT NOT NULL,
  school_year TEXT NOT NULL DEFAULT '2026-2027',
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1))
);

INSERT OR IGNORE INTO cohorts (code, grade_number, display_name) VALUES
  ('HD1', 1, 'Habilidades Digitales 1'),
  ('HD2', 2, 'Habilidades Digitales 2'),
  ('HD3', 3, 'Habilidades Digitales 3');

-- El correo relaciona al alumno con el padrón. google_sub se conserva sólo por
-- compatibilidad histórica; la migración 0002 añade las claves del piloto.
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  google_sub TEXT UNIQUE,
  email TEXT NOT NULL COLLATE NOCASE UNIQUE,
  display_name TEXT NOT NULL,
  google_name TEXT,
  role TEXT NOT NULL CHECK (role IN ('student', 'teacher', 'admin')),
  cohort_code TEXT REFERENCES cohorts(code),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'pending', 'disabled')),
  drive_folder_confirmed_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  last_login_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_users_cohort ON users(cohort_code, status);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role, status);

-- La cookie guarda el token aleatorio; D1 conserva únicamente su hash.
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS activity_progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  activity_id TEXT NOT NULL,
  grade_code TEXT NOT NULL,
  started_at TEXT NOT NULL,
  completed_at TEXT,
  content_version TEXT NOT NULL,
  PRIMARY KEY (user_id, activity_id)
);

CREATE INDEX IF NOT EXISTS idx_activity_progress_grade
  ON activity_progress(grade_code, completed_at);

-- first_* nunca se reemplaza. Esto permite medir la eficacia inicial aunque
-- después el estudiante aprenda, reciba pistas y llegue a la solución.
CREATE TABLE IF NOT EXISTS step_results (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  activity_id TEXT NOT NULL,
  step_id TEXT NOT NULL,
  competency_id TEXT NOT NULL,
  first_answer_json TEXT,
  last_answer_json TEXT,
  first_correct INTEGER CHECK (first_correct IN (0, 1)),
  solved INTEGER NOT NULL DEFAULT 0 CHECK (solved IN (0, 1)),
  attempt_count INTEGER NOT NULL DEFAULT 0,
  first_answered_at TEXT,
  solved_at TEXT,
  updated_at TEXT NOT NULL,
  content_version TEXT NOT NULL,
  PRIMARY KEY (user_id, activity_id, step_id)
);

CREATE INDEX IF NOT EXISTS idx_step_results_user ON step_results(user_id, solved);
CREATE INDEX IF NOT EXISTS idx_step_results_competency ON step_results(competency_id, first_correct);

CREATE TABLE IF NOT EXISTS hint_usage (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  activity_id TEXT NOT NULL,
  step_id TEXT NOT NULL,
  hints_used INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, activity_id, step_id)
);

CREATE TABLE IF NOT EXISTS route_completions (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  grade_code TEXT NOT NULL,
  completed_at TEXT NOT NULL,
  verification_code TEXT NOT NULL UNIQUE,
  content_version TEXT NOT NULL,
  PRIMARY KEY (user_id, grade_code)
);

CREATE TABLE IF NOT EXISTS roster_imports (
  id TEXT PRIMARY KEY,
  imported_by TEXT NOT NULL REFERENCES users(id),
  imported_at TEXT NOT NULL,
  filename TEXT,
  accepted_rows INTEGER NOT NULL,
  rejected_rows INTEGER NOT NULL
);

-- Solo se registran acciones relevantes. No se almacenan tokens, contraseñas
-- ni respuestas completas dentro del registro de auditoría.
CREATE TABLE IF NOT EXISTS audit_events (
  id TEXT PRIMARY KEY,
  actor_user_id TEXT REFERENCES users(id),
  action TEXT NOT NULL,
  target_type TEXT,
  target_id TEXT,
  details_json TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_events(created_at);
CREATE INDEX IF NOT EXISTS idx_audit_actor ON audit_events(actor_user_id, created_at);
