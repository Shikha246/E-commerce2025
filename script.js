// Add product to cart with image
function addToCart(name, price, img) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let item = cart.find(product => product.name === name);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ name, price, img, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(name + " added to cart!");
}

// Display cart items with images
function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cart-items");

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    updateCartCount();
    return;
  }

  let html = "";
  let total = 0;

  cart.forEach((item, index) => {
    html += `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p>$${item.price}</p>
          <input type="number" min="1" value="${item.quantity}" 
                 onchange="updateQuantity(${index}, this.value)">
          <button onclick="removeItem(${index})">Remove</button>
        </div>
      </div>
    `;
    total += item.price * item.quantity;
  });

  html += `<h3>Total: $${total}</h3>`;
  container.innerHTML = html;

  updateCartCount();
}

// Update item quantity
function updateQuantity(index, newQty) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (newQty <= 0) {
    removeItem(index);
    return;
  }
  cart[index].quantity = parseInt(newQty);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Remove item from cart
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Checkout
function checkout() {
  localStorage.removeItem("cart");
  updateCartCount();
  window.location.href = "checkout.html";
}

// Update cart count badge
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = cart.reduce((sum, item) => sum + item.quantity, 0);
  let badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = count;
  }
}

// Run on page load
window.onload = function() {
  displayCart();
  updateCartCount();
};
