ALTER TABLE shipsite_contact_messages RENAME TO shipsite_contact_messages_legacy_v1;
CREATE TABLE shipsite_contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  path TEXT NOT NULL,
  message TEXT NOT NULL,
  email TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL
);
INSERT INTO shipsite_contact_messages(path,message,email,status,created_at)
SELECT path,json_extract(payload,'$.message'),json_extract(payload,'$.email'),'new',created_at
FROM shipsite_contact_messages_legacy_v1 WHERE json_valid(payload);
ALTER TABLE contact_limits RENAME TO contact_limits_legacy_v1;
CREATE TABLE contact_rate_limits (
  anonymous_key TEXT NOT NULL,
  window_start INTEGER NOT NULL,
  window_seconds INTEGER NOT NULL,
  request_count INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  PRIMARY KEY(anonymous_key,window_start,window_seconds)
);
CREATE INDEX IF NOT EXISTS contact_rate_limits_expiry ON contact_rate_limits(expires_at);
