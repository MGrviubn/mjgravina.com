import { giftGroups } from "./christmas-catalog.mjs?v=resin-quantity-1";

const preview = document.body.hasAttribute("data-christmas-preview");
const status = document.querySelector("#gift-status");
const refresh = document.querySelector("#gift-refresh");
const dialog = document.querySelector("#gift-confirm");
const nameField = document.querySelector("#gift-name-field");
const buyerName = document.querySelector("#gift-name");
const quantityField = document.querySelector("#gift-quantity-field");
const quantityInput = document.querySelector("#gift-quantity");
const browserKeyName = "christmas-claim-key-2026";
const api = "/api/christmas-list";
const priceFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const cards = new Map();
let claims = new Map();
let quantities = new Map();
let ready = preview;
let busy = false;
let selection;
let browserKey;

function element(tag, className = "", text = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
}

function renderCatalog() {
    const nav = document.querySelector("#gift-nav");
    const groups = document.querySelector("#gift-groups");

    for (const group of giftGroups) {
        const jump = element("a", "", group.title);
        jump.href = `#${group.id}`;
        nav.append(jump);

        const section = element("section", "gift-section");
        section.id = group.id;
        section.setAttribute("aria-labelledby", `${group.id}-heading`);
        const heading = element("h2", "", group.title);
        heading.id = `${group.id}-heading`;
        const grid = element("div", "gift-grid");
        section.append(heading);

        if (group.purchaseNote) {
            section.append(element("p", "gift-order", group.purchaseNote));
        }

        for (const [index, item] of group.items.entries()) {
            const card = element("article", "gift-card");
            card.dataset.gift = item.id;
            const photo = element("div", "gift-photo");
            photo.setAttribute("aria-hidden", "true");
            if (item.image) {
                const picture = element("img");
                picture.src = `images/christmas/${item.image}`;
                picture.alt = "";
                picture.loading = "lazy";
                photo.append(picture);
            } else {
                photo.classList.add("gift-photo--title");
                photo.textContent = item.title;
            }

            const body = element("div", "gift-card-body");
            const copy = element("div", "gift-copy");
            const title = group.id === "horus-heresy" ? `${index + 1}. ${item.title}` : item.title;
            const titleRow = element("div", "gift-title");
            const price = priceFormat.format(item.priceCents / 100);
            titleRow.append(
                element("h3", "", title),
                element("span", "gift-price", price)
            );
            copy.append(titleRow, element("p", "", item.note));
            const store = element("a", "gift-store", item.linkLabel || "Find on Amazon");
            store.href = item.url || `https://www.amazon.com/s?k=${encodeURIComponent(item.query)}`;
            store.target = "_blank";
            store.rel = "noopener noreferrer";
            store.setAttribute("aria-label", `${store.textContent}: ${item.title} (opens in a new tab)`);
            const controls = element("div", "gift-card-controls");
            const label = element("p", "gift-purchase-label");
            const button = element("button", "button");
            button.type = "button";
            button.addEventListener("click", () => confirmChange(item, button));
            controls.append(label, button);
            body.append(copy, store, controls);
            card.append(photo, body);
            grid.append(card);
            cards.set(item.id, { card, label, button, item });
            if (preview && item.allowMultiple) {
                quantities.set(item.id, { quantity: 0, ownQuantity: 0 });
            }
        }
        section.append(grid);
        groups.append(section);
    }
}

function renderStatus() {
    for (const [id, { card, label, button, item }] of cards) {
        if (item.allowMultiple) {
            const amount = quantities.get(id);
            const action = amount?.ownQuantity ? "Change my amount" : "Record amount purchased";
            label.textContent = amount
                ? `Amount purchased: ${amount.quantity} ${amount.quantity === 1 ? "unit" : "units"}`
                : "Amount purchased: unavailable";
            button.textContent = action;
            button.setAttribute("aria-label", `${action}: ${item.title}`);
            button.disabled = !ready || !amount || busy;
            continue;
        }
        const claim = claims.get(id);
        const action = claim ? "Undo purchase" : "Mark as purchased";
        card.toggleAttribute("data-purchased", Boolean(claim));
        label.hidden = !claim;
        label.textContent = claim?.buyerName ? `Purchased by ${claim.buyerName}` : "Purchased";
        button.hidden = Boolean(claim && !claim.undoId);
        button.textContent = action;
        button.setAttribute("aria-label", `${action}: ${item.title}`);
        button.disabled = !ready || busy;
    }
    refresh.disabled = busy;
}

