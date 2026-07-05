const API_BASE = "https://dummyjson.com/products";

function fetchJSON(url) {
  return fetch(url).then(res => res.json());
}

function fetchProducts(limit = 194) {
  return fetchJSON(`${API_BASE}?limit=${limit}`);
}

function fetchProduct(id) {
  return fetchJSON(`${API_BASE}/${id}`);
}

function formatPrice(price) {
  return `₹${price}`;
}

function createProductCard(product, buttonHtml = "") {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <img src="${product.thumbnail}" alt="">
    <h3>${product.title}</h3>
    <p>${formatPrice(product.price)}</p>
    ${buttonHtml}
  `;
  return card;
}

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}
