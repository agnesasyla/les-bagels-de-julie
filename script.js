// Prices are stored as integer cents to keep every total accurate.
const bagelBases = [
  { id: "plain", name: "Plain Bagel", price: 200, photo: "assets/photos/open-bagel.png", imageAlt: "Plain bagel split open into two halves, ready for fillings", photoCaption: "Plain bagel · opened for fillings" },
  { id: "sesame", name: "Sesame Bagel", price: 230, photo: "assets/photos/open-bagel-sesame.png", imageAlt: "Sesame bagel split open into two halves, ready for fillings", photoCaption: "Sesame bagel · opened for fillings" },
  { id: "poppy", name: "Poppy Seed Bagel", price: 230, photo: "assets/photos/open-bagel-poppy.png", imageAlt: "Poppy seed bagel split open into two halves, ready for fillings", photoCaption: "Poppy seed bagel · opened for fillings" },
  { id: "whole-wheat", name: "Whole Wheat Bagel", price: 250, photo: "assets/photos/open-bagel-whole-wheat.png", imageAlt: "Whole wheat bagel split open into two halves, ready for fillings", photoCaption: "Whole wheat bagel · opened for fillings" },
  { id: "rainbow", name: "Rainbow Bagel", price: 290, photo: "assets/photos/open-bagel-rainbow.png", imageAlt: "Rainbow bagel split open into two halves, ready for fillings", photoCaption: "Rainbow bagel · opened for fillings" }
];

const signatureBagels = {
  classic: { baseId: "plain", ingredientIds: ["cream-cheese", "cucumber"] },
  nordique: { baseId: "sesame", ingredientIds: ["herb-cream-cheese", "smoked-salmon", "red-onion", "rocket"] },
  avocat: { baseId: "whole-wheat", ingredientIds: ["avocado", "tomato", "mozzarella"] },
  poulet: { baseId: "rainbow", ingredientIds: ["grilled-chicken", "cheddar", "tomato"] }
};

const ingredientGroups = [
  {
    name: "Spreads",
    items: [
      { id: "cream-cheese", name: "Cream Cheese", price: 70, color: "#f2e8d8", photo: "assets/photos/ingredient-cream-cheese.png", overlayPhoto: "assets/photos/ingredient-cream-cheese-cutout.png" },
      { id: "herb-cream-cheese", name: "Herb Cream Cheese", price: 90, color: "#a6b27f", photo: "assets/photos/ingredient-herb-cream-cheese.png", overlayPhoto: "assets/photos/ingredient-herb-cream-cheese-cutout.png" },
      { id: "hummus", name: "Hummus", price: 80, color: "#c89b5c", photo: "assets/photos/ingredient-hummus.png", overlayPhoto: "assets/photos/ingredient-hummus-cutout.png" },
      { id: "butter", name: "Butter", price: 40, color: "#f0d47e", photo: "assets/photos/ingredient-butter.png", overlayPhoto: "assets/photos/ingredient-butter-cutout.png" }
    ]
  },
  {
    name: "Proteins",
    items: [
      { id: "smoked-salmon", name: "Smoked Salmon", price: 250, color: "#d97c68", photo: "assets/photos/ingredient-smoked-salmon.png", overlayPhoto: "assets/photos/ingredient-smoked-salmon-cutout.png" },
      { id: "grilled-chicken", name: "Grilled Chicken", price: 220, color: "#c08a5d", photo: "assets/photos/ingredient-grilled-chicken.png", overlayPhoto: "assets/photos/ingredient-grilled-chicken-cutout.png" },
      { id: "turkey", name: "Turkey", price: 190, color: "#d5b18b", photo: "assets/photos/ingredient-turkey.png", overlayPhoto: "assets/photos/ingredient-turkey-cutout.png" },
      { id: "egg", name: "Egg", price: 120, color: "#f2e0ad", photo: "assets/photos/ingredient-egg.png", overlayPhoto: "assets/photos/ingredient-egg-cutout.png" }
    ]
  },
  {
    name: "Vegetables",
    items: [
      { id: "avocado", name: "Avocado", price: 150, color: "#88a661", photo: "assets/photos/ingredient-avocado.png", overlayPhoto: "assets/photos/ingredient-avocado-cutout.png" },
      { id: "tomato", name: "Tomato", price: 50, color: "#d46e56", photo: "assets/photos/ingredient-tomato.png", overlayPhoto: "assets/photos/ingredient-tomato-cutout.png" },
      { id: "cucumber", name: "Cucumber", price: 50, color: "#87b69b", photo: "assets/photos/ingredient-cucumber.png", overlayPhoto: "assets/photos/ingredient-cucumber-cutout.png" },
      { id: "red-onion", name: "Red Onion", price: 40, color: "#b97985", photo: "assets/photos/ingredient-red-onion.png", overlayPhoto: "assets/photos/ingredient-red-onion-cutout.png" },
      { id: "rocket", name: "Rocket Salad", price: 60, color: "#638653", photo: "assets/photos/ingredient-rocket.png", overlayPhoto: "assets/photos/ingredient-rocket-cutout.png" }
    ]
  },
  {
    name: "Extras",
    items: [
      { id: "cheddar", name: "Cheddar Cheese", price: 80, color: "#dfa343", photo: "assets/photos/ingredient-cheddar.png", overlayPhoto: "assets/photos/ingredient-cheddar-cutout.png" },
      { id: "mozzarella", name: "Mozzarella", price: 80, color: "#eee5d1", photo: "assets/photos/ingredient-mozzarella.png", overlayPhoto: "assets/photos/ingredient-mozzarella-cutout.png" },
      { id: "jalapenos", name: "Jalapeños", price: 50, color: "#688e5d", photo: "assets/photos/ingredient-jalapenos.png", overlayPhoto: "assets/photos/ingredient-jalapenos-cutout.png" },
      { id: "seeds", name: "Seeds", price: 30, color: "#aa8659", photo: "assets/photos/ingredient-seeds.png", overlayPhoto: "assets/photos/ingredient-seeds-cutout.png" }
    ]
  }
];

