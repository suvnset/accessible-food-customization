const STORAGE_KEY = "accessible-food-customization:dietary-profile";
const PROFILE_FIELDS = ["allergies", "intolerances", "preferences"];
const PROFILE_LABELS = {
    allergies: "allergy",
    intolerances: "intolerance",
    preferences: "preference"
};
const PROFILE_CHOICES = {
    allergies: [
        "Milk",
        "Eggs",
        "Fish",
        "Shellfish",
        "Tree nuts",
        "Peanuts",
        "Wheat",
        "Soy",
        "Sesame"
    ],
    preferences: [
        "Vegetarian",
        "Vegan",
        "Pescatarian",
        "Keto",
        "Paleo",
        "Halal",
        "Kosher",
        "Pork-free",
        "Gluten-free",
        "Dairy-free",
        "Low-carb",
        "Low-sodium"
    ]
};

const equivalentTerms = [
    ["lactose", "milk", "cheese", "cream", "butter", "yogurt", "whey"],
    ["tree nut", "almond", "hazelnut", "walnut", "cashew", "pecan", "pistachio"],
    ["dairy", "milk", "cheese", "cream", "butter", "yogurt", "whey", "casein"]
];
const preferenceConflictTerms = {
    "pork free": ["pork", "bacon", "ham", "prosciutto", "pancetta", "lard"],
    vegetarian: [
        "beef", "chicken", "pork", "bacon", "ham", "turkey", "lamb",
        "duck", "venison", "fish", "seafood", "shrimp", "crab", "lobster",
        "anchovy", "gelatin"
    ],
    vegan: [
        "beef", "chicken", "pork", "bacon", "ham", "turkey", "lamb",
        "duck", "venison", "fish", "seafood", "shrimp", "crab", "lobster",
        "anchovy", "gelatin", "milk", "cheese", "cream", "butter", "yogurt",
        "whey", "casein", "egg", "honey"
    ],
    pescatarian: [
        "beef", "chicken", "pork", "bacon", "ham", "turkey", "lamb",
        "duck", "venison"
    ],
    keto: [
        "sugar", "syrup", "bun", "bread", "roll", "wheat", "flour", "rice",
        "oat", "potato", "corn"
    ],
    paleo: [
        "wheat", "flour", "bun", "bread", "roll", "rice", "oat", "corn",
        "milk", "cheese", "cream", "butter", "yogurt", "whey", "casein",
        "soy", "bean", "lentil", "peanut", "sugar"
    ],
    "gluten free": ["wheat", "gluten", "barley", "rye", "malt"],
    "dairy free": [
        "milk", "cheese", "cream", "butter", "yogurt", "whey", "casein"
    ],
    halal: [
        "pork", "bacon", "ham", "prosciutto", "pancetta", "lard", "wine",
        "beer", "rum", "alcohol"
    ],
    kosher: [
        "pork", "bacon", "ham", "prosciutto", "pancetta", "lard", "shrimp",
        "crab", "lobster", "oyster", "clam", "mussel", "scallop"
    ]
};
const meatTerms = [
    "beef", "chicken", "pork", "bacon", "ham", "turkey", "lamb", "duck",
    "venison"
];
const dairyTerms = [
    "milk", "cheese", "cream", "butter", "yogurt", "whey", "casein"
];

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function normalizeTerm(value) {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
        .replace(/s$/, "");
}

function expandTerm(value) {
    const term = normalizeTerm(value);
    const equivalents = new Set([term]);

    equivalentTerms.forEach(group => {
        if (group.includes(term)) {
            group.forEach(equivalent => equivalents.add(equivalent));
        }
    });

    return equivalents;
}

function containsAnyTerm(ingredient, terms) {
    const normalizedIngredient = ` ${normalizeTerm(ingredient)} `;
    return terms.some(term =>
        normalizedIngredient.includes(` ${normalizeTerm(term)} `)
    );
}

function preferenceConflict(need, ingredient, ingredients) {
    const normalizedNeed = normalizeTerm(need);
    const terms = preferenceConflictTerms[normalizedNeed] || [];

    if (containsAnyTerm(ingredient, terms)) {
        return true;
    }

    return normalizedNeed === "kosher" &&
        containsAnyTerm(ingredients.join(", "), meatTerms) &&
        containsAnyTerm(ingredients.join(", "), dairyTerms);
}

function getEmptyProfile() {
    return {
        allergies: [],
        intolerances: [],
        preferences: []
    };
}

