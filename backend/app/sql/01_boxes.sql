CREATE TABLE IF NOT EXISTS boxes (
    code             TEXT PRIMARY KEY,
    capacity         INTEGER NOT NULL DEFAULT 50,
    needles_per_week INTEGER,
    started_on       DATE,
    status           TEXT NOT NULL DEFAULT 'new'
                     CHECK (status IN ('new', 'given', 'returned', 'collected')),
    token_hash       TEXT UNIQUE,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS box_events (
    id       BIGSERIAL PRIMARY KEY,
    box_code TEXT NOT NULL REFERENCES boxes(code) ON DELETE CASCADE,
    event    TEXT NOT NULL,
    shop_id  TEXT,
    at       TIMESTAMPTZ NOT NULL DEFAULT now()
);
