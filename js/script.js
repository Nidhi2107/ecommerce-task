console.log("Script loaded");
const productContainer = document.getElementById("products");

function showError(message) {
  if (productContainer) {
    productContainer.innerHTML = `<p class="error">${message}</p>`;
  }
  console.error(message);
}

if (!productContainer) {
  console.error('Missing "products" container in the page.');
} else {
  fetch("https://dummyjson.com/products?limit=194")
    .then(res => {
      if (!res.ok) {
        throw new Error(`Failed to load products (HTTP ${res.status})`);
      }
      return res.json();
    })
    .then(data => {
      if (!data || !Array.isArray(data.products)) {
        throw new Error("Unexpected response while loading products.");
      }

      data.products.forEach(product => {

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

        productContainer.appendChild(card);
      });
    })
    .catch(err => {
      showError("Could not load products. Please try again later.");
      console.error(err);
    });
}

function viewProduct(id){
   window.location.href = `product.html?id=${id}`;
}
