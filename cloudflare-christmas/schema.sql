CREATE TABLE IF NOT EXISTS christmas_claims (
    item_id TEXT PRIMARY KEY NOT NULL,
    buyer_name TEXT NOT NULL DEFAULT '',
    owner_hash TEXT NOT NULL,
    claim_id TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;

CREATE TABLE IF NOT EXISTS christmas_quantity_claims (
    item_id TEXT NOT NULL,
    owner_hash TEXT NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity BETWEEN 0 AND 9999),
    PRIMARY KEY (item_id, owner_hash)
) STRICT;