function confirmChange(item, opener) {
    const claim = claims.get(item.id);
    const multiple = Boolean(item.allowMultiple);
    selection = { item, opener, undoId: claim?.undoId };
    dialog.returnValue = "";
    document.querySelector("#gift-confirm-title").textContent = item.title;
    const question = document.querySelector("#gift-confirm-question");
    const confirmButton = document.querySelector("#gift-confirm-action");
    quantityField.hidden = !multiple;
    quantityInput.disabled = !multiple;
    nameField.hidden = multiple || Boolean(claim);
    buyerName.value = "";
    if (multiple) {
        quantityInput.value = quantities.get(item.id).ownQuantity || 1;
        question.textContent = "Enter the total number you’ve bought or set aside money for.";
        confirmButton.textContent = "Save amount";
    } else {
        question.textContent = claim
            ? "Are you sure? Unmarking this item lets someone else choose it."
            : "Are you sure you want to mark this item as purchased? Confirm once you’ve set aside the money for it or already bought it.";
        confirmButton.textContent = claim ? "Make available again" : "Yes, mark as purchased";
    }
    dialog.showModal();
}

async function getClaims() {
    const response = await fetch(api, {
        cache: "no-store",
        headers: browserKey ? { "X-Christmas-Key": browserKey } : {},
        signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error("Status unavailable");
    const data = await response.json();
    claims = new Map(data.claims.map((claim) => [claim.itemId, claim]));
    quantities = new Map((data.quantities || []).map((amount) => [amount.itemId, amount]));
    ready = true;
}

async function loadStatus(message = "Purchase status is up to date.") {
    if (busy) return;
    busy = true;
    renderStatus();
    status.textContent = "Checking purchase status…";
    try {
        await getClaims();
        status.textContent = message;
    } catch {
        ready = false;
        status.textContent = "Purchase status is unavailable. Use Refresh purchase status to try again.";
    } finally {
        busy = false;
        renderStatus();
    }
}

async function submitChange({ item, opener, undoId }) {
    busy = true;
    renderStatus();
    try {
        const quantity = quantityInput.valueAsNumber;
        const enteredName = buyerName.value.trim();
        if (preview) {
            if (item.allowMultiple) {
                quantities.set(item.id, { quantity, ownQuantity: quantity });
            } else if (undoId) {
                claims.delete(item.id);
            } else {
                claims.set(item.id, { buyerName: enteredName, undoId: "preview" });
            }
        } else {
            if (!browserKey) {
                try {
                    browserKey = localStorage.getItem(browserKeyName) || crypto.randomUUID();
                    localStorage.setItem(browserKeyName, browserKey);
                } catch {
                    // The current tab can still undo a claim until it reloads.
                    browserKey ||= crypto.randomUUID();
                }
            }
            const response = await fetch(api, {
                method: "POST",
                headers: { "Content-Type": "application/json", "X-Christmas-Key": browserKey },
                body: JSON.stringify(item.allowMultiple
                    ? { itemId: item.id, quantity }
                    : { itemId: item.id, buyerName: enteredName, undoId }),
                signal: AbortSignal.timeout(10000)
            });
            if (response.status === 409) {
                await getClaims();
                status.textContent = "This item changed while you were viewing it. The list has been refreshed.";
                return;
            }
            if (!response.ok) throw new Error("Unable to confirm change");
            const saved = await response.json();
            if (item.allowMultiple) {
                quantities.set(item.id, saved.quantity);
            } else if (saved.claim) {
                claims.set(item.id, saved.claim);
            } else {
                claims.delete(item.id);
            }
        }
        if (item.allowMultiple) {
            status.textContent = `Your amount for ${item.title} was saved.`;
        } else {
            status.textContent = undoId ? `${item.title} is available again.` : `${item.title} is marked as purchased.`;
        }
    } catch {
        ready = false;
        status.textContent = "Couldn’t confirm the change. Refresh purchase status before trying again.";
    } finally {
        busy = false;
        renderStatus();
        if (!opener.hidden && !opener.disabled) opener.focus();
        else refresh.focus();
    }
}

dialog.addEventListener("close", () => {
    if (dialog.returnValue === "confirm" && selection) void submitChange(selection);
    selection = undefined;
});

renderCatalog();
if (preview) {
    status.textContent = "Try marking or unmarking any item to see how it looks.";
    renderStatus();
} else {
    try {
        browserKey = localStorage.getItem(browserKeyName);
    } catch {
        // Visitors can still read status without browser storage.
    }
    refresh.hidden = false;
    refresh.addEventListener("click", () => { void loadStatus(); });
    window.addEventListener("pageshow", (event) => {
        if (event.persisted) void loadStatus();
    });
    void loadStatus();
}