const state = {
  baseId: null,
  ingredientIds: new Set(),
  basket: [],
  nextItemId: 1,
  currentBagelAdded: false,
  orderType: "pickup"
};

const baseOptions = document.querySelector("#base-options");
const ingredientGroupsElement = document.querySelector("#ingredient-groups");
const bagelPhotoFrame = document.querySelector("#bagel-photo-frame");
const bagelPhoto = document.querySelector("#bagel-photo");
const bagelFillingOverlay = document.querySelector("#bagel-filling-overlay");
const photoEmpty = document.querySelector("#photo-empty");
const previewMessage = document.querySelector("#preview-message");
const stageCaption = document.querySelector("#stage-caption");
const selectedFillingList = document.querySelector("#selected-filling-list");
const currentItems = document.querySelector("#current-items");
const currentTotal = document.querySelector("#current-total");
const addToBasketButton = document.querySelector("#add-to-basket");
const builderStatus = document.querySelector("#builder-status");
const buildAnotherButton = document.querySelector("#build-another");
const basketList = document.querySelector("#basket-list");
const basketTotal = document.querySelector("#basket-total");
const basketItemCount = document.querySelector("#basket-item-count");
const bagelCount = document.querySelector("#bagel-count");
const headerBasketCount = document.querySelector("#header-basket-count");
const orderOptions = document.querySelector("#order-options");
const orderMessage = document.querySelector("#order-message");
const pickupDetails = document.querySelector("#pickup-details");
const eatInDetails = document.querySelector("#eat-in-details");
const tableNumberInput = document.querySelector("#table-number");
const placeOrderButton = document.querySelector("#place-order");
const orderConfirmation = document.querySelector("#order-confirmation");

const allIngredients = ingredientGroups.flatMap((group) => group.items);
const money = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2
});

function formatPrice(cents) {
  return money.format(cents / 100);
}

function getSelectedBase() {
  return bagelBases.find((base) => base.id === state.baseId) || null;
}

function getSelectedIngredients() {
  return allIngredients.filter((ingredient) => state.ingredientIds.has(ingredient.id));
}

function getCurrentTotal() {
  const base = getSelectedBase();
  return (base ? base.price : 0) + getSelectedIngredients()
    .reduce((total, ingredient) => total + ingredient.price, 0);
}

// Rebuild the ingredient choices from one data list and expose each toggle state to assistive technology.
function renderIngredientChoices() {
  ingredientGroupsElement.replaceChildren();

  ingredientGroups.forEach((group) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "ingredient-group";

    const legend = document.createElement("legend");
    legend.textContent = group.name;
    fieldset.append(legend);

    const optionList = document.createElement("div");
    optionList.className = "ingredient-options";

    group.items.forEach((ingredient) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "ingredient-option";
      option.dataset.ingredientId = ingredient.id;
      option.setAttribute("aria-pressed", String(state.ingredientIds.has(ingredient.id)));
      option.disabled = !state.baseId;
      option.setAttribute(
        "aria-label",
        `${ingredient.name}, ${formatPrice(ingredient.price)}${state.ingredientIds.has(ingredient.id) ? ", selected" : ""}`
      );

      let indicator;
      if (ingredient.photo) {
        indicator = document.createElement("img");
        indicator.className = "ingredient-thumbnail";
        indicator.src = ingredient.photo;
        indicator.alt = "";
      } else {
        indicator = document.createElement("span");
        indicator.className = `ingredient-swatch food-${ingredient.id}`;
        indicator.setAttribute("aria-hidden", "true");
      }

      const name = document.createElement("span");
      name.className = "ingredient-option-name";
      name.textContent = ingredient.name;

      const price = document.createElement("span");
      price.className = "ingredient-option-price";
      price.textContent = formatPrice(ingredient.price);

      option.append(indicator, name, price);
      option.addEventListener("click", () => toggleIngredient(ingredient.id));
      optionList.append(option);
    });

    fieldset.append(optionList);
    ingredientGroupsElement.append(fieldset);
  });
}

function renderBaseOptions() {
  baseOptions.querySelectorAll("[data-base]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.base === state.baseId));
  });
}

function renderBagelPhoto() {
  const base = getSelectedBase();
  const ingredients = getSelectedIngredients();
  bagelPhotoFrame.hidden = !base;
  photoEmpty.hidden = Boolean(base);
  bagelFillingOverlay.hidden = !base;
  bagelFillingOverlay.replaceChildren();

  if (base) {
    if (bagelPhoto.getAttribute("src") !== base.photo) bagelPhoto.setAttribute("src", base.photo);
    bagelPhoto.alt = base.imageAlt;
    previewMessage.textContent = "Add fillings to the open bagel.";
    stageCaption.textContent = base.photoCaption || base.name;
  } else {
    bagelPhoto.removeAttribute("src");
    bagelPhoto.alt = "";
    previewMessage.textContent = "Choose a base to see its photo.";
    stageCaption.textContent = "Choose a base to begin";
  }

  if (base) {
    ingredients.forEach((ingredient, index) => {
      const overlayPhoto = ingredient.overlayPhoto || ingredient.photo;
      ["9%", "53%"].forEach((left) => {
        const layer = overlayPhoto
          ? document.createElement("img")
          : document.createElement("span");
        layer.className = overlayPhoto
          ? `bagel-filling-layer bagel-filling-photo${ingredient.id === "egg" ? ` bagel-filling-photo--egg${left === "53%" ? " bagel-filling-photo--egg-second" : ""}` : ""}`
          : `bagel-filling-layer food-${ingredient.id}`;
        if (overlayPhoto) {
          layer.src = overlayPhoto;
          layer.alt = "";
        } else {
          layer.style.setProperty("--filling-color", ingredient.color);
        }
        layer.style.left = left;
        layer.style.zIndex = String(index + 1);
        bagelFillingOverlay.append(layer);
      });
    });
  }

  selectedFillingList.replaceChildren();
  if (!ingredients.length) {
    const empty = document.createElement("li");
    empty.className = "empty-note";
    empty.textContent = "No fillings selected.";
    selectedFillingList.append(empty);
    return;
  }

  ingredients.forEach((ingredient) => {
    const item = document.createElement("li");
    item.className = "selected-filling-item";
    if (ingredient.photo) {
      const photo = document.createElement("img");
      photo.className = "selected-filling-photo";
      photo.src = ingredient.photo;
      photo.alt = "";
      item.append(photo);
    }

    const name = document.createElement("span");
    name.textContent = ingredient.name;
    item.append(name);
    selectedFillingList.append(item);
  });
}

// Build the live itemised price list, including controls to remove the base or a filling.
function renderCurrentOrder() {
  const base = getSelectedBase();
  currentItems.replaceChildren();

  if (!base) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = "Choose a base to see your bagel here.";
    currentItems.append(empty);
  } else {
    currentItems.append(createSummaryLine(base.name, base.price, "Remove bagel base", () => {
      const baseId = state.baseId;
      state.baseId = null;
      state.ingredientIds.clear();
      state.currentBagelAdded = false;
      builderStatus.textContent = "";
      renderAll();
      baseOptions.querySelector(`[data-base="${baseId}"]`).focus();
    }));

    getSelectedIngredients().forEach((ingredient) => {
      currentItems.append(createSummaryLine(ingredient.name, ingredient.price, `Remove ${ingredient.name}`, () => {
        state.ingredientIds.delete(ingredient.id);
        state.currentBagelAdded = false;
        builderStatus.textContent = "";
        renderAll();
        ingredientGroupsElement.querySelector(`[data-ingredient-id="${ingredient.id}"]`).focus();
      }));
    });
  }

  currentTotal.textContent = formatPrice(getCurrentTotal());
  addToBasketButton.disabled = !base || state.currentBagelAdded;
  addToBasketButton.setAttribute("aria-label", `Add custom bagel to cart, ${formatPrice(getCurrentTotal())}`);
  buildAnotherButton.hidden = state.basket.length === 0;
}

