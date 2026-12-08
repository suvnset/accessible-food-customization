export const restaurants = [
    {
        id: "mcdonalds",
        name: "McDonald's",
        capabilities: ["removals", "swaps"],
        menuItems: [
            {
                id: "mcd-cheeseburger",
                restaurantId: "mcdonalds",
                name: "Cheeseburger",
                basePrice: 3.49,
                ingredients: [
                    "Beef patty",
                    "Bun",
                    "Cheese",
                    "Pickles",
                    "Onions",
                    "Ketchup",
                    "Mustard"
                ],
                notices: [
                    "Sample menu data for demonstration only.",
                    "Ingredient information may be incomplete.",
                    "Cross-contact information is unknown."
                ],
                options: [
                    {
                        id: "remove-cheese",
                        name: "Remove cheese",
                        type: "removal",
                        ingredients: ["Cheese"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "remove-onions",
                        name: "Remove onions",
                        type: "removal",
                        ingredients: ["Onions"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "ketchup",
                        name: "Ketchup",
                        type: "swap",
                        group: "sauce",
                        ingredients: ["Tomato", "Sugar", "Vinegar"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "creamy-sauce",
                        name: "Creamy sauce",
                        type: "swap",
                        group: "sauce",
                        ingredients: ["Milk", "Oil", "Spices"],
                        available: true,
                        priceChange: 0.50
                    },
                    {
                        id: "special-sauce",
                        name: "Special sauce",
                        type: "swap",
                        group: "sauce",
                        ingredients: "unknown",
                        available: true,
                        priceChange: 0.75
                    },
                    {
                        id: "bbq-sauce",
                        name: "BBQ sauce",
                        type: "swap",
                        group: "sauce",
                        ingredients: "unknown",
                        available: false,
                        priceChange: 0.25
                    }
                ]
            }
        ]
    },
    {
        id: "bjs",
        name: "BJ's",
        capabilities: ["removals"],
        menuItems: [
            {
                id: "bjs-classic-burger",
                restaurantId: "bjs",
                name: "Classic Burger",
                basePrice: 13.99,
                ingredients: [
                    "Beef patty",
                    "Bun",
                    "Cheese",
                    "Lettuce",
                    "Tomato",
                    "Onions"
                ],
                notices: [
                    "Sample menu data for demonstration only.",
                    "Substitutions are not supported in this prototype.",
                    "Cross-contact information is unknown."
                ],
                options: [
                    {
                        id: "remove-cheese",
                        name: "Remove cheese",
                        type: "removal",
                        ingredients: ["Cheese"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "remove-onions",
                        name: "Remove onions",
                        type: "removal",
                        ingredients: ["Onions"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "remove-tomato",
                        name: "Remove tomato",
                        type: "removal",
                        ingredients: ["Tomato"],
                        available: true,
                        priceChange: 0
                    }
                ]
            }
        ]
    }
];

export function getRestaurants() {
    return restaurants;
}

export function getRestaurantById(restaurantId) {
    return restaurants.find(
        restaurant => restaurant.id === restaurantId
    );
}

export function getMenuItem(restaurantId, menuItemId) {
    const restaurant = getRestaurantById(restaurantId);

    return restaurant?.menuItems.find(
        item => item.id === menuItemId
    );
}

export function getAvailableOptions(restaurantId, menuItemId) {
    const item = getMenuItem(restaurantId, menuItemId);

    return item?.options.filter(
        option => option.available
    ) ?? [];
}

export function getReplacementOptions(restaurantId, menuItemId) {
    return getAvailableOptions(restaurantId, menuItemId)
        .filter(option => option.type === "swap");
}