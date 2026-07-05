let cart;
try {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch {
  cart = [];
}

if (!Array.isArray(cart)) cart = [];

const cartContainer = document.getElementById("cart-items");
let total = 0;

cart.forEach(item => {
  const price = Number(item.price);
  if (!Number.isFinite(price)) return;

  total += price;

  const card = document.createElement("div");
  card.classList.add("card");

  const img = document.createElement("img");
  img.src = item.thumbnail;
  img.width = 150;
  img.alt = item.title || "";

  const title = document.createElement("h3");
  title.textContent = item.title;

  const priceEl = document.createElement("p");
  priceEl.textContent = `₹${price}`;

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(priceEl);
  cartContainer.appendChild(card);
});

document.getElementById("total").textContent = `Total Bill: ₹${total}`;