function createSummaryLine(name, price, removeLabel, onRemove) {
  const row = document.createElement("div");
  row.className = "summary-line";

  const label = document.createElement("span");
  label.textContent = name;

  const amount = document.createElement("strong");
  amount.textContent = formatPrice(price);

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "remove-line";
  remove.textContent = "×";
  remove.setAttribute("aria-label", removeLabel);
  remove.addEventListener("click", onRemove);

  row.append(label, amount, remove);
  return row;
}

function renderBasket() {
  orderConfirmation.textContent = "";
  basketList.replaceChildren();
  const count = state.basket.length;
  const total = state.basket.reduce((sum, item) => sum + item.price, 0);

  if (!count) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = "Your cart is waiting.";
    basketList.append(empty);
  } else {
    state.basket.forEach((item) => {
      const row = document.createElement("article");
      row.className = "basket-item";

      const itemName = item.displayName || `${item.baseName} ${item.number}`;
      const title = document.createElement("strong");
      title.className = "basket-item-name";
      title.textContent = itemName;

      const ingredients = document.createElement("span");
      ingredients.className = "basket-item-detail";
      ingredients.textContent = item.ingredientNames.length
        ? item.ingredientNames.join(", ")
        : "No extra fillings";

      const price = document.createElement("span");
      price.className = "basket-item-price";
      price.textContent = formatPrice(item.price);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove-line";
      remove.textContent = "×";
      remove.setAttribute("aria-label", `Remove ${itemName} from cart`);
      remove.addEventListener("click", () => {
        state.basket = state.basket.filter((basketItem) => basketItem.id !== item.id);
        if (state.basket.length === 0) state.currentBagelAdded = false;
        renderBasket();
        renderCurrentOrder();
        builderStatus.textContent = `${itemName} removed from your cart.`;
        basketList.focus();
      });

      row.append(title, ingredients, price, remove);
      basketList.append(row);
    });
  }

  basketTotal.textContent = formatPrice(total);
  basketItemCount.textContent = `${count} ${count === 1 ? "item" : "items"}`;
  bagelCount.textContent = `${count} ${count === 1 ? "bagel" : "bagels"}`;
  headerBasketCount.textContent = String(count);
  orderOptions.hidden = count === 0;
  buildAnotherButton.hidden = count === 0;
}

function renderAll() {
  renderBaseOptions();
  renderIngredientChoices();
  renderBagelPhoto();
  renderCurrentOrder();
  renderBasket();
  updateOrderMessage();
}

function selectBase(baseId) {
  state.baseId = baseId;
  state.currentBagelAdded = false;
  builderStatus.textContent = "";
  renderAll();
}

function addSignatureToBasket(signatureId, button) {
  const signature = signatureBagels[signatureId];
  if (!signature) throw new Error(`Unknown signature bagel: ${signatureId}`);

  const menuRow = button.closest(".menu-row");
  const nameElement = menuRow && menuRow.querySelector("h3");
  const statusElement = menuRow && menuRow.querySelector(".menu-add-status");
  const base = bagelBases.find((item) => item.id === signature.baseId);
  const price = Number(button.dataset.priceCents);
  if (!nameElement || !statusElement || !base || !Number.isSafeInteger(price) || price <= 0) {
    throw new Error(`Menu details are incomplete for signature bagel: ${signatureId}`);
  }

  const ingredientNames = signature.ingredientIds.map((ingredientId) => {
    const ingredient = allIngredients.find((item) => item.id === ingredientId);
    if (!ingredient) throw new Error(`Unknown ingredient in signature bagel: ${ingredientId}`);
    return ingredient.name;
  });
  const name = nameElement.textContent.trim();
  const number = state.nextItemId;

  state.basket.push({
    id: number,
    number,
    baseName: base.name,
    displayName: name,
    ingredientNames,
    price
  });
  state.nextItemId += 1;
  state.orderType = document.querySelector('input[name="order-type"]:checked').value;
  statusElement.textContent = `${name} added to your cart. Cart has ${state.basket.length} ${state.basket.length === 1 ? "item" : "items"}.`;
  renderBasket();
  renderCurrentOrder();
  updateOrderMessage();
}

