import {
    getRestaurants,
    getRestaurantById,
    getMenuItem
} from "./menu-data.js";

import {
    renderCustomization,
    setupCustomization
} from "./customize.js";

import {
    renderIngredientFeedback,
    getProfile,
    renderProfileEditor,
    setupProfileEditor
} from "./profile.js";

import { renderCheckout, setupCheckout } from "./checkout.js";

const main = document.getElementById("main");

document.querySelector(".skip")?.addEventListener("click", event => {
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
});

const searchState = {
    text: "",
    removals: false,
    swaps: false
};

export const order = {
    items: [],
    total: 0,
    status: "draft"
};

function getFoodIcon(item) {
    const name = item.name.toLowerCase();
    if (/latte|mocha|coffee/.test(name)) return "☕";
    if (name.includes("salad")) return "🥗";
    if (name.includes("sandwich")) return "🥪";
    if (name.includes("burger")) return "🍔";
    return "🍽️";
}

function renderBrowse() {
    main.innerHTML = `
        <section class="hero">
            <div class="hero-copy">
                <p class="eyebrow">FOOD YOUR WAY</p>
                <h1>Good food.<br><em>Your way.</em></h1>
                <p>
                    Discover restaurants that support
                    your customization needs.
                </p>
                <button class="button light" id="browse-button">
                    Explore restaurants ↓
                </button>
            </div>

            <div class="hero-visual" aria-hidden="true">
                <div class="orbit"></div>
                <div class="orbit orbit-two"></div>
                <div class="plate">
                    <span>🥬</span>
                    <span>🍔</span>
                    <span>🍅</span>
                </div>
            </div>
        </section>

        <section class="page" id="restaurants">
            <div class="browse-heading">
                <div>
                    <p class="eyebrow">EXPLORE</p>
                    <h2>Find your next meal</h2>
                    <p>Search and filter by customization options.</p>
                </div>

                <a class="profile-prompt" href="#profile">
                    <div>
                        <strong>Your dietary profile</strong>
                        <small>Manage your dietary needs</small>
                    </div>
                    <b>→</b>
                </a>
            </div>

            <div class="discovery">
                <aside class="filters">
                    <div class="filter-title">
                        <h3>Filters</h3>
                        <button class="text-button" id="clear-filters">
                            Clear all
                        </button>
                    </div>

                    <label for="restaurant-search">Search</label>
                    <input
                        type="search"
                        id="restaurant-search"
                        placeholder="Search restaurants or menu items..."
                    >

                    <fieldset>
                        <legend>Customization options</legend>

                        <label class="check">
                            <input type="checkbox" id="filter-removals">
                            Ingredient removals
                        </label>

                        <label class="check">
                            <input type="checkbox" id="filter-swaps">
                            Ingredient substitutions
                        </label>
                    </fieldset>

                    <p class="fine">
                        Customization availability varies by restaurant.
                    </p>
                </aside>

                <div>
                    <div class="results-heading">
                        <h3>Restaurants</h3>
                        <span id="result-count" aria-live="polite"></span>
                    </div>

                    <div class="cards" id="restaurant-results"></div>
                </div>
            </div>
        </section>
    `;

    const search = document.getElementById("restaurant-search");
    const removals = document.getElementById("filter-removals");
    const swaps = document.getElementById("filter-swaps");

    search.value = searchState.text;
    removals.checked = searchState.removals;
    swaps.checked = searchState.swaps;

    search.addEventListener("input", () => {
        searchState.text = search.value;
        renderResults();
    });

    removals.addEventListener("change", () => {
        searchState.removals = removals.checked;
        renderResults();
    });

    swaps.addEventListener("change", () => {
        searchState.swaps = swaps.checked;
        renderResults();
    });

    document.getElementById("clear-filters")
        .addEventListener("click", () => {
            searchState.text = "";
            searchState.removals = false;
            searchState.swaps = false;

            search.value = "";
            removals.checked = false;
            swaps.checked = false;

            renderResults();
        });

    document.getElementById("browse-button")
        .addEventListener("click", () => {
            document.getElementById("restaurants")
                .scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                        ? "instant" : "smooth"
                });
        });

    renderResults();
}

