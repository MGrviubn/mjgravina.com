import { giftGroups } from "../scripts/christmas-catalog.mjs";

const gifts = giftGroups.flatMap((group) => group.items);
const giftIds = new Set(gifts.map((item) => item.id));
const quantityIds = new Set(gifts.filter((item) => item.allowMultiple).map((item) => item.id));
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

function json(data, status = 200) {
    return Response.json(data, {
        status,
        headers: { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" }
    });
}

async function hash(key) {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
    return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function displayClaim(row, ownerHash) {
    return {
        itemId: row.item_id,
        buyerName: row.buyer_name,
        ...(row.owner_hash === ownerHash ? { undoId: row.claim_id } : {})
    };
}

async function quantityStatus(db, itemId, ownerHash) {
    // A pre-upgrade purchase counts as one until that buyer saves a quantity.
    // A saved zero overrides the older purchase without deleting its record.
    const row = await db.prepare(`
        WITH amounts AS (
            SELECT owner_hash, quantity FROM christmas_quantity_claims WHERE item_id = ?
            UNION ALL
            SELECT old.owner_hash, 1 FROM christmas_claims AS old
            WHERE old.item_id = ? AND NOT EXISTS (
                SELECT 1 FROM christmas_quantity_claims AS saved
                WHERE saved.item_id = old.item_id AND saved.owner_hash = old.owner_hash
            )
        )
        SELECT COALESCE(SUM(quantity), 0) AS total,
               COALESCE(SUM(CASE WHEN owner_hash = ? THEN quantity ELSE 0 END), 0) AS own
        FROM amounts
    `).bind(itemId, itemId, ownerHash).first();
    return { itemId, quantity: row.total, ownQuantity: row.own };
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (url.pathname !== "/api/christmas-list") return json({ error: "Not found" }, 404);
        const key = request.headers.get("X-Christmas-Key") || "";

        try {
            if (request.method === "GET") {
                const ownerHash = uuid.test(key) ? await hash(key) : null;
                const { results } = await env.CHRISTMAS_DB.prepare(
                    "SELECT item_id, buyer_name, owner_hash, claim_id FROM christmas_claims"
                ).all();
                const claims = results.filter((row) => giftIds.has(row.item_id) && !quantityIds.has(row.item_id));
                const quantities = await Promise.all([...quantityIds].map(
                    (itemId) => quantityStatus(env.CHRISTMAS_DB, itemId, ownerHash)
                ));
                return json({ claims: claims.map((row) => displayClaim(row, ownerHash)), quantities });
            }

            if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
            if (request.headers.get("Origin") !== url.origin) return json({ error: "Forbidden" }, 403);
            if (!uuid.test(key) || request.headers.get("Content-Type") !== "application/json") {
                return json({ error: "Invalid request" }, 400);
            }

            const body = await request.json().catch(() => null);
            if (!body || !giftIds.has(body.itemId)) return json({ error: "Unknown item" }, 400);
            const { itemId, buyerName = "", undoId } = body;
            const ownerHash = await hash(key);

            if (quantityIds.has(itemId)) {
                if (!Number.isInteger(body.quantity) || body.quantity < 0 || body.quantity > 9999) {
                    return json({ error: "Enter a whole quantity from 0 to 9999" }, 400);
                }
                await env.CHRISTMAS_DB.prepare(`
                    INSERT INTO christmas_quantity_claims (item_id, owner_hash, quantity)
                    VALUES (?, ?, ?)
                    ON CONFLICT(item_id, owner_hash) DO UPDATE SET quantity = excluded.quantity
                `).bind(itemId, ownerHash, body.quantity).run();
                return json({ quantity: await quantityStatus(env.CHRISTMAS_DB, itemId, ownerHash) });
            }

            if (undoId !== undefined) {
                if (typeof undoId !== "string" || !uuid.test(undoId)) {
                    return json({ error: "Invalid purchase reference" }, 400);
                }
                const deleted = await env.CHRISTMAS_DB.prepare(
                    "DELETE FROM christmas_claims WHERE item_id = ? AND owner_hash = ? AND claim_id = ? RETURNING item_id"
                ).bind(itemId, ownerHash, undoId).first();
                return deleted ? json({ claim: null }) : json({ error: "Purchase cannot be undone" }, 409);
            }

            if (typeof buyerName !== "string" || buyerName.length > 40 || /[\u0000-\u001f\u007f]/.test(buyerName)) {
                return json({ error: "Invalid name" }, 400);
            }
            const inserted = await env.CHRISTMAS_DB.prepare(
                "INSERT INTO christmas_claims (item_id, buyer_name, owner_hash, claim_id) VALUES (?, ?, ?, ?) " +
                "ON CONFLICT(item_id) DO NOTHING RETURNING item_id, buyer_name, owner_hash, claim_id"
            ).bind(itemId, buyerName.trim(), ownerHash, crypto.randomUUID()).first();
            return inserted ? json({ claim: displayClaim(inserted, ownerHash) }, 201)
                : json({ error: "Item is already purchased" }, 409);
        } catch {
            return json({ error: "Purchase status unavailable" }, 503);
        }
    }
};
