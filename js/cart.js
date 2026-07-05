function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem("cart"));
    return Array.isArray(stored) ? stored : [];
  } catch (err) {
    console.error("Stored cart was corrupt and has been reset.", err);
    return [];
  }
}

let cart = readCart();

const cartContainer = document.getElementById("cart-items");
const totalContainer = document.getElementById("total");

let total = 0;

if (!cartContainer || !totalContainer) {
  console.error("Missing cart containers in the page.");
} else {
  cart.forEach(item => {

      const price = Number(item.price);
      if (Number.isFinite(price)) {
        total += price;
      }

      cartContainer.innerHTML += `
        <div class="card">
          <img src="${item.thumbnail}" width="150">
          <h3>${item.title}</h3>
          <p>₹${item.price}</p>
        </div>
      `;
  });

  totalContainer.innerText = `Total Bill: ₹${total}`;
}