// Ingredient clicks toggle selection, price, summary rows and the matching food layer together.
function toggleIngredient(ingredientId) {
  if (!state.baseId) return;
  const isSelected = state.ingredientIds.has(ingredientId);

  if (isSelected) {
    state.ingredientIds.delete(ingredientId);
  } else {
    state.ingredientIds.add(ingredientId);
  }

  state.currentBagelAdded = false;
  builderStatus.textContent = "";
  renderAll();

  ingredientGroupsElement.querySelector(`[data-ingredient-id="${ingredientId}"]`).focus();
}

// Adding saves an immutable snapshot in the in-memory basket and keeps the current design visible.
function addCurrentBagelToBasket() {
  const base = getSelectedBase();
  if (!base || state.currentBagelAdded) return;

  const ingredients = getSelectedIngredients();
  const number = state.nextItemId;
  state.basket.push({
    id: state.nextItemId,
    number,
    baseName: base.name,
    ingredientNames: ingredients.map((ingredient) => ingredient.name),
    price: getCurrentTotal()
  });
  state.nextItemId += 1;
  state.currentBagelAdded = true;
  state.orderType = document.querySelector('input[name="order-type"]:checked').value;
  builderStatus.textContent = `${base.name} added. Choose “Build another bagel” to start a new one.`;
  renderBasket();
  renderCurrentOrder();
  updateOrderMessage();
  builderStatus.focus();
}

function resetCurrentBagel() {
  state.baseId = null;
  state.ingredientIds.clear();
  state.currentBagelAdded = false;
  builderStatus.textContent = "";
  renderAll();
  const firstBaseOption = baseOptions.querySelector('[data-base="plain"]');
  firstBaseOption.focus();
  firstBaseOption.scrollIntoView({ behavior: "smooth", block: "center" });
}

function updateOrderMessage() {
  const selectedOrderType = document.querySelector('input[name="order-type"]:checked');
  if (selectedOrderType) state.orderType = selectedOrderType.value;

  const isPickup = state.orderType === "pickup";
  pickupDetails.hidden = !isPickup;
  eatInDetails.hidden = isPickup;
  placeOrderButton.textContent = isPickup ? "Confirm pickup order" : "Confirm eat-in order";
  orderMessage.textContent = isPickup
    ? "Pay at the counter when you collect. Usually ready in 15–20 minutes."
    : "Enter your table number and we’ll bring your order to you.";
  orderConfirmation.textContent = "";
}

function confirmOrder() {
  if (!state.basket.length) return;

  const total = state.basket.reduce((sum, item) => sum + item.price, 0);
  if (state.orderType === "pickup") {
    const payment = document.querySelector('input[name="pickup-payment"]:checked');
    if (!payment) throw new Error("Choose a payment method for your pickup order.");
    const paymentLabel = payment.value === "cash" ? "cash" : "card";
    orderConfirmation.textContent = `Pickup order noted for ${formatPrice(total)}. Pay by ${paymentLabel} at the counter when you collect. This is a demo; no order was sent.`;
    return;
  }

  if (!tableNumberInput.reportValidity()) return;
  orderConfirmation.textContent = `Eat-in order noted for table ${tableNumberInput.value}, total ${formatPrice(total)}. Your order will be brought to your table. This is a demo; no order was sent.`;
}

baseOptions.addEventListener("click", (event) => {
  const button = event.target.closest("[data-base]");
  if (button) selectBase(button.dataset.base);
});

document.querySelector(".menu-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-signature]");
  if (button) addSignatureToBasket(button.dataset.signature, button);
});

addToBasketButton.addEventListener("click", addCurrentBagelToBasket);
buildAnotherButton.addEventListener("click", resetCurrentBagel);
orderOptions.addEventListener("change", updateOrderMessage);
tableNumberInput.addEventListener("input", () => {
  orderConfirmation.textContent = "";
});
placeOrderButton.addEventListener("click", confirmOrder);
document.querySelector("#copyright-year").textContent = String(new Date().getFullYear());

// The mobile navigation closes after a link is chosen and supports Escape.
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    primaryNav.classList.remove("is-open");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    primaryNav.classList.remove("is-open");
    menuToggle.focus();
  }
});

renderAll();
