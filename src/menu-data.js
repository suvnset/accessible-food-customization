export const restaurants = [
    {
        id: "mcdonalds",
        name: "McDonald's",
        image: "assets/restaurants/mcdonalds.png",
        capabilities: ["removals", "swaps"],
        preferenceConflicts: {
            kosher: "McDonald's USA does not certify its menu items as kosher. Breading, cheese, sauces, and cooking equipment are not under kosher supervision, and the kitchen handles non-kosher items.",
            halal: "McDonald's USA states that none of its U.S. menu items are halal-certified. Cheese enzymes may need verification, and kitchens handle pork and non-zabihah meats. Shared utensils, prep surfaces, or oil filtration may create cross-contact concerns. This is a potential conflict regardless of listed ingredients; confirm current ingredients and preparation directly with McDonald's."
        },
        menuItems: [
            {
                id: "mcd-cheeseburger",
                restaurantId: "mcdonalds",
                name: "Cheeseburger",
                image: "https://www.mcdonalds.co.za/media/products/cheeseburger/Cheeseburger.webp",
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
            },
            {
                id: "mcd-chicken-sandwich",
                restaurantId: "mcdonalds",
                name: "Crispy Chicken Sandwich",
                image: "https://corporate.mcdonalds.com/content/dam/sites/corp/nfl/newsroom/LI-CrispyChickenSandwich_PotatoBun_r2.png",
                basePrice: 5.49,
                ingredients: [
                    "Chicken breast",
                    "Bun",
                    "Lettuce",
                    "Pickles",
                    "Mayonnaise",
                    "Egg"
                ],
                notices: [
                    "Illustrative sample menu data, not an official ingredient list.",
                    "Ingredient information may be incomplete.",
                    "Cross-contact information is unknown."
                ],
                options: [
                    {
                        id: "remove-mayo",
                        name: "Remove mayonnaise",
                        type: "removal",
                        ingredients: ["Mayonnaise", "Egg"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "remove-pickles",
                        name: "Remove pickles",
                        type: "removal",
                        ingredients: ["Pickles"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "chicken-ketchup",
                        name: "Ketchup",
                        type: "swap",
                        group: "sauce",
                        ingredients: ["Tomato", "Sugar", "Vinegar"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "chicken-bbq",
                        name: "BBQ sauce",
                        type: "swap",
                        group: "sauce",
                        ingredients: ["Tomato", "Vinegar", "Spices"],
                        available: true,
                        priceChange: 0.25
                    }
                ]
            },
            {
                id: "mcd-fish-sandwich",
                restaurantId: "mcdonalds",
                name: "Fish Sandwich",
                image: "https://www.mcdonalds.com/content/dam/sites/ca/nfl/newsroom/fr/FiletOFish_Master.png",
                basePrice: 5.79,
                ingredients: [
                    "Breaded fish fillet",
                    "Bun",
                    "Cheese",
                    "Tartar sauce",
                    "Pickles"
                ],
                notices: [
                    "Illustrative sample menu data, not an official ingredient list.",
                    "Fish species and ingredient information may vary.",
                    "Cross-contact information is unknown."
                ],
                options: [
                    {
                        id: "remove-fish-cheese",
                        name: "Remove cheese",
                        type: "removal",
                        ingredients: ["Cheese"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "remove-tartar",
                        name: "Remove tartar sauce",
                        type: "removal",
                        ingredients: ["Tartar sauce"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "fish-tartar",
                        name: "Tartar sauce",
                        type: "swap",
                        group: "sauce",
                        ingredients: ["Mayonnaise", "Pickle relish"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "fish-ketchup",
                        name: "Ketchup",
                        type: "swap",
                        group: "sauce",
                        ingredients: ["Tomato", "Sugar", "Vinegar"],
                        available: true,
                        priceChange: 0
                    }
                ]
            }
        ]
    },
    {
        id: "bjs",
        name: "BJ's",
        image: "assets/restaurants/bjs.png",
        capabilities: ["removals"],
        menuItems: [
            {
                id: "bjs-classic-burger",
                restaurantId: "bjs",
                name: "Classic Burger",
                image: "https://bjsrestaurants.scene7.com/is/image/bjsrestaurants/classic-cheeseburger?wid=1600&hei=1200&fit=constrain,0&fmt=webp",
                basePrice: 13.99,
                dietaryTags: ["Higher sodium (example)"],
                ingredients: [
                    "Beef patty",
                    "Bun",
                    "Cheese",
                    "Lettuce",
                    "Tomato",
                    "Onions",
                    "Seasoned salt"
                ],
                notices: [
                    "Illustrative sodium category for demonstration only; nutrition is not verified.",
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
            },
            {
                id: "bjs-garden-salad",
                restaurantId: "bjs",
                name: "Garden Salad",
                image: "https://bjsrestaurants.scene7.com/is/image/bjsrestaurants/soups-salads-house-salad-bjs?wid=1600&hei=1200&fit=constrain,0&fmt=webp",
                basePrice: 10.99,
                dietaryTags: ["Lower sodium (example)"],
                ingredients: [
                    "Lettuce",
                    "Cucumber",
                    "Tomato",
                    "Carrot",
                    "Unsalted sunflower seeds"
                ],
                notices: [
                    "Illustrative sodium category for demonstration only; nutrition is not verified.",
                    "Dressing is not included in the listed ingredients.",
                    "Cross-contact information is unknown."
                ],
                options: [
                    {
                        id: "salad-remove-seeds",
                        name: "Remove sunflower seeds",
                        type: "removal",
                        ingredients: ["Sunflower seeds"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "salad-remove-tomato",
                        name: "Remove tomato",
                        type: "removal",
                        ingredients: ["Tomato"],
                        available: true,
                        priceChange: 0
                    }
                ]
            },
            {
                id: "bjs-bbq-chicken",
                restaurantId: "bjs",
                name: "BBQ Chicken Sandwich",
                image: "https://www.tysonfoodservice.com/content/tfs/us/en/recipes/by-protein/bbq-chicken-sandwich-recipe/jcr%3Acontent/root/section1-right/image.coreimg.jpeg/1742396869665/picture1.jpeg",
                basePrice: 14.49,
                dietaryTags: ["Higher sodium (example)"],
                ingredients: [
                    "Chicken breast",
                    "Bun",
                    "BBQ sauce",
                    "Pickles",
                    "Cheese"
                ],
                notices: [
                    "Illustrative sodium category for demonstration only; nutrition is not verified.",
                    "Ingredient information may be incomplete.",
                    "Cross-contact information is unknown."
                ],
                options: [
                    {
                        id: "bbq-remove-sauce",
                        name: "Remove BBQ sauce",
                        type: "removal",
                        ingredients: ["BBQ sauce"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "bbq-remove-cheese",
                        name: "Remove cheese",
                        type: "removal",
                        ingredients: ["Cheese"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "bbq-remove-pickles",
                        name: "Remove pickles",
                        type: "removal",
                        ingredients: ["Pickles"],
                        available: true,
                        priceChange: 0
                    }
                ]
            }
        ]
    },
    {
        id: "starbucks",
        name: "Starbucks",
        image: "assets/restaurants/starbucks.png",
        capabilities: ["removals", "swaps"],
        menuItems: [
            {
                id: "starbucks-bacon-gouda-egg-sandwich",
                restaurantId: "starbucks",
                name: "Bacon, Gouda & Egg Sandwich",
                image: "https://cloudassets.starbucks.com/is/image/sbuxcorp/SBX20210915_BaconGoudaEggSandwich",
                basePrice: 5.99,
                ingredients: [
                    "Bacon",
                    "Egg",
                    "Gouda cheese",
                    "Artisan roll",
                    "Wheat",
                    "Butter"
                ],
                notices: [
                    "Illustrative sample menu data, not an official ingredient list.",
                    "Ingredient information may be incomplete.",
                    "Cross-contact information is unknown."
                ],
                options: [
                    {
                        id: "sandwich-remove-bacon",
                        name: "Remove bacon",
                        type: "removal",
                        ingredients: ["Bacon"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "sandwich-remove-gouda",
                        name: "Remove Gouda cheese",
                        type: "removal",
                        ingredients: ["Gouda cheese"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "sandwich-artisan-roll",
                        name: "Artisan roll",
                        type: "swap",
                        group: "bread",
                        ingredients: ["Wheat", "Yeast", "Water"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "sandwich-gluten-free-roll",
                        name: "Gluten-free roll",
                        type: "swap",
                        group: "bread",
                        ingredients: "unknown",
                        available: true,
                        priceChange: 0.50
                    }
                ]
            },
            {
                id: "starbucks-milk-latte",
                restaurantId: "starbucks",
                name: "Vanilla Milk Latte",
                image: "https://hips.hearstapps.com/hmg-prod/images/gettyimages-458259287-1647891089.jpg",
                basePrice: 5.25,
                ingredients: [
                    "Espresso",
                    "Milk",
                    "Vanilla syrup"
                ],
                notices: [
                    "Illustrative sample menu data, not an official ingredient list.",
                    "Ingredient information may be incomplete.",
                    "Cross-contact information is unknown."
                ],
                options: [
                    {
                        id: "milk-remove-syrup",
                        name: "Remove vanilla syrup",
                        type: "removal",
                        ingredients: ["Vanilla syrup"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "milk-oat-beverage",
                        name: "Oat beverage",
                        type: "swap",
                        group: "beverage",
                        ingredients: ["Oats", "Water"],
                        available: true,
                        priceChange: 0.50
                    },
                    {
                        id: "milk-almond-beverage",
                        name: "Almond beverage",
                        type: "swap",
                        group: "beverage",
                        ingredients: ["Almond beverage", "Almond"],
                        available: true,
                        priceChange: 0.50
                    }
                ]
            },
            {
                id: "starbucks-hazelnut-mocha",
                restaurantId: "starbucks",
                name: "Hazelnut Mocha",
                image: "https://karmacoffeecafe.com/wp-content/uploads/2025/01/Flipboard-2025-01-30T091013.104.png",
                basePrice: 5.75,
                ingredients: [
                    "Espresso",
                    "Milk",
                    "Cocoa",
                    "Hazelnut syrup",
                    "Hazelnut"
                ],
                notices: [
                    "Illustrative sample menu data, not an official ingredient list.",
                    "Ingredient information may be incomplete.",
                    "Cross-contact information is unknown."
                ],
                options: [
                    {
                        id: "mocha-remove-hazelnut",
                        name: "Remove hazelnut syrup",
                        type: "removal",
                        ingredients: ["Hazelnut syrup", "Hazelnut"],
                        available: true,
                        priceChange: 0
                    },
                    {
                        id: "mocha-oat-beverage",
                        name: "Oat beverage",
                        type: "swap",
                        group: "beverage",
                        ingredients: ["Oats", "Water"],
                        available: true,
                        priceChange: 0.50
                    },
                    {
                        id: "mocha-almond-beverage",
                        name: "Almond beverage",
                        type: "swap",
                        group: "beverage",
                        ingredients: ["Almond beverage", "Almond"],
                        available: true,
                        priceChange: 0.50
                    }
                ]
            }
        ]
    }
];

// Simulated customization choices for the classroom prototype only.
function choice(item, group, key, name, ingredients, priceChange = 0, type = "swap") {
    return {id: `${item.id}-${group}-${key}`, name, type, group, ingredients, priceChange, available: true};
}
for (const restaurant of restaurants) {
    for (const item of restaurant.menuItems) {
        // Remove visible sodium badges while retaining existing profile metadata.
        if (item.id === "mcd-cheeseburger") {
            item.options = item.options.filter(o => o.id !== "remove-cheese");
            item.options.push(
                choice(item,"patty","beef","Original beef patty",["Beef"],0),
                choice(item,"patty","chicken","Replace beef with chicken patty",["Chicken"],1),
                choice(item,"patty","plant","Replace beef with plant-based patty","unknown",1.5),
                choice(item,"cheese","original","Original American cheese",["Cheese","Milk"],0),
                choice(item,"cheese","swiss","Replace with Swiss cheese",["Cheese","Milk"],.5),
                choice(item,"cheese","none","No cheese",[],0),
                choice(item,"extra","cheese","Extra cheese",["Cheese","Milk"],.5,"addition"),
                choice(item,"extra","beef","Extra beef patty",["Beef"],1.5,"addition"),
                choice(item,"extra","pickles","Extra pickles",["Pickles"],.25,"addition")
            );
        }
        if (item.id === "mcd-chicken-sandwich" || item.id === "mcd-fish-sandwich") {
            const fish = item.id.includes("fish");
            item.options.push(choice(item,"patty","original",fish ? "Original fish fillet" : "Original chicken patty",fish ? ["Fish"] : ["Chicken"],0),choice(item,"patty","beef","Replace with beef patty",["Beef"],1),choice(item,"extra","pickles","Extra pickles",["Pickles"],.25,"addition"));
            item.options = item.options.filter(o => !["remove-mayo","remove-tartar"].includes(o.id));
            item.options.push(choice(item,"sauce","none","No sauce",[],0));
        }
        if (item.id === "starbucks-milk-latte" || item.id === "starbucks-hazelnut-mocha") {
            const mocha = item.id.includes("mocha");
            item.options = item.options.filter(o => o.type !== "removal");
            for (const [key,name,ingredients,price] of [
                ["whole","Whole milk (original)",["Milk"],0], ["two","2% milk",["Milk"],0], ["nonfat","Nonfat milk",["Milk"],0],
                ["soy","Soy milk",["Soy","Water"],.5], ["coconut","Coconut milk beverage",["Coconut","Water"],.5], ["lactosefree","Lactose-free dairy milk (contains milk protein)",["Milk"],.5]
            ]) item.options.push(choice(item,"beverage",key,name,ingredients,price));
            item.options.push(choice(item,"syrup","original",mocha ? "Original hazelnut syrup" : "Original vanilla syrup",mocha ? ["Hazelnut syrup","Hazelnut"] : ["Vanilla syrup"],0),choice(item,"syrup","caramel","Replace with caramel syrup","unknown",.25),choice(item,"syrup","other",mocha ? "Replace with vanilla syrup" : "Replace with hazelnut syrup",mocha ? ["Vanilla syrup"] : ["Hazelnut syrup","Hazelnut"],.25),choice(item,"syrup","none","No syrup",[],0),choice(item,"extra","shot","Extra espresso shot",["Espresso"],.75,"addition"),choice(item,"extra","vanilla","Extra vanilla syrup",["Vanilla syrup"],.5,"addition"),choice(item,"extra","cream","Add whipped cream",["Milk","Cream"],.5,"addition"));
        }
        if (item.id === "starbucks-bacon-gouda-egg-sandwich") item.options.push(choice(item,"extra","egg","Extra egg",["Egg"],.75,"addition"),choice(item,"extra","bacon","Extra bacon",["Bacon"],1,"addition"));
    }
}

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