export function renderCustomization(item) {
    const removals = item.options.filter(
        option => option.type === "removal"
    );

    const sauces = item.options.filter(
        option => option.type === "swap"
    );

    function renderOption(option, type, group) {
        const ingredients = Array.isArray(option.ingredients)
            ? option.ingredients.join(", ")
            : "Unknown";

        return `
            <label class="choice ${option.available ? "" : "disabled"}">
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

            ${removals.length > 0 ? `
                <fieldset>
                    <legend>Remove ingredients (Optional)</legend>

                    ${removals.map(option =>
                        renderOption(option, "checkbox", "removals")
                    ).join("")}
                </fieldset>
            ` : ""}

            ${sauces.length > 0 ? `
                <fieldset>
                    <legend>Choose your sauce (Required)</legend>

                    ${sauces.map(option =>
                        renderOption(option, "radio", "sauce")
                    ).join("")}
                </fieldset>
            ` : ""}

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
            form.querySelectorAll("input:checked")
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

        const hasSauces = item.options.some(
            option => option.type === "swap"
        );

        const sauceSelected = selection.selectedOptions.some(
            option => option.type === "swap"
        );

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

                        ${option.type === "swap" &&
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

            ${hasSauces && !sauceSelected ? `
                <p class="unavailable">
                    Please select a sauce.
                </p>
            ` : ""}

            <p>Quantity: ${selection.quantity}</p>

            <strong>
                Total: $${selection.total.toFixed(2)}
            </strong>
        `;

        addButton.disabled = false;

        addButton.textContent = existingItem
            ? `Save changes — $${selection.total.toFixed(2)}`
            : `Add to order — $${selection.total.toFixed(2)}`;
    }

    form.addEventListener("input", updateReview);

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!form.reportValidity()) {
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
            'input[type="checkbox"], input[type="radio"]'
        ).forEach(input => {
            input.checked =
            !input.disabled &&
            selectedIds.includes(input.value);
        });

        quantityInput.value = existingItem.quantity;
    }

    updateReview();
}