-- One row per address. consent_at records when the visitor ticked the
-- e-mail permission box; a repeat sign-up keeps the first row.
CREATE TABLE IF NOT EXISTS subscribers (
  email TEXT PRIMARY KEY,
  consent_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
