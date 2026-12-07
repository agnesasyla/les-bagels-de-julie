# Les Bagels de Julie

## Project purpose

Les Bagels de Julie is a fictional neighbourhood bagel restaurant in Gjilan, Kosovo. This university project presents the restaurant and demonstrates a browser-based custom bagel order journey for collection or eating in.

## Main features

- Responsive homepage with restaurant information, signature menu items, opening hours, and a map placeholder.
- Keyboard-accessible navigation and bagel-base and ingredient controls.
- CSS illustrations for the bagel bases, custom bagel, and map placeholder.
- A customiser with five bagel bases and priced choices for spreads, proteins, vegetables, and extras.
- Signature menu items can prefill the customiser as a starting recipe.
- Itemised order summary, add-to-basket interaction, removable basket items, and collection or eat-in guidance.
- Visible focus states, semantic sections, reduced-motion support, and responsive layouts.

## Build Your Bagel customiser

Visitors select a base, then add or remove any listed fillings. JavaScript stores prices as integer cents and recalculates the itemised bagel total immediately. Ingredient-specific shapes and textures appear in the CSS illustration, while the top half lifts and tilts to reveal the fillings. A “Customize this bagel” action on each signature menu item loads its base and ingredients into the builder, where they can be changed before adding the result to the basket.

Selecting “Add to basket” stores a snapshot of the custom bagel in the page’s in-memory basket and updates the item count and basket total. Visitors can remove basket items or start another bagel. After adding an item, they can select collection or eating in to display the relevant on-page guidance. The demonstration does not submit an order or use a backend, payment service, or database.

## Technologies

- HTML
- CSS
- JavaScript

## Project files

```text
index.html                     Page content and semantic structure
style.css                      Visual design, illustrations, and responsive layout
script.js                      Customiser, pricing, basket, and navigation interactions
assets/bagel-classic.svg       Original Julie’s Classic artwork
assets/bagel-nordique.svg      Original Le Nordique artwork
assets/bagel-avocat.svg        Original L’Avocat artwork
assets/bagel-poulet.svg        Original Le Poulet Dijon artwork
assets/photos/base-plain.jpg   Public-domain plain bagel photo
assets/photos/base-sesame.jpg  Sesame bagel photo
assets/photos/base-poppy.jpg   Poppy-seed bagel photo
assets/photos/base-whole-wheat.jpg  Whole-wheat bagel photo
assets/photos/base-everything.jpg  Everything bagels photo
README.md                      Project documentation
```

## Run locally

1. Open the project folder in Visual Studio Code.
2. Open `index.html` in a current web browser, or use the Live Server extension.
3. No package installation or build step is required.

All business information, menu items, prices, illustrations, and contact details are fictional demonstration content.
