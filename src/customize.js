import { getProfile, getIngredientMatches, renderIngredientFeedback } from "./profile.js";

export function renderCustomization(item) {
    const removals = item.options.filter(
        option => option.type === "removal"
    );

    const sauces = item.options.filter(
        option => option.type === "swap"
    );

    const profile = getProfile();
    const hasProfile = Object.values(profile).some(entries => entries.length);
    const additions = item.options.filter(option => option.type === "addition");
    const groups = [...new Set(sauces.map(option => option.group || "replacement"))];
    const groupLabels = {sauce: "Sauce", bread: "Bread", beverage: "Milk", patty: "Patty", cheese: "Cheese", syrup: "Syrup"};

    function renderOption(option, type, group) {
        const conflict = option.type !== "removal" && getIngredientMatches(option.ingredients, profile).length > 0;
        const ingredients = Array.isArray(option.ingredients)
            ? option.ingredients.join(", ")
            : "Unknown";

        return `
            <label class="choice ${option.available ? "" : "disabled"}" data-profile-conflict="${conflict}">
                <input
                    type="${type}"
                    name="${group}"
                    value="${option.id}"
                    ${option.available ? "" : "disabled"}
                    ${type === "radio" && option.available ? "required" : ""}
                >

                <span>
                    ${option.name}

                    <small>Ingredients: ${ingredients}</small>
                    ${option.type !== "removal" ? renderIngredientFeedback(option.ingredients, profile) : ""}

                    <small class="${option.available ? "available" : "unavailable"}">
                        ${option.available ? "Available" : "Unavailable"}
                    </small>
                </span>

                <strong>
                    +$${option.priceChange.toFixed(2)}
                </strong>
            </label>
        `;
    }

    return `
        <form id="customization-form" class="panel">
            ${hasProfile && (sauces.length || additions.length) ? `
                <div class="info-block">
                    <label><input type="checkbox" id="profile-filter" checked> Hide options with known dietary profile conflicts</label>
                    <p id="profile-filter-status" aria-live="polite"></p>
                    <p class="fine">Unknown ingredients remain visible. No detected conflict does not guarantee suitability or safety.</p>
                </div>` : ""}

            ${removals.length > 0 ? `
                <fieldset>
                    <legend>Remove ingredients (Optional)</legend>

                    ${removals.map(option =>
                        renderOption(option, "checkbox", "removals")
                    ).join("")}
                </fieldset>
            ` : ""}

            ${additions.length ? `<fieldset><legend>Add extra ingredients (Optional)</legend>${additions.map(option => renderOption(option, "checkbox", "additions")).join("")}</fieldset>` : ""}
            ${groups.length ? `<h3>Replace ingredients</h3>` : ""}
            ${groups.map(group => `<fieldset><legend>${groupLabels[group] || group} (Required)</legend>${sauces.filter(option => (option.group || "replacement") === group).map(option => renderOption(option, "radio", `swap-${group}`)).join("")}</fieldset>`).join("")}

            <div class="quantity">
                <label for="item-quantity">Quantity</label>

                <input
                    type="number"
                    id="item-quantity"
                    min="1"
                    max="10"
                    step="1"
                    value="1"
                    required
                >
            </div>

            <div class="item-total">
                <span>Item total</span>

                <strong id="item-total" aria-live="polite">
                    $${item.basePrice.toFixed(2)}
                </strong>
            </div>

            <div class="panel">
                <h2>Review your meal</h2>

                <div id="item-review" aria-live="polite"></div>
            </div>
            
            <div class="inline-actions">
                <button
                    type="submit"
                    class="button"
                    id="add-to-order"
                >
                    Add to order
                </button>
                
                <a
                    href="#cart"
                    class="text-button"
                    id="cancel-edit"
                    hidden
                >
                    Cancel editing
                </a>
            </div>
        </form>
    `;
}

