/*
Role 5: Checkout, Kitchen Ticket, and Replacement Approval

Implements an itemized demo checkout, kitchen ticket, and customer-approved
replacement flow using the shared order and menu data.
*/
import {
    getMenuItem,
    getReplacementOptions,
    getRestaurantById
} from "./menu-data.js";
import { getProfile, renderIngredientFeedback } from "./profile.js";

const replacementRequests = new Map();

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function getOptionPrice(item) {
    return Number((item.basePrice + item.customizations.reduce(
        (total, option) => total + Number(option.priceChange || 0), 0
    )).toFixed(2));
}

function recalculateOrder(order) {
    order.items.forEach(item => {
        item.unitPrice = getOptionPrice(item);
        item.total = Number((item.unitPrice * item.quantity).toFixed(2));
    });
    order.total = Number(order.items.reduce(
        (total, item) => total + item.total, 0
    ).toFixed(2));
}

function renderReplacementControls(item) {
    const swaps = item.customizations.filter(option => option.type === "swap");
    if (!swaps.length) {
        return `<p class="fine">No replacement choices are selected for this item.</p>`;
    }

    const menuItem = getMenuItem(item.restaurantId, item.menuItemId);
    return swaps.map(current => {
        const group = current.group || "replacement";
        const candidates = getReplacementOptions(item.restaurantId, item.menuItemId)
            .filter(option => (option.group || "replacement") === group && option.id !== current.id);
        if (!candidates.length) return "";

        return `
            <div class="replacement-request" data-item-id="${escapeHTML(item.id)}">
                <label for="replacement-${escapeHTML(item.id)}-${escapeHTML(current.id)}">
                    If “${escapeHTML(current.name)}” is unavailable, replace it with
                </label>
                <select id="replacement-${escapeHTML(item.id)}-${escapeHTML(current.id)}"
                    data-current-option="${escapeHTML(current.id)}">
                    ${candidates.map(option => `
                        <option value="${escapeHTML(option.id)}">
                            ${escapeHTML(option.name)}${option.priceChange > current.priceChange
                                ? ` (+$${(option.priceChange - current.priceChange).toFixed(2)})`
                                : option.priceChange < current.priceChange
                                    ? ` (-$${(current.priceChange - option.priceChange).toFixed(2)})`
                                    : " (same price)"}
                        </option>
                    `).join("")}
                </select>
                <button class="button secondary" type="button" data-action="request-replacement"
                    data-current-option="${escapeHTML(current.id)}">
                    Ask me to approve a replacement
                </button>
            </div>
        `;
    }).join("");
}

function renderRequestStatus(item) {
    const request = replacementRequests.get(item.id);
    if (!request) return "";

    if (request.status === "pending") {
        const proposed = getMenuItem(item.restaurantId, item.menuItemId)
            ?.options.find(option => option.id === request.proposedOptionId);
        return `
            <div class="notice" role="group" aria-label="Replacement approval">
                <p><strong>Staff request:</strong> ${escapeHTML(request.unavailableName)} is unavailable.
                    They propose ${escapeHTML(proposed?.name || "an alternative")}.
                    Review its ingredients and price before deciding.</p>
                ${proposed ? `<p>Ingredients: ${Array.isArray(proposed.ingredients)
                    ? escapeHTML(proposed.ingredients.join(", "))
                    : "Unknown"}</p>
                    ${renderIngredientFeedback(proposed.ingredients, getProfile())}
                    <p>Price change: $${Number(proposed.priceChange || 0).toFixed(2)}</p>` : ""}
                <div class="inline-actions">
                    <button class="button" type="button" data-action="approve-replacement"
                        data-item-id="${escapeHTML(item.id)}">Approve replacement</button>
                    <button class="button secondary" type="button" data-action="decline-replacement"
                        data-item-id="${escapeHTML(item.id)}">Decline; keep my original choice</button>
                </div>
            </div>
        `;
    }

    return `<p class="fine" role="status">${request.status === "approved"
        ? `Replacement approved. The item total is now $${item.total.toFixed(2)}.`
        : "Replacement declined. Your selected choice and total are unchanged."}</p>`;
}

