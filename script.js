const products = [
  { name: "Waffle with Berries", category: "Waffle", price: 6.5, image: "assets/images/image-waffle-desktop.jpg" },
  { name: "Vanilla Bean Crème Brûlée", category: "Crème Brûlée", price: 7.0, image: "assets/images/image-creme-brulee-desktop.jpg" },
  { name: "Macaron Mix of Five", category: "Macaron", price: 8.0, image: "assets/images/image-macaron-desktop.jpg" },
  { name: "Classic Tiramisu", category: "Tiramisu", price: 5.5, image: "assets/images/image-tiramisu-desktop.jpg" },
  { name: "Pistachio Baklava", category: "Baklava", price: 4.0, image: "assets/images/image-baklava-desktop.jpg" },
  { name: "Lemon Meringue Pie", category: "Pie", price: 5.0, image: "assets/images/image-meringue-desktop.jpg" },
  { name: "Red Velvet Cake", category: "Cake", price: 4.5, image: "assets/images/image-cake-desktop.jpg" },
  { name: "Salted Caramel Brownie", category: "Brownie", price: 4.5, image: "assets/images/image-brownie-desktop.jpg" },
  { name: "Vanilla Panna Cotta", category: "Panna Cotta", price: 6.5, image: "assets/images/image-panna-cotta-desktop.jpg" },
];

const productList = document.querySelector(".product-list");
const cartItemsContainer = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const emptyCart = document.querySelector(".empty-cart");
const cartFooter = document.querySelector(".cart-footer");
const totalDisplay = document.querySelector(".cart-total span");
const modal = document.querySelector(".modal");
const summaryContainer = document.querySelector(".summary-items");
const summaryTotal = document.querySelector(".summary-total span");
const newOrderBtn = document.querySelector(".new-order");
const clearCartBtn = document.querySelector(".clear-cart");
const checkoutBtn = document.querySelector(".checkout-btn");
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const userCartKey = currentUser ? `cart_${currentUser.email}` : "cart_guest";
let cart = JSON.parse(localStorage.getItem(userCartKey)) || [];


function renderProducts() {
  productList.innerHTML = "";
  products.forEach((product, i) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
  <div class="image-wrapper">
    <img src="${product.image}" alt="${product.name}">
    <button class="add-btn" data-index="${i}">
      <img src="assets/images/icon-add-to-cart.svg" alt="cart icon">
      Add to Cart
    </button>
  </div>
  <div class="product-info">
    <p>${product.category}</p>
    <h3>${product.name}</h3>
    <p class="price">$${product.price.toFixed(2)}</p>
  </div>
`;


    productList.appendChild(card);
  });
}
renderProducts();
updateCart();


function updateCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement("li");
    li.classList.add("cart-item");
    li.innerHTML = `
      <div class="cart-item-left">
        <p>${item.name} x${item.quantity}</p>
        <p>$${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <button class="remove-item" data-name="${item.name}" aria-label="Remove item">&times;</button>
    `;
    cartItemsContainer.appendChild(li);
  });

  cartCount.textContent = cart.reduce((a, b) => a + b.quantity, 0);
  totalDisplay.textContent = `$${total.toFixed(2)}`;

  if (cart.length > 0) {
    emptyCart.classList.add("hidden");
    cartItemsContainer.classList.remove("hidden");
    cartFooter.classList.remove("hidden");
  } else {
    emptyCart.classList.remove("hidden");
    cartItemsContainer.classList.add("hidden");
    cartFooter.classList.add("hidden");
  }

  updateCardButtons();
  localStorage.setItem(userCartKey, JSON.stringify(cart));
}


function updateCardButtons() {
  document.querySelectorAll(".product-card").forEach((card, i) => {
    const product = products[i];
    const inCart = cart.find(c => c.name === product.name);

    const imageWrapper = card.querySelector(".image-wrapper");
    const existingButton = imageWrapper.querySelector(".add-btn, .quantity-controls");
    if (existingButton) existingButton.remove();

    if (inCart) {
      const controls = document.createElement("div");
      controls.classList.add("quantity-controls");
      controls.innerHTML = `
        <button class="minus" data-name="${product.name}">-</button>
        <span>${inCart.quantity}</span>
        <button class="plus" data-name="${product.name}">+</button>
      `;
      imageWrapper.appendChild(controls);
    } else {
      const addBtn = document.createElement("button");
      addBtn.classList.add("add-btn");
      addBtn.dataset.index = i;
      addBtn.innerHTML = `<img src="assets/images/icon-add-to-cart.svg" alt="cart icon"> Add to Cart`;
      imageWrapper.appendChild(addBtn);
    }
  });
}


productList.addEventListener("click", e => {
  if (e.target.closest(".add-btn")) {
    const index = e.target.closest(".add-btn").dataset.index;
    const product = products[index];
    const existing = cart.find(i => i.name === product.name);
    if (existing) existing.quantity++;
    else cart.push({ ...product, quantity: 1 });
    updateCart();
  }

  if (e.target.closest(".plus")) {
    const name = e.target.closest(".plus").dataset.name;
    const item = cart.find(i => i.name === name);
    item.quantity++;
    updateCart();
  }

  if (e.target.closest(".minus")) {
    const name = e.target.closest(".minus").dataset.name;
    const item = cart.find(i => i.name === name);
    item.quantity--;
    if (item.quantity <= 0) cart = cart.filter(i => i.name !== name);
    updateCart();
  }
});

cartItemsContainer.addEventListener("click", e => {
  if (e.target.classList.contains("remove-item")) {
    const name = e.target.dataset.name;
    cart = cart.filter(i => i.name !== name);
    updateCart();
  }
});


clearCartBtn.addEventListener("click", () => {
  cart = [];
  updateCart();
});

checkoutBtn.addEventListener("click", () => {
  summaryContainer.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement("li");
    li.classList.add("summary-item");
    li.innerHTML = `
      <div class="summary-left">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <p>${item.name}</p>
          <small>${item.quantity}x $${item.price.toFixed(2)}</small>
        </div>
      </div>
      <p>$${(item.price * item.quantity).toFixed(2)}</p>
    `;
    summaryContainer.appendChild(li);
  });
  summaryTotal.textContent = `$${total.toFixed(2)}`;
  modal.classList.remove("hidden");
});

newOrderBtn.addEventListener("click", () => {
  cart = [];
  updateCart();
  modal.classList.add("hidden");
});