console.log("Script loaded");
const productContainer = document.getElementById("products");

fetch("https://dummyjson.com/products?limit=194")
  .then(res => res.json())
  .then(data => {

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

  });

function viewProduct(id){
   window.location.href = `product.html?id=${id}`;
}