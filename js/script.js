console.log("Script loaded");
const productContainer = document.getElementById("products");

fetchProducts()
  .then(data => {
    data.products.forEach(product => {
      const buttonHtml = `
        <button onclick="viewProduct(${product.id})">
            View Details
        </button>
      `;
      productContainer.appendChild(createProductCard(product, buttonHtml));
    });
  });

function viewProduct(id){
   window.location.href = `product.html?id=${id}`;
}