export function setupCustomization(
    item,
    order,
    existingItem = null
) {
    const form = document.getElementById("customization-form");

    const quantityInput =
        document.getElementById("item-quantity");

    const totalDisplay =
        document.getElementById("item-total");

    const review =
        document.getElementById("item-review");

    const addButton =
        document.getElementById("add-to-order");

    const cancelButton =
        document.getElementById("cancel-edit");
        cancelButton.hidden = !existingItem;

    function getSelection() {
        const selectedIds = Array.from(
            form.querySelectorAll(".choice input:checked:not(:disabled)")
        ).map(input => input.value);

        const selectedOptions = item.options.filter(
            option =>
                option.available &&
                selectedIds.includes(option.id)
        );

        const quantity = Number(quantityInput.value);

        const additionalCost = selectedOptions.reduce(
            (total, option) => total + option.priceChange,
            0
        );

        const unitPrice = Number(
            (item.basePrice + additionalCost).toFixed(2)
        );

        const total = Number(
            (unitPrice * quantity).toFixed(2)
        );

        return {
            selectedOptions,
            quantity,
            unitPrice,
            total
        };
    }

    function updateReview() {
        if (!quantityInput.checkValidity()) {
            totalDisplay.textContent = "Enter a valid quantity";
            review.textContent = "Please enter a valid quantity.";
            addButton.disabled = true;
            return;
        }

        const selection = getSelection();

        totalDisplay.textContent =
            `$${selection.total.toFixed(2)}`;

        const requiredGroups = [...new Set(item.options.filter(option => option.type === "swap").map(option => option.group || "replacement"))];
        const missingGroups = requiredGroups.filter(group => !selection.selectedOptions.some(option => option.type === "swap" && (option.group || "replacement") === group));
        review.innerHTML = `
            <h3>${item.name}</h3>

            <p>Base price: $${item.basePrice.toFixed(2)}</p>

            <ul>
                ${selection.selectedOptions.map(option => `
                    <li>
                        ${option.name}
                        (+$${option.priceChange.toFixed(2)})

                        ${option.ingredients === "unknown" ? `
                            <p>Warning: Ingredients unknown.</p>
                        ` : ""}

                        ${option.type !== "removal" &&
                            Array.isArray(option.ingredients) ? `
                            <p>
                                Ingredients:
                                ${option.ingredients.join(", ")}
                            </p>
                        ` : ""}
                    </li>
                `).join("")}
            </ul>

            ${selection.selectedOptions.length === 0 ? `
                <p>No customizations selected.</p>
            ` : ""}

            ${missingGroups.length > 0 ? `
                <p class="unavailable">
                    Please select an available option in every replacement group. If none are visible, show all options or choose another meal.
                </p>
            ` : ""}

            <p>Quantity: ${selection.quantity}</p>

            <strong>
                Total: $${selection.total.toFixed(2)}
            </strong>
        `;

        addButton.disabled = missingGroups.length > 0;

        addButton.textContent = existingItem
            ? `Save changes — $${selection.total.toFixed(2)}`
            : `Add to order — $${selection.total.toFixed(2)}`;
    }

    const profileFilter = form.querySelector("#profile-filter");
    function applyProfileFilter() {
        let hiddenCount = 0;
        form.querySelectorAll('.choice[data-profile-conflict="true"]').forEach(label => {
            const input = label.querySelector("input");
            const hide = Boolean(profileFilter?.checked);
            label.hidden = hide;
            const option = item.options.find(entry => entry.id === input.value);
            input.disabled = hide || !option.available;
            input.required = !input.disabled && input.type === "radio";
            if (hide) { input.checked = false; hiddenCount++; }
        });
        const status = form.querySelector("#profile-filter-status");
        if (status) status.textContent = hiddenCount
            ? `${hiddenCount} option(s) hidden. Uncheck to show all options.`
            : "No options hidden.";
        updateReview();
    }
    form.addEventListener("input", event => {
        if (event.target === profileFilter) applyProfileFilter();
        else updateReview();
    });

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (addButton.disabled || !form.reportValidity()) {
            return;
        }

        const selection = getSelection();

        const orderItem = {
            id: existingItem ? existingItem.id : crypto.randomUUID(),
            restaurantId: item.restaurantId,
            menuItemId: item.id,
            name: item.name,
            quantity: selection.quantity,
            basePrice: item.basePrice,
            unitPrice: selection.unitPrice,
            customizations: selection.selectedOptions.map(
                option => ({
                    ...option,
                    ingredients: Array.isArray(option.ingredients)
                        ? [...option.ingredients]
                        : option.ingredients
                })
            ),
            total: selection.total
        };

        if (existingItem) {
            const index = order.items.findIndex(
                entry => entry.id === existingItem.id
            );

            if (index === -1) {
                return;
            }

            order.items[index] = orderItem;
        } else {
            order.items.push(orderItem);
        }

        order.total = Number(
            order.items.reduce(
                (total, entry) => total + entry.total,
                0
            ).toFixed(2)
        );

        location.hash = "cart";
    });

    if (existingItem) {
        const selectedIds = existingItem.customizations.map(
            option => option.id
        );

        form.querySelectorAll(
            '.choice input'
        ).forEach(input => {
            input.checked =
            !input.disabled &&
            selectedIds.includes(input.value);
        });

        quantityInput.value = existingItem.quantity;
        if (profileFilter && form.querySelector('.choice[data-profile-conflict="true"] input:checked')) {
            profileFilter.checked = false;
        }
    }

    applyProfileFilter();
}