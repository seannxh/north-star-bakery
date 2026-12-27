// =========================================
// North Star Bakery - Favorites list
// Lets users save products they like.
// Favorites are kept in localStorage so they
// stay after a refresh and carry over to the
// pre-order form on the Contact page.
// =========================================

// Product data (array of objects)
const products = [
  { id: "sourdough", name: "Signature Sourdough", category: "Bread", price: "$9" },
  { id: "rye", name: "Seeded Rye Loaf", category: "Bread", price: "$7" },
  { id: "croissant", name: "Butter Croissant", category: "Pastry", price: "$3.50" },
  { id: "cinnamon-roll", name: "Cinnamon Roll", category: "Pastry", price: "$4" },
  { id: "sticky-bun", name: "Maple Pecan Sticky Bun", category: "Pastry", price: "$4.50" },
  { id: "fruit-tart", name: "Seasonal Fruit Tart", category: "Pastry", price: "$6" },
  { id: "layer-cake", name: "Chocolate Layer Cake", category: "Cake", price: "$35" },
  { id: "cupcakes", name: "Vanilla Cupcakes (6)", category: "Cake", price: "$18" }
];

const STORAGE_KEY = "northStarFavorites";

// Starts empty, then gets filled from localStorage
let favorites = [];
let currentCategory = "all";

// ---------- Storage ----------
function loadFavorites() {
  const saved = localStorage.getItem(STORAGE_KEY);
  favorites = saved ? JSON.parse(saved) : [];
}

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

// ---------- Helpers ----------
function isFavorite(productId) {
  return favorites.includes(productId);
}

function findProduct(productId) {
  return products.find(function (product) {
    return product.id === productId;
  });
}

// ---------- Actions ----------
function toggleFavorite(productId) {
  if (isFavorite(productId)) {
    favorites = favorites.filter(function (id) {
      return id !== productId;
    });
  } else {
    favorites.push(productId);
  }
  saveFavorites();
  renderProducts();
  renderFavorites();
}

function clearFavorites() {
  favorites = [];
  saveFavorites();
  renderProducts();
  renderFavorites();
}

function setCategory(category) {
  currentCategory = category;

  document.querySelectorAll(".filter-btn").forEach(function (button) {
    button.classList.toggle("active", button.dataset.category === category);
  });

  renderProducts();
}

// ---------- Rendering ----------
function renderProducts() {
  const list = document.getElementById("product-list");
  list.innerHTML = "";

  const visibleProducts = products.filter(function (product) {
    return currentCategory === "all" || product.category === currentCategory;
  });

  visibleProducts.forEach(function (product) {
    const saved = isFavorite(product.id);

    const item = document.createElement("li");
    item.className = "product-item";

    const info = document.createElement("div");
    info.innerHTML =
      "<strong>" + product.name + "</strong><br>" +
      "<span>" + product.category + " · " + product.price + "</span>";

    const button = document.createElement("button");
    button.type = "button";
    button.className = saved ? "heart-btn saved" : "heart-btn";
    button.textContent = saved ? "♥ Saved" : "♡ Save";
    button.setAttribute("aria-pressed", saved);
    button.setAttribute("aria-label", (saved ? "Remove " : "Save ") + product.name);
    button.addEventListener("click", function () {
      toggleFavorite(product.id);
    });

    item.appendChild(info);
    item.appendChild(button);
    list.appendChild(item);
  });
}

function renderFavorites() {
  const list = document.getElementById("favorites-list");
  const emptyMessage = document.getElementById("favorites-empty");
  const actions = document.querySelector(".favorites-actions");

  list.innerHTML = "";
  document.getElementById("favorites-count").textContent = favorites.length;

  favorites.forEach(function (productId) {
    const product = findProduct(productId);
    if (!product) return;

    const item = document.createElement("li");
    item.textContent = product.name + " (" + product.price + ")";
    list.appendChild(item);
  });

  const hasFavorites = favorites.length > 0;
  emptyMessage.hidden = hasFavorites;
  actions.hidden = !hasFavorites;
}

// ---------- Start ----------
function init() {
  loadFavorites();
  renderProducts();
  renderFavorites();

  document.querySelectorAll(".filter-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      setCategory(button.dataset.category);
    });
  });

  document.getElementById("clear-favorites").addEventListener("click", clearFavorites);
}

init();
