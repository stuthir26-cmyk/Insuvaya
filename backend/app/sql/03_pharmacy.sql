CREATE TABLE IF NOT EXISTS discounts (
    code       TEXT PRIMARY KEY,
    box_code   TEXT NOT NULL UNIQUE REFERENCES boxes(code) ON DELETE CASCADE,
    shop_id    TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    used_at    TIMESTAMPTZ
);