function renderOrderItems(order) {
    return order.items.map(item => {
        const restaurant = getRestaurantById(item.restaurantId);
        const menuItem = getMenuItem(item.restaurantId, item.menuItemId);
        const customizations = item.customizations || [];
        return `
            <article class="card order-card">
                <div class="card-body">
                    <h2>${escapeHTML(item.name)}</h2>
                    <p>${escapeHTML(restaurant?.name || "Restaurant")}
                        · Quantity: ${item.quantity}</p>
                    <p>Base price: $${Number(item.basePrice).toFixed(2)} each</p>
                    <h3>Kitchen ticket</h3>
                    <div class="ticket-top"><span>ITEM ${escapeHTML(item.id.slice(0, 8))}</span>
                        <span>QTY ${item.quantity}</span></div>
                    <p><strong>${escapeHTML(item.name)}</strong></p>
                    ${customizations.length ? `<ul>${customizations.map(option => `
                        <li>${escapeHTML(option.type === "removal" ? "NO " : "")}${escapeHTML(option.name)}
                            ${option.priceChange ? `(${option.priceChange > 0 ? "+" : "−"}$${Math.abs(option.priceChange).toFixed(2)})` : ""}
                            ${Array.isArray(option.ingredients) ? `<small>Ingredients: ${escapeHTML(option.ingredients.join(", "))}</small>` : `<small>Ingredients unknown; confirm with restaurant.</small>`}
                        </li>
                    `).join("")}</ul>` : `<p>No modifications.</p>`}
                    ${menuItem?.notices?.length ? `<div class="fine"><strong>Item notices</strong><ul>${menuItem.notices.map(notice => `<li>${escapeHTML(notice)}</li>`).join("")}</ul></div>` : ""}
                    <div class="info-block">
                        <h3>Dietary information</h3>
                        ${renderIngredientFeedback(menuItem?.ingredients, getProfile(), menuItem?.dietaryTags,
                            restaurant?.preferenceConflicts)}
                        ${customizations.filter(option => option.type !== "removal").map(option => `
                            <p><strong>${escapeHTML(option.name)}:</strong>
                                ${renderIngredientFeedback(option.ingredients, getProfile())}</p>
                        `).join("")}
                        <p class="fine">Menu information can be incomplete; cross-contact is unknown.
                            Profile matches are informational and do not guarantee safety.</p>
                    </div>
                    <p><strong>Item total: $${item.total.toFixed(2)}</strong></p>
                    ${renderRequestStatus(item)}
                    <h3>Replacement requests</h3>
                    ${renderReplacementControls(item)}
                </div>
            </article>
        `;
    }).join("");
}

export function renderCheckout(order) {
    if (!order.items.length) {
        return `
            <section class="page narrow">
                <a class="back" href="#browse">← Continue browsing</a>
                <h1>Your order is empty</h1>
                <p class="lead">Add a meal before checking out.</p>
                <a class="button" href="#browse">Explore restaurants</a>
            </section>
        `;
    }

    if (order.status === "submitted") {
        return `
            <section class="page narrow">
                <p class="eyebrow">ORDER CONFIRMED</p>
                <h1>Your order is ready.</h1>
                <p class="lead">This demo created a kitchen ticket for $${order.total.toFixed(2)}.
                    No payment was collected and no restaurant order was sent.</p>
                ${renderOrderItems(order)}
                <a class="button" href="#browse">Back to Picknic</a>
            </section>
        `;
    }

    return `
        <section class="page">
            <a class="back" href="#cart">← Back to your order</a>
            <h1>Review and send your order</h1>
            <p class="lead">Confirm each item and its kitchen instructions. This is a demo; no payment or restaurant order is sent.</p>
            ${renderOrderItems(order)}
            <div class="panel order-summary">
                <h2>Order summary</h2>
                <p>Total items: ${order.items.reduce((sum, item) => sum + item.quantity, 0)}</p>
                <h3>Total: $${order.total.toFixed(2)}</h3>
                <p class="fine">Review ingredient and cross-contact information directly with the restaurant when needed.</p>
                <button class="button" type="button" data-action="submit-order">Confirm demo order</button>
            </div>
        </section>
    `;
}

export function setupCheckout(order, main) {
    if (main.dataset.checkoutBound) return;
    main.dataset.checkoutBound = "true";
    main.addEventListener("click", event => {
        const button = event.target.closest("[data-action]");
        if (!button) return;

        const action = button.dataset.action;
        if (action === "request-replacement") {
            const container = button.closest("[data-item-id]");
            const item = order.items.find(entry => entry.id === container?.dataset.itemId);
            const currentOptionId = button.dataset.currentOption;
            const select = container?.querySelector(`[data-current-option="${CSS.escape(currentOptionId)}"]`);
            const current = item?.customizations.find(option => option.id === currentOptionId);
            const proposed = getMenuItem(item?.restaurantId, item?.menuItemId)
                ?.options.find(option => option.id === select?.value && option.available);
            if (!item || !current || !proposed || proposed.group !== current.group) return;
            replacementRequests.set(item.id, {
                status: "pending",
                unavailableOptionId: current.id,
                unavailableName: current.name,
                proposedOptionId: proposed.id
            });
            main.innerHTML = renderCheckout(order);
            return;
        }

        if (action === "approve-replacement" || action === "decline-replacement") {
            const item = order.items.find(entry => entry.id === button.dataset.itemId);
            const request = item && replacementRequests.get(item.id);
            if (!item || !request || request.status !== "pending") return;

            if (action === "approve-replacement") {
                const menuItem = getMenuItem(item.restaurantId, item.menuItemId);
                const proposed = menuItem?.options.find(option =>
                    option.id === request.proposedOptionId && option.available
                );
                const index = item.customizations.findIndex(option =>
                    option.id === request.unavailableOptionId
                );
                if (!proposed || index === -1) return;
                item.customizations[index] = { ...proposed };
                recalculateOrder(order);
                request.status = "approved";
            } else {
                request.status = "declined";
            }
            main.innerHTML = renderCheckout(order);
            return;
        }

        if (action === "submit-order") {
            if (Array.from(replacementRequests.values()).some(request => request.status === "pending")) {
                main.querySelector(".order-summary")?.insertAdjacentHTML("afterbegin",
                    `<p class="notice" role="alert">Approve or decline every replacement request before confirming.</p>`);
                return;
            }
            order.status = "submitted";
            main.innerHTML = renderCheckout(order);
            window.scrollTo(0, 0);
        }
    });
}

export function resetCheckoutRequests() {
    replacementRequests.clear();
}
