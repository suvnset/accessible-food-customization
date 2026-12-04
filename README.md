# Accessible Food Customization

## Where each role can start

| Role | Main files | Starting work |
| --- | --- | --- |
| 1. Restaurant Filter and Navigation | `src/app.js`, `index.html` | Build search, filters, restaurant cards, and navigation. |
| 2. Menu Information and Restaurant Rules | `src/menu-data.js` | Research and define menu information, restaurant capabilities, and rules. |
| 3. Meal Customization and Item Review | `src/customize.js` | Build choices, validation, pricing, and item review and editing. |
| 4. Dietary Profile and Accessible Feedback | `src/profile.js`, `styles.css` | Build the profile, ingredient feedback, and accessible controls. |
| 5. Checkout, Kitchen Ticket, and Replacement Approval | `src/checkout.js` | Build order review, a kitchen ticket, and the replacement approval flow. |

Everyone should help with research, design critiques, testing, and the final presentation. Coordinate changes to shared data with the rest of the team. The styles are in `styles.css`.

## Suggested shared data

- **Restaurant:** `id`, `name`, `capabilities` (such as removals and swaps), and its menu items. Role 2 supplies this to roles 1 and 3.
- **Menu item:** `id`, `restaurantId`, `name`, `basePrice`, `ingredients`, `notices`, and allowed `options`. An option could have an `id`, `name`, `ingredients`, `available`, and `priceChange`. Use an explicit unknown value when ingredient details are unavailable. Role 2 supplies these rules to roles 3, 4, and 5.
- **Dietary profile:** a list of saved `needs` or preferences. Role 4 can provide a shared way to get warnings from the profile and ingredient details; roles 1, 3, and 5 can display the results.
- **Customized order item:** a unique `id`, `restaurantId`, `menuItemId`, `quantity`, selected modifications, and calculated price. Give each added item its own ID so editing one does not change another. Role 3 passes these items to role 5.
- **Order:** an array of customized items, the calculated total, and status. Role 5 can use it to build the review and kitchen ticket; role 1 connects those screens.
- **Replacement request:** the affected `orderItemId`, proposed option, and a status such as `pending`, `approved`, or `declined`. Role 5 should update the item and total only after approval, using role 2's available options and role 4's warnings.
- **Search and filters:** the current search text and selected capabilities. Role 1 can retain these when a customer returns from an item.

## Getting started

Open this folder in your editor. To serve the files locally, run `python3 -m http.server 8000` from the repository folder and visit `http://localhost:8000`. Stop the server with Ctrl+C. No package installation is required for the starter. Share changes through the team's repository and coordinate before changing shared structures.