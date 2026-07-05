function createProductCard(product) {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
        <img src="${product.thumbnail}" alt="">
        <h3>${product.title}</h3>
        <p>₹${product.price}</p>

        <button onclick="viewProduct(${product.id})">
            View Details
        </button>
      `;

  return card;
}

function renderProducts(products, container) {
  products.forEach(product => {
    container.appendChild(createProductCard(product));
  });
}

function fetchProducts() {
  return fetch("https://dummyjson.com/products?limit=194").then(res => res.json());
}

function viewProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

function initProducts() {
  console.log("Script loaded");

  const productContainer = document.getElementById("products");

  return fetchProducts().then(data => {
    renderProducts(data.products, productContainer);
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    createProductCard,
    renderProducts,
    fetchProducts,
    viewProduct,
    initProducts
  };
} else {
  initProducts();
}