function parseProfile(value) {
    if (!value) {
        return getEmptyProfile();
    }

    const saved = JSON.parse(value);
    return PROFILE_FIELDS.reduce((profile, field) => {
        const entries = Array.isArray(saved[field]) ? saved[field] : [];
        profile[field] = entries
            .filter(entry => typeof entry === "string")
            .map(entry => entry.trim())
            .filter(Boolean);
        return profile;
    }, getEmptyProfile());
}

export function getProfile() {
    return parseProfile(localStorage.getItem(STORAGE_KEY));
}

export function saveProfile(profile) {
    const cleanedProfile = PROFILE_FIELDS.reduce((cleaned, field) => {
        const entries = Array.isArray(profile[field]) ? profile[field] : [];
        cleaned[field] = entries
            .map(entry => String(entry).trim())
            .filter(Boolean);
        return cleaned;
    }, getEmptyProfile());

    localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanedProfile));
}

export function clearProfile() {
    localStorage.removeItem(STORAGE_KEY);
}

export function parseProfileField(value) {
    return value
        .split(/[,\n]+/)
        .map(entry => entry.trim())
        .filter(Boolean);
}

export function getIngredientMatches(
    ingredients,
    profile = getProfile(),
    dietaryTags = [],
    preferenceConflicts = {}
) {
    const hasIngredientInformation = Array.isArray(ingredients);
    const listedIngredients = hasIngredientInformation ? ingredients : [];
    const warnings = [];
    PROFILE_FIELDS.forEach(field => {
        profile[field].forEach(need => {
            const needTerms = expandTerm(need);
            const isRuleBasedPreference = field === "preferences" && (
                Object.prototype.hasOwnProperty.call(
                    preferenceConflictTerms,
                    normalizeTerm(need)
                ) ||
                normalizeTerm(need) === "low sodium"
            );

            listedIngredients.forEach(ingredient => {
                const directMatch = !isRuleBasedPreference &&
                    containsAnyTerm(ingredient, [...needTerms]);
                const preferenceMatch = field === "preferences" &&
                        preferenceConflict(need, ingredient, listedIngredients);

                if (directMatch || preferenceMatch) {
                    warnings.push({
                        ingredient,
                        category: PROFILE_LABELS[field],
                        need,
                        isPreference: field === "preferences"
                    });
                }
            });
        });
    });

    profile.preferences.forEach(need => {
        const restaurantReason =
            preferenceConflicts[normalizeTerm(need)];
        if (restaurantReason) {
            warnings.push({
                category: PROFILE_LABELS.preferences,
                need,
                isPreference: true,
                restaurantReason
            });
        }

        if (
            normalizeTerm(need) === "low sodium" &&
            dietaryTags.some(tag =>
                normalizeTerm(tag).includes("higher sodium")
            )
        ) {
            warnings.push({
                ingredient: dietaryTags.find(tag =>
                    normalizeTerm(tag).includes("higher sodium")
                ),
                category: PROFILE_LABELS.preferences,
                need,
                isPreference: true
            });
        }
    });

    const uniqueWarnings = warnings.filter((warning, index) =>
        warnings.findIndex(candidate =>
            candidate.ingredient === warning.ingredient &&
            candidate.category === warning.category &&
            candidate.need === warning.need &&
            candidate.restaurantReason === warning.restaurantReason
        ) === index
    );

    return uniqueWarnings;
}

export function renderIngredientFeedback(ingredients, profile = getProfile(), dietaryTags = [], preferenceConflicts = {}) {
    const uniqueWarnings = getIngredientMatches(ingredients, profile, dietaryTags, preferenceConflicts);
    const hasIngredientInformation = Array.isArray(ingredients);
    const unknownIngredients = hasIngredientInformation ? "" : `
        <span class="dietary-unknown">
            Ingredient information is unknown. Please confirm directly
            with the restaurant.
        </span>
    `;

    if (uniqueWarnings.length === 0) {
        return unknownIngredients;
    }

    return `
        ${unknownIngredients}
        <span
            class="dietary-warnings"
            role="list"
            aria-label="Dietary profile matches"
        >
            ${uniqueWarnings.map(warning => `
                <span
                    role="listitem"
                    class="${warning.category === "allergy"
                        ? "dietary-warning-allergy"
                        : ""}"
                >
                    <strong>
                        ${warning.category === "allergy"
                            ? "Allergy warning:"
                            : warning.isPreference
                                ? "Preference conflict:"
                                : "Personal warning:"}
                    </strong>
                    ${warning.isPreference
                        ? warning.restaurantReason
                            ? `This item is marked as a conflict with your`
                            : `${escapeHTML(warning.ingredient)} may conflict with`
                        : `${escapeHTML(warning.ingredient)} matches your`
                    }
                    ${escapeHTML(warning.category)} entry
                    &quot;${escapeHTML(warning.need)}&quot;.
                    ${warning.restaurantReason
                        ? escapeHTML(warning.restaurantReason)
                        : ""}
                </span>
            `).join("")}
        </span>
    `;
}

