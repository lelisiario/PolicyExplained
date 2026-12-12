-- schema.sql

CREATE TABLE IF NOT EXISTS legislators (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    state TEXT NOT NULL,
    party TEXT NOT NULL,
    chamber TEXT NOT NULL,
    image_url TEXT,
    district INTEGER,
    is_current INTEGER DEFAULT 0,
    update_date TEXT
);

CREATE TABLE IF NOT EXISTS bills (
    id TEXT PRIMARY KEY,
    bill_number TEXT NOT NULL,
    congress INTEGER NOT NULL,
    title TEXT NOT NULL,
    summary TEXT,
    plain_english_summary TEXT,
    chamber TEXT NOT NULL,
    status TEXT NOT NULL,
    sponsor_id TEXT,
    introduced_date TEXT,
    update_date TEXT,
    bill_type TEXT,
    latest_action TEXT,
    latest_action_date TEXT,
    FOREIGN KEY (sponsor_id) REFERENCES legislators(id)
);

CREATE INDEX IF NOT EXISTS idx_bills_chamber ON bills(chamber);
CREATE INDEX IF NOT EXISTS idx_bills_status ON bills(status);
CREATE TABLE IF NOT EXISTS sync_state (
    key TEXT PRIMARY KEY,
    value TEXT
);

-- Bills and members each signed-in user tracks (user_id is their Firebase user ID)
CREATE TABLE IF NOT EXISTS tracked_items (
    user_id TEXT NOT NULL,
    item_type TEXT NOT NULL,
    item_id TEXT NOT NULL,
    created_at TEXT NOT NULL,
    PRIMARY KEY (user_id, item_type, item_id)
);
