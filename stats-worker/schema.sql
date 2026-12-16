CREATE TABLE IF NOT EXISTS visits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  path TEXT NOT NULL,
  ip TEXT NOT NULL,         -- 仅保存脱敏 IP（IPv4 /24、IPv6 /48）
  ip_hash TEXT NOT NULL,    -- 每日轮换哈希，用于按天统计独立访客
  country TEXT,
  city TEXT,
  ua TEXT,
  referer TEXT
);

CREATE INDEX IF NOT EXISTS idx_visits_ts ON visits(ts);
CREATE INDEX IF NOT EXISTS idx_visits_ip_hash ON visits(ip_hash);
