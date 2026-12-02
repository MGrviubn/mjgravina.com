CREATE TABLE IF NOT EXISTS christmas_claims (
    item_id TEXT PRIMARY KEY NOT NULL,
    buyer_name TEXT NOT NULL DEFAULT '',
    owner_hash TEXT NOT NULL,
    claim_id TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;
