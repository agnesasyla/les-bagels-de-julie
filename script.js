// Prices are stored as integer cents to keep every total accurate.
const bagelBases = [
  { id: "plain", name: "Plain Bagel", price: 200, seedClass: "" },
  { id: "sesame", name: "Sesame Bagel", price: 230, seedClass: "seed-sesame" },
  { id: "poppy", name: "Poppy Seed Bagel", price: 230, seedClass: "seed-poppy" },
  { id: "whole-wheat", name: "Whole Wheat Bagel", price: 250, seedClass: "" },
  { id: "everything", name: "Everything Bagel", price: 270, seedClass: "seed-everything" }
];

const signatureBagels = {
  classic: { baseId: "plain", ingredientIds: ["cream-cheese", "cucumber"] },
  nordique: { baseId: "sesame", ingredientIds: ["herb-cream-cheese", "smoked-salmon", "red-onion", "rocket"] },
  avocat: { baseId: "whole-wheat", ingredientIds: ["avocado", "tomato", "mozzarella"] },
  poulet: { baseId: "everything", ingredientIds: ["grilled-chicken", "cheddar", "tomato"] }
};

const ingredientGroups = [
  {
    name: "Spreads",
    items: [
      { id: "cream-cheese", name: "Cream Cheese", price: 70, color: "#f2e8d8" },
      { id: "herb-cream-cheese", name: "Herb Cream Cheese", price: 90, color: "#a6b27f" },
      { id: "hummus", name: "Hummus", price: 80, color: "#c89b5c" },
      { id: "butter", name: "Butter", price: 40, color: "#f0d47e" }
    ]
  },
  {
    name: "Proteins",
    items: [
      { id: "smoked-salmon", name: "Smoked Salmon", price: 250, color: "#d97c68" },
      { id: "grilled-chicken", name: "Grilled Chicken", price: 220, color: "#c08a5d" },
      { id: "turkey", name: "Turkey", price: 190, color: "#d5b18b" },
      { id: "egg", name: "Egg", price: 120, color: "#f2e0ad" }
    ]
  },
  {
    name: "Vegetables",
    items: [
      { id: "avocado", name: "Avocado", price: 150, color: "#88a661" },
      { id: "tomato", name: "Tomato", price: 50, color: "#d46e56" },
      { id: "cucumber", name: "Cucumber", price: 50, color: "#87b69b" },
      { id: "red-onion", name: "Red Onion", price: 40, color: "#b97985" },
      { id: "rocket", name: "Rocket Salad", price: 60, color: "#638653" }
    ]
  },
  {
    name: "Extras",
    items: [
      { id: "cheddar", name: "Cheddar Cheese", price: 80, color: "#dfa343" },
      { id: "mozzarella", name: "Mozzarella", price: 80, color: "#eee5d1" },
      { id: "jalapenos", name: "Jalapeños", price: 50, color: "#688e5d" },
      { id: "seeds", name: "Seeds", price: 30, color: "#aa8659" }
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
const bagelIllustration = document.querySelector("#bagel-illustration");
const fillingStack = document.querySelector("#filling-stack");
const previewMessage = document.querySelector("#preview-message");
const stageCaption = document.querySelector("#stage-caption");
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

      const swatch = document.createElement("span");
      swatch.className = `ingredient-swatch food-${ingredient.id}`;
      swatch.setAttribute("aria-hidden", "true");

      const name = document.createElement("span");
      name.className = "ingredient-option-name";
      name.textContent = ingredient.name;

      const price = document.createElement("span");
      price.className = "ingredient-option-price";
      price.textContent = formatPrice(ingredient.price);

      option.append(swatch, name, price);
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

// Each selected ingredient gets its own food-shaped layer in the bagel illustration.
function renderBagelIllustration() {
  const base = getSelectedBase();
  bagelIllustration.classList.toggle("is-open", Boolean(base));
  bagelIllustration.classList.remove("seed-sesame", "seed-poppy", "seed-everything");
  if (base && base.seedClass) bagelIllustration.classList.add(base.seedClass);

  fillingStack.replaceChildren();
  getSelectedIngredients().forEach((ingredient) => {
    const layer = document.createElement("span");
    layer.className = `filling-layer food-${ingredient.id}`;
    layer.dataset.ingredientId = ingredient.id;
    layer.style.setProperty("--filling-color", ingredient.color);
    layer.setAttribute("title", ingredient.name);
    fillingStack.append(layer);
  });

  if (base) {
    previewMessage.textContent = "Now choose your fillings.";
    stageCaption.textContent = state.ingredientIds.size
      ? `${base.name} · ${state.ingredientIds.size} filling${state.ingredientIds.size === 1 ? "" : "s"}`
      : `${base.name} · ready for fillings`;
  } else {
    previewMessage.textContent = "Choose a base to get started.";
    stageCaption.textContent = "Choose a base to begin";
  }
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
  addToBasketButton.setAttribute("aria-label", `Add custom bagel to basket, ${formatPrice(getCurrentTotal())}`);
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
  basketList.replaceChildren();
  const count = state.basket.length;
  const total = state.basket.reduce((sum, item) => sum + item.price, 0);

  if (!count) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = "Your basket is waiting.";
    basketList.append(empty);
  } else {
    state.basket.forEach((item) => {
      const row = document.createElement("article");
      row.className = "basket-item";

      const title = document.createElement("strong");
      title.className = "basket-item-name";
      title.textContent = `${item.baseName} ${item.number}`;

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
      remove.setAttribute("aria-label", `Remove ${item.baseName} ${item.number} from basket`);
      remove.addEventListener("click", () => {
        state.basket = state.basket.filter((basketItem) => basketItem.id !== item.id);
        if (state.basket.length === 0) state.currentBagelAdded = false;
        renderBasket();
        renderCurrentOrder();
        builderStatus.textContent = `${item.baseName} removed from your basket.`;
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
  renderBagelIllustration();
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

function startFromSignature(presetId) {
  const preset = signatureBagels[presetId];
  if (!Object.prototype.hasOwnProperty.call(signatureBagels, presetId)) {
    throw new Error(`Unknown signature bagel preset: ${presetId}`);
  }

  state.baseId = preset.baseId;
  state.ingredientIds = new Set(preset.ingredientIds);
  state.currentBagelAdded = false;
  builderStatus.textContent = "";
  renderAll();
  document.querySelector("#customise").scrollIntoView({ behavior: "smooth", block: "start" });
  baseOptions.querySelector(`[data-base="${preset.baseId}"]`).focus();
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

  if (!isSelected) {
    const newLayer = fillingStack.querySelector(`[data-ingredient-id="${ingredientId}"]`);
    if (newLayer) {
      newLayer.classList.add("is-placing");
      window.setTimeout(() => newLayer.classList.remove("is-placing"), 380);
    }
  }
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

// Collection and eat-in choices only change the on-page guidance; nothing is submitted.
function updateOrderMessage() {
  const selectedOrderType = document.querySelector('input[name="order-type"]:checked');
  if (selectedOrderType) state.orderType = selectedOrderType.value;

  orderMessage.textContent = state.orderType === "pickup"
    ? "Ready for collection in approximately 15–20 minutes."
    : "Please choose an available table when you arrive.";
}

baseOptions.addEventListener("click", (event) => {
  const button = event.target.closest("[data-base]");
  if (button) selectBase(button.dataset.base);
});

document.querySelector(".menu-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-preset]");
  if (button) startFromSignature(button.dataset.preset);
});

addToBasketButton.addEventListener("click", addCurrentBagelToBasket);
buildAnotherButton.addEventListener("click", resetCurrentBagel);
orderOptions.addEventListener("change", updateOrderMessage);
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