function renderResults() {
    const query = searchState.text.trim().toLowerCase();

    const results = getRestaurants().filter(restaurant => {
        const matchesSearch =
            restaurant.name.toLowerCase().includes(query) ||
            restaurant.menuItems.some(item =>
                item.name.toLowerCase().includes(query)
            );

        const matchesRemovals =
            !searchState.removals ||
            restaurant.capabilities.includes("removals");

        const matchesSwaps =
            !searchState.swaps ||
            restaurant.capabilities.includes("swaps");

        return matchesSearch &&
            matchesRemovals &&
            matchesSwaps;
    });

    document.getElementById("result-count").textContent =
        `${results.length} restaurant(s) found`;

    const container = document.getElementById("restaurant-results");

    if (results.length === 0) {
        container.innerHTML = `
            <div class="empty">
                <h3>No matching restaurants</h3>
                <p>Try changing your search or clearing your filters.</p>
                <button class="button secondary" id="empty-clear">
                    Clear filters
                </button>
            </div>
        `;

        document.getElementById("empty-clear")
            .addEventListener("click", () => {
                document.getElementById("clear-filters").click();
            });

        return;
    }

    container.innerHTML = results.map(restaurant => `
        <article class="card">
            <a href="#restaurant/${restaurant.id}">
                <div class="card-art">
                    <img src="${restaurant.image}" alt="" loading="lazy" decoding="async">
                </div>

                <div class="card-body">
                    <div class="card-title">
                        <h3>${restaurant.name}</h3>
                        <span>→</span>
                    </div>

                    <p>${restaurant.id === "starbucks"
                        ? "Coffee, sandwiches and customizable beverages"
                        : "Burgers and customizable meals"}</p>

                    <div class="tags">
                        ${restaurant.capabilities.map(capability => `
                            <span>
                                ${capability === "swaps"
                                    ? "Substitutions"
                                    : "Removals"}
                            </span>
                        `).join("")}
                    </div>
                </div>
            </a>
        </article>
    `).join("");
}

function renderRestaurant(restaurantId) {
    const restaurant = getRestaurantById(restaurantId);

    if (!restaurant) {
        main.innerHTML = `
            <section class="page">
                <h1>Restaurant not found</h1>
                <a href="#browse">Return to restaurants</a>
            </section>
        `;
        return;
    }

    main.innerHTML = `
        <section class="page">
            <a class="back" href="#browse">← Back to restaurants</a>

            <h1>${restaurant.name}</h1>
            <p class="lead">Explore available menu items.</p>

            <div class="cards">
                ${restaurant.menuItems.map(item => `
                    <article class="card">
                        <a href="#item/${restaurant.id}/${item.id}">
                            <div class="card-art">
                                <img class="${item.id === "mcd-chicken-sandwich" ? "blend-white-background" : ""}" src="${item.image}" alt="" loading="lazy" decoding="async">
                            </div>

                            <div class="card-body">
                                <div class="card-title">
                                    <h3>${item.name}</h3>
                                    <strong>
                                        $${item.basePrice.toFixed(2)}
                                    </strong>
                                </div>

                                <p>View ingredients and customization options.</p>

                                
                            </div>
                        </a>
                    </article>
                `).join("")}
            </div>
        </section>
    `;
}

