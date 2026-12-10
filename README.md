# Picknic

Picknic is an accessibility-focused food customization prototype. It helps people explore restaurant menu items, review listed ingredients, save dietary needs in their browser, customize meals, and review an order before confirming it.

The app currently includes sample menus for McDonald’s, BJ’s, and Starbucks, with three items per restaurant. Menu names, prices, ingredients, options, and photo URLs are demonstration data; they are not connected to restaurant systems.

## Project requirements and behavior

- Browse restaurant cards; search by restaurant or menu item; filter by ingredient removals and substitutions supported by the restaurant.
- Open a restaurant menu and review item ingredients, notices, price, and available customizations.
- Remove listed ingredients and choose among available substitutions or additions. Required replacement groups must have an available selection before adding the item.
- Show the selected options and calculated price in the item review, order, and checkout.
- Edit or remove an item from the order and keep the order total in sync.
- Save and clear an optional dietary profile for allergies, intolerances, and preferences. The profile is stored in browser `localStorage` on the current device.
- Compare known ingredient text with the profile and surface possible matches or conflicts. Mark missing ingredient information as unknown.
- Let a customer request a replacement during checkout. The replacement changes the order only after the customer approves it; declining leaves the selected option and total unchanged.
- Provide a kitchen-ticket style summary as part of the demo checkout.
- Support keyboard navigation, visible focus, a skip link, labeled controls, and live status messages for important updates. The layout adapts for narrow screens.

Ingredient matches are informational and are not a safety guarantee. Menu details can be incomplete, preparation and cross-contact information is unknown, and customers should confirm current ingredients and handling with the restaurant.

## Technical outline

Picknic is a static client-side web app built with HTML, CSS, and native JavaScript ES modules. There is no build step, framework, backend, authentication, payment processing, or restaurant API integration.

| File | Responsibility |
| --- | --- |
| `index.html` | App shell, navigation, main landmark, stylesheet, and JavaScript entry point. |
| `src/app.js` | Hash-based navigation, restaurant search and filters, page rendering, and in-memory order state. |
| `src/menu-data.js` | Restaurant and menu data, option definitions, image URLs, and lookup helpers. |
| `src/customize.js` | Customization controls, required-choice validation, price updates, and item review. |
| `src/profile.js` | Dietary profile editor, browser storage, ingredient matching, warnings, and accessible feedback. |
| `src/checkout.js` | Order summary, kitchen ticket, replacement request/approval flow, and demo confirmation. |
| `styles.css` | Responsive layout, card and image styling, controls, and focus states. |

Navigation uses URL fragments such as `#browse`, `#restaurant/mcdonalds`, `#item/mcdonalds/mcd-cheeseburger`, `#profile`, `#cart`, and `#checkout`. Restaurant and menu content is rendered from `src/menu-data.js`.

The dietary profile is saved in `localStorage`. The order and checkout replacement requests are held in JavaScript memory and reset when the page reloads. Checkout is a prototype flow: it does not send orders to a restaurant or process payments.

Restaurant and food-card photos are remote image URLs stored with the menu data. An internet connection is needed to load them. The cards crop the source images to fit their layout; replace the URLs with approved, locally managed assets if the project is prepared for production.

## Run locally

You need Python 3 and a modern browser. No npm install is required.

1. Open a terminal in the project folder.
2. Start a local static file server:

   ```sh
   python3 -m http.server 8000
   ```

3. Open [http://localhost:8000](http://localhost:8000) in your browser.
4. Stop the server with `Ctrl+C` in the terminal.

Serve the folder over HTTP rather than opening `index.html` directly so the browser can load the JavaScript modules. If port 8000 is already in use, run `python3 -m http.server 8001` and open [http://localhost:8001](http://localhost:8001).

## Suggested walkthrough

1. Search for a restaurant or menu item, then try the removal and substitution filters.
2. Open a menu item, review its ingredients, and select the changes you want.
3. Add the item to the order, edit it or remove it, and check the updated total.
4. Open the dietary profile, save a sample need, and revisit an item to see matching ingredient feedback.
5. Continue to checkout, request a replacement for an item, then approve or decline it and review the resulting order summary.

## Project contents

```text
.
├── index.html
├── styles.css
├── package.json
└── src/
    ├── app.js
    ├── checkout.js
    ├── customize.js
    ├── menu-data.js
    └── profile.js
```
