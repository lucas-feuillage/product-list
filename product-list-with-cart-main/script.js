
// PRODUCT DATA

const products = [
  {
    id: 1,
    name: "Waffle with Berries",
    category: "Waffle",
    price: 6.50,
    image: "./assets/images/image-waffle-desktop.jpg"
  },
  {
    id: 2,
    name: "Vanilla Bean Crème Brûlée",
    category: "Crème Brûlée",
    price: 7.00,
    image: "./assets/images/image-creme-brulee-desktop.jpg"
  },
  {
    id: 3,
    name: "Macaron Mix of Five",
    category: "Macaron",
    price: 8.00,
    image: "./assets/images/image-macaron-desktop.jpg"
  },
  {
    id: 4,
    name: "Classic Tiramisu",
    category: "Tiramisu",
    price: 5.50,
    image: "./assets/images/image-tiramisu-desktop.jpg"
  },
  {
    id: 5,
    name: "Pistachio Baklava",
    category: "Baklava",
    price: 4.00,
    image: "./assets/images/image-baklava-desktop.jpg"
  },
  {
    id: 6,
    name: "Lemon Meringue Pie",
    category: "Pie",
    price: 5.00,
    image: "./assets/images/image-meringue-desktop.jpg"
  },
  {
    id: 7,
    name: "Red Velvet Cake",
    category: "Cake",
    price: 4.50,
    image: "./assets/images/image-cake-desktop.jpg"
  },
  {
    id: 8,
    name: "Salted Caramel Brownie",
    category: "Brownie",
    price: 4.50,
    image: "./assets/images/image-brownie-desktop.jpg"
  },
  {
    id: 9,
    name: "Vanilla Panna Cotta",
    category: "Panna Cotta",
    price: 6.50,
    image: "./assets/images/image-panna-cotta-desktop.jpg"
  }
];

// CART

let cart = [];

// HTML ELEMENTS

const productsGrid = document.getElementById("productsGrid");
const cartContent = document.getElementById("cartContent");
const cartCount = document.getElementById("cartCount");

const orderModal = document.getElementById("orderModal");
const orderSummary = document.getElementById("orderSummary");
const newOrderBtn = document.getElementById("newOrderBtn");

// FORMAT PRICE

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

// DISPLAY PRODUCTS

function displayProducts() {

  productsGrid.innerHTML = products.map(product => {

    const cartItem = cart.find(item => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    return `
      <article class="product-card ${quantity > 0 ? "selected" : ""}">

        <div class="product-image-container">

          <img
            src="${product.image}"
            alt="${product.name}"
            class="product-image"
          >

          <button
            class="add-to-cart"
            data-action="add"
            data-id="${product.id}"
            aria-label="Add ${product.name} to cart"
          >
            <img
              src="./assets/images/icon-add-to-cart.svg"
              alt=""
            >
            Add to Cart
          </button>

          <div class="quantity-control">

            <button
              data-action="decrease"
              data-id="${product.id}"
              aria-label="Decrease ${product.name} quantity"
            >−</button>

            <span class="quantity">${quantity}</span>

            <button
              data-action="increase"
              data-id="${product.id}"
              aria-label="Increase ${product.name} quantity"
            >+</button>

          </div>

        </div>

        <p class="product-category">${product.category}</p>

        <h2 class="product-name">${product.name}</h2>

        <p class="product-price">
          ${formatPrice(product.price)}
        </p>

      </article>
    `;

  }).join("");

}

// ADD PRODUCT

function addToCart(id) {

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {

    const product = products.find(item => item.id === id);

    cart.push({
      ...product,
      quantity: 1
    });

  }

  updateCart();

}

// INCREASE QUANTITY

function increaseQuantity(id) {

  const item = cart.find(item => item.id === id);

  if (item) {
    item.quantity++;
  }

  updateCart();

}

// DECREASE QUANTITY

function decreaseQuantity(id) {

  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity--;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();

}

// REMOVE PRODUCT

function removeFromCart(id) {

  cart = cart.filter(item => item.id !== id);

  updateCart();

}

// CART TOTAL QUANTITY

function getCartCount() {

  return cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

}

// CART TOTAL PRICE

function getCartTotal() {

  return cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

}

// DISPLAY CART

function displayCart() {

  cartCount.textContent = getCartCount();

  if (cart.length === 0) {

    cartContent.innerHTML = `
      <div class="empty-cart">

        <img
          src="./assets/images/illustration-empty-cart.svg"
          alt=""
        >

        <p>Your added items will appear here</p>

      </div>
    `;

    return;
  }

  const cartItems = cart.map(item => {

    return `
      <div class="cart-item">

        <div class="cart-item-info">

          <p class="cart-item-name">${item.name}</p>

          <div class="cart-item-details">

            <span class="cart-item-quantity">
              ${item.quantity}x
            </span>

            <span class="cart-item-price">
              @ ${formatPrice(item.price)}
            </span>

            <span class="cart-item-total">
              ${formatPrice(item.price * item.quantity)}
            </span>

          </div>

        </div>

        <button
          class="remove-item"
          data-action="remove"
          data-id="${item.id}"
          aria-label="Remove ${item.name} from cart"
        >×</button>

      </div>
    `;

  }).join("");

  cartContent.innerHTML = `

    <div class="cart-items">
      ${cartItems}
    </div>

    <div class="cart-total">

      <span>Order Total</span>

      <strong>${formatPrice(getCartTotal())}</strong>

    </div>

    <div class="delivery-message">
      <span>🌳</span>
      This is a <strong>carbon-neutral</strong> delivery
    </div>

    <button class="confirm-btn" id="confirmOrder">
      Confirm Order
    </button>

  `;

}

// UPDATE EVERYTHING

function updateCart() {

  displayProducts();
  displayCart();

}

// HANDLE PRODUCT BUTTONS

productsGrid.addEventListener("click", event => {

  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "add") {
    addToCart(id);
  }

  if (action === "increase") {
    increaseQuantity(id);
  }

  if (action === "decrease") {
    decreaseQuantity(id);
  }

});

// HANDLE CART BUTTONS

cartContent.addEventListener("click", event => {

  const button = event.target.closest("button");

  if (!button) return;

  if (button.dataset.action === "remove") {

    removeFromCart(Number(button.dataset.id));

    return;
  }

  if (button.id === "confirmOrder") {
    confirmOrder();
  }

});

// CONFIRM ORDER

function confirmOrder() {

  if (cart.length === 0) return;

  const summary = cart.map(item => {

    return `
      <div class="order-item">

        <img src="${item.image}" alt="">

        <div class="order-item-info">

          <h3>${item.name}</h3>

          <p>
            <strong>${item.quantity}x</strong>
            @ ${formatPrice(item.price)}
          </p>

        </div>

        <strong class="order-item-total">
          ${formatPrice(item.price * item.quantity)}
        </strong>

      </div>
    `;

  }).join("");

  orderSummary.innerHTML = `

    <div class="order-summary">

      ${summary}

      <div class="order-final-total">

        <span>Order Total</span>

        <strong>${formatPrice(getCartTotal())}</strong>

      </div>

    </div>

  `;

  orderModal.hidden = false;
  document.body.style.overflow = "hidden";

  newOrderBtn.focus();

}

// START NEW ORDER

newOrderBtn.addEventListener("click", () => {

  cart = [];

  updateCart();

  orderModal.hidden = true;

  document.body.style.overflow = "";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

// CLOSE MODAL WITH ESCAPE

document.addEventListener("keydown", event => {

  if (event.key === "Escape" && !orderModal.hidden) {
    // The order must be completed using Start New Order.
    event.preventDefault();
  }

});

// INITIALIZE

displayProducts();
displayCart();
