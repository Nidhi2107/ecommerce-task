function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function calculateTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

function renderCart(cart, cartContainer, totalElement) {
  let total = 0;

  cart.forEach(item => {
    total += item.price;

    cartContainer.innerHTML += `
      <div class="card">
        <img src="${item.thumbnail}" width="150">
        <h3>${item.title}</h3>
        <p>₹${item.price}</p>
      </div>
    `;
  });

  totalElement.innerText = `Total Bill: ₹${total}`;

  return total;
}

function initCart() {
  const cart = getCart();
  const cartContainer = document.getElementById("cart-items");
  const totalElement = document.getElementById("total");

  renderCart(cart, cartContainer, totalElement);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { getCart, calculateTotal, renderCart, initCart };
} else {
  initCart();
}
