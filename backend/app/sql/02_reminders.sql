ALTER TABLE boxes ADD COLUMN IF NOT EXISTS full_now BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE boxes ADD COLUMN IF NOT EXISTS remind_done BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE boxes ADD COLUMN IF NOT EXISTS remind_on DATE;
ALTER TABLE boxes ADD COLUMN IF NOT EXISTS helper_hash TEXT UNIQUE;

-- One row for each phone that agreed to get notifications.
CREATE TABLE IF NOT EXISTS push_phones (
    endpoint TEXT PRIMARY KEY,
    box_code TEXT NOT NULL REFERENCES boxes(code) ON DELETE CASCADE,
    role     TEXT NOT NULL CHECK (role IN ('owner', 'helper')),
    lang     TEXT NOT NULL,
    p256dh   TEXT NOT NULL,
    auth     TEXT NOT NULL
);
