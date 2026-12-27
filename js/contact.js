// =========================================
// North Star Bakery - Contact form
// 1. Validates the form before it submits
// 2. Remembers name and email (localStorage)
// 3. Pre-fills the order with saved favorites
// =========================================

const form = document.getElementById("contact-form");
const CONTACT_KEY = "northStarContact";
const FAVORITES_KEY = "northStarFavorites";

// Names of saved favorites, used to pre-fill the order box
const favoriteNames = {
  "sourdough": "Signature Sourdough",
  "rye": "Seeded Rye Loaf",
  "croissant": "Butter Croissant",
  "cinnamon-roll": "Cinnamon Roll",
  "sticky-bun": "Maple Pecan Sticky Bun",
  "fruit-tart": "Seasonal Fruit Tart",
  "layer-cake": "Chocolate Layer Cake",
  "cupcakes": "Vanilla Cupcakes (6)"
};

// ---------- Error helpers ----------
function showError(fieldId, message) {
  const errorBox = document.getElementById(fieldId + "-error");
  errorBox.textContent = message;

  const field = document.getElementById(fieldId);
  if (field) {
    field.classList.add("invalid");
    field.setAttribute("aria-invalid", "true");
  }
}

function clearError(fieldId) {
  const errorBox = document.getElementById(fieldId + "-error");
  errorBox.textContent = "";

  const field = document.getElementById(fieldId);
  if (field) {
    field.classList.remove("invalid");
    field.removeAttribute("aria-invalid");
  }
}

// ---------- Individual checks ----------
function validateName() {
  const name = document.getElementById("name").value.trim();
  if (name === "") {
    showError("name", "Please enter your name.");
    return false;
  }
  if (name.length < 2) {
    showError("name", "Your name needs at least 2 characters.");
    return false;
  }
  clearError("name");
  return true;
}

function validateEmail() {
  const email = document.getElementById("email").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    showError("email", "Please enter your email.");
    return false;
  }
  if (!emailPattern.test(email)) {
    showError("email", "That email doesn't look right. Try something like name@example.com.");
    return false;
  }
  clearError("email");
  return true;
}

function validateRequestType() {
  const picked = document.querySelector('input[name="request-type"]:checked');
  if (!picked) {
    showError("request-type", "Please choose Pre-order or General question.");
    return false;
  }
  clearError("request-type");
  return true;
}

function validatePickupDate() {
  const picked = document.querySelector('input[name="request-type"]:checked');
  const date = document.getElementById("pickup-date").value;

  if (picked && picked.value === "pre-order" && date === "") {
    showError("pickup-date", "Pre-orders need a pickup date.");
    return false;
  }
  clearError("pickup-date");
  return true;
}

function validateItemDetails() {
  const details = document.getElementById("item-details").value.trim();
  if (details.length < 10) {
    showError("item-details", "Please add a little more detail (at least 10 characters).");
    return false;
  }
  if (details.length > 500) {
    showError("item-details", "Please keep this under 500 characters.");
    return false;
  }
  clearError("item-details");
  return true;
}

// All checks, in order. Runs every check so every error shows at once.
const validators = [validateName, validateEmail, validateRequestType, validatePickupDate, validateItemDetails];

function validateForm() {
  let allValid = true;
  validators.forEach(function (check) {
    if (!check()) {
      allValid = false;
    }
  });
  return allValid;
}

// ---------- Storage ----------
function saveContactInfo() {
  const remember = document.getElementById("remember-me").checked;

  if (remember) {
    const contact = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim()
    };
    localStorage.setItem(CONTACT_KEY, JSON.stringify(contact));
  } else {
    localStorage.removeItem(CONTACT_KEY);
  }
}

function loadContactInfo() {
  const saved = localStorage.getItem(CONTACT_KEY);
  if (!saved) return;

  const contact = JSON.parse(saved);
  document.getElementById("name").value = contact.name;
  document.getElementById("email").value = contact.email;
  document.getElementById("remember-me").checked = true;
}

function prefillFavorites() {
  const saved = localStorage.getItem(FAVORITES_KEY);
  const details = document.getElementById("item-details");
  if (!saved || details.value.trim() !== "") return;

  const names = JSON.parse(saved)
    .map(function (id) { return favoriteNames[id]; })
    .filter(Boolean);

  if (names.length > 0) {
    details.value = "I'd like to pre-order: " + names.join(", ") + ".";
    document.getElementById("preorder").checked = true;
  }
}

// ---------- Events ----------
function handleSubmit(event) {
  event.preventDefault();
  const success = document.getElementById("form-success");
  success.textContent = "";

  if (!validateForm()) {
    const firstError = form.querySelector(".invalid, [aria-invalid='true']");
    if (firstError) firstError.focus();
    return;
  }

  saveContactInfo();
  const name = document.getElementById("name").value.trim();
  success.textContent = "Thanks, " + name + "! We got your request and will reply within one business day.";
}

function setUpLiveChecks() {
  document.getElementById("name").addEventListener("blur", validateName);
  document.getElementById("email").addEventListener("blur", validateEmail);
  document.getElementById("item-details").addEventListener("blur", validateItemDetails);
  document.getElementById("pickup-date").addEventListener("change", validatePickupDate);

  document.querySelectorAll('input[name="request-type"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      validateRequestType();
      validatePickupDate();
    });
  });
}

function init() {
  loadContactInfo();
  prefillFavorites();
  setUpLiveChecks();
  form.addEventListener("submit", handleSubmit);
}

init();