function renderMenuDetails(
    restaurantId,
    menuItemId,
    existingItem = null
) {
    const item = getMenuItem(restaurantId, menuItemId);

    if (!item) {
        main.innerHTML = `
            <section class="page">
                <h1>Menu item not found</h1>
                <a href="#browse">Return to restaurants</a>
            </section>
        `;
        return;
    }

    main.innerHTML = `
        <section class="page">

            <a class="back" href="${
                existingItem
                    ? "#cart"
                    : `#restaurant/${restaurantId}`
            }">
                ${existingItem
                    ? "← Back to order"
                    : "← Back to menu"}
            </a>

            <div class="item-layout">

                <div>
                    <h1>${item.name}</h1>

                    <p class="meal-price">
                        $${item.basePrice.toFixed(2)}
                    </p>

                    

                    <div class="food-art">
                        <img class="${item.id === "mcd-chicken-sandwich" ? "blend-white-background" : ""}" src="${item.image}" alt="${item.name}" decoding="async">
                    </div>

                    <div class="info-block">
                        <h2>Ingredients</h2>

                        <ul class="ingredient-list">
                            ${item.ingredients.map(ingredient => `
                                <li>${ingredient}</li>
                            `).join("")}
                        </ul>
                        ${renderIngredientFeedback(
                            item.ingredients,
                            getProfile(),
                            item.dietaryTags,
                            getRestaurantById(restaurantId)
                                .preferenceConflicts
                        )}
                        <p class="fine">
                            Ingredient information may be incomplete, and
                            cross-contact information is unknown. A match is
                            not a safety guarantee.
                        </p>
                    </div>

                </div>

                <div>
                    <h2>
                        ${existingItem
                            ? "Edit your meal"
                            : "Customize your meal"}
                    </h2>

                    ${renderCustomization(item)}
                </div>

            </div>
        </section>
    `;

    setupCustomization(item, order, existingItem);
}

function removeOrderItem(itemId) {
    const index = order.items.findIndex(
        item => item.id === itemId
    );

    if (index === -1) {
        return;
    }

    order.items.splice(index, 1);

    order.total = Number(
        order.items.reduce(
            (total, item) => total + item.total,
            0
        ).toFixed(2)
    );

    updateCartCount();

    renderCart();
}

function renderCart() {
    main.innerHTML = `
        <section class="page">

            <a class="back" href="#browse">
                ← Continue browsing
            </a>

            <h1>Your order</h1>

            <p class="lead">
                Review your customized meals.
            </p>

            ${order.items.length === 0 ? `
                <div class="empty">
                    <h3>Your order is empty</h3>

                    <a class="button" href="#browse">
                        Explore restaurants
                    </a>
                </div>
            ` : `
                ${order.items.map(item => `
                    <article class="card order-card">
                        <div class="card-body">

                            <h3>${item.name}</h3>

                            <p>
                                ${getRestaurantById(
                                    item.restaurantId
                                ).name}
                            </p>

                            <p>Quantity: ${item.quantity}</p>

                            <h4>Customizations</h4>

                            <ul>
                                ${item.customizations.map(option => `
                                    <li>${option.name}</li>
                                `).join("")}
                            </ul>

                            <div class="order-ingredient-feedback">
                                <h4>Ingredient information and profile matches</h4>
                                ${renderIngredientFeedback(
                                    getMenuItem(
                                        item.restaurantId,
                                        item.menuItemId
                                    )?.ingredients,
                                    getProfile(),
                                    getMenuItem(
                                        item.restaurantId,
                                        item.menuItemId
                                    )?.dietaryTags,
                                    getRestaurantById(
                                        item.restaurantId
                                    ).preferenceConflicts
                                )}
                                ${item.customizations.map(option => `
                                    <div class="order-option-feedback">
                                        <strong>${option.name}</strong>
                                        <p>
                                            Ingredients:
                                            ${Array.isArray(option.ingredients)
                                                ? option.ingredients.join(", ")
                                                : "Unknown"}
                                        </p>
                                        ${renderIngredientFeedback(
                                            option.ingredients
                                        )}
                                    </div>
                                `).join("")}
                                <p class="fine">
                                    Ingredient information may be incomplete,
                                    and cross-contact information is unknown.
                                    A match is not a safety guarantee.
                                </p>
                            </div>

                            ${item.customizations.length === 0 ? `
                                <p>No customizations.</p>
                            ` : ""}

                            <strong>
                                $${item.total.toFixed(2)}
                            </strong>

                            <div class="inline-actions">
                                <a
                                    class="text-button"
                                    href="#edit/${item.id}"
                                >
                                    Edit meal
                                </a>
                                <button
                                    type="button"
                                    class="text-button remove-item"
                                    data-id="${item.id}"
                                >
                                    Remove meal    
                                </button>
                            </div>
                        </div>
                    </article>
                `).join("")}

                <div class="panel order-summary">
                    <h2>Order summary</h2>

                    <p>
                        Total items:
                        ${order.items.reduce(
                            (total, item) =>
                                total + item.quantity,
                            0
                        )}
                    </p>

                    <h3>
                        Total: $${order.total.toFixed(2)}
                    </h3>
                    <a class="button" href="#checkout">Continue to checkout</a>
                </div>
            `}

        </section>
    `;
    document.querySelectorAll(".remove-item")
    .forEach(button => {
        button.addEventListener("click", () => {
            removeOrderItem(button.dataset.id);
        });
    });
}

function updateCartCount() {
    const count = order.items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cart-count").textContent = count;
}

function renderEditMeal(itemId) {
    const existingItem = order.items.find(
        item => item.id === itemId
    );

    if (!existingItem) {
        location.hash = "cart";
        return;
    }

    renderMenuDetails(
        existingItem.restaurantId,
        existingItem.menuItemId,
        existingItem
    );
}

function navigate() {
    const route = location.hash.slice(1) || "browse";
    const [page, restaurantId, menuItemId] = route.split("/");

    switch (page) {
        case "browse":
            renderBrowse();
            break;

        case "restaurant":
            renderRestaurant(restaurantId);
            break;

        case "item":
            renderMenuDetails(restaurantId, menuItemId);
            break;
        case "profile":
            main.innerHTML = renderProfileEditor();
            setupProfileEditor();
            break;

        case "edit":
            renderEditMeal(restaurantId);
            break;

        case "cart":
            renderCart();
            break;

        case "checkout":
            main.innerHTML = renderCheckout(order);
            setupCheckout(order, main);
            break;

        default:
            renderBrowse();
    }

    updateCartCount();

    window.scrollTo(0, 0);
}

window.addEventListener("hashchange", navigate);

navigate();