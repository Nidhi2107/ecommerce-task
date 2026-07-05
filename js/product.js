function getProductId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

function fetchProduct(id) {
  return fetch(`https://dummyjson.com/products/${id}`).then(res => res.json());
}

function renderProduct(product, container) {
  container.innerHTML = `
      <img src="${product.thumbnail}" width="300">
      <h1>${product.title}</h1>
      <p>${product.description}</p>
      <h2>₹${product.price}</h2>

      <button onclick="addToCart()">
         Add To Cart
      </button>
    `;

  window.currentProduct = product;
}

function addToCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(window.currentProduct);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to Cart");
}

function initProduct() {
  const id = getProductId();

  return fetchProduct(id).then(product => {
    renderProduct(product, document.getElementById("product-detail"));
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    getProductId,
    fetchProduct,
    renderProduct,
    addToCart,
    initProduct
  };
} else {
  initProduct();
}