export function renderProfileEditor() {
    const profile = getProfile();
    const renderCheckboxChoices = (field, label) => {
        const selected = new Set(
            profile[field].map(normalizeTerm)
        );
        const known = new Set(
            PROFILE_CHOICES[field].map(normalizeTerm)
        );
        const otherEntries = profile[field].filter(
            entry => !known.has(normalizeTerm(entry))
        );

        return `
            <fieldset class="profile-field profile-choices">
                <legend>${label}</legend>
                <div class="profile-choice-list">
                    ${PROFILE_CHOICES[field].map(choice => `
                        <label class="check">
                            <input
                                type="checkbox"
                                name="${field}"
                                value="${escapeHTML(choice)}"
                                ${selected.has(normalizeTerm(choice))
                                    ? "checked"
                                    : ""}
                            >
                            ${escapeHTML(choice)}
                        </label>
                    `).join("")}
                </div>
                <label for="profile-${field}-other">
                    Other ${label.toLowerCase()}: specify
                </label>
                <textarea
                    id="profile-${field}-other"
                    name="${field}-other"
                    rows="2"
                    placeholder="Enter other ${label.toLowerCase()}, separated by commas or new lines"
                >${escapeHTML(otherEntries.join("\n"))}</textarea>
            </fieldset>
        `;
    };

    return `
        <section class="page narrow">
            <a class="back" href="#browse">← Back to restaurants</a>
            <p class="eyebrow">YOUR NEEDS</p>
            <h1>My Dietary Profile</h1>
            <p class="lead">
                Select any that apply. Use the Other fields to specify
                additional allergies or preferences.
            </p>

            <form id="dietary-profile-form" class="panel">
                ${renderCheckboxChoices("allergies", "Allergies")}

                <div class="profile-field">
                    <label for="profile-intolerances">Intolerances</label>
                    <textarea
                        id="profile-intolerances"
                        name="intolerances"
                        rows="3"
                        aria-describedby="profile-help"
                        placeholder="For example: lactose, gluten"
                    >${escapeHTML(profile.intolerances.join("\n"))}</textarea>
                </div>

                ${renderCheckboxChoices("preferences", "Preferences")}

                <p id="profile-help" class="fine">
                    Ingredient lists may be incomplete and cross-contact
                    information may be unknown. A match is not a safety
                    guarantee; confirm with the restaurant when needed.
                </p>

                <div class="inline-actions">
                    <button class="button" type="submit">Save profile</button>
                    <button
                        class="button secondary"
                        type="button"
                        id="clear-profile"
                    >
                        Clear profile
                    </button>
                </div>
                <p
                    id="profile-status"
                    class="profile-status"
                    role="status"
                    aria-live="polite"
                ></p>
            </form>
        </section>
    `;
}

export function setupProfileEditor() {
    const form = document.getElementById("dietary-profile-form");
    const status = document.getElementById("profile-status");

    form.addEventListener("submit", event => {
        event.preventDefault();
        const formData = new FormData(form);
        const profile = {
            allergies: [
                ...formData.getAll("allergies"),
                ...parseProfileField(formData.get("allergies-other"))
            ],
            intolerances: parseProfileField(formData.get("intolerances")),
            preferences: [
                ...formData.getAll("preferences"),
                ...parseProfileField(formData.get("preferences-other"))
            ]
        };

        saveProfile(profile);
        status.textContent = "Dietary profile saved.";
    });

    document.getElementById("clear-profile")
        .addEventListener("click", () => {
            clearProfile();
            form.querySelectorAll('input[type="checkbox"]')
                .forEach(input => {
                    input.checked = false;
                });
            form.querySelectorAll("textarea")
                .forEach(textarea => {
                    textarea.value = "";
                });
            status.textContent = "Dietary profile cleared.";
        });
}
