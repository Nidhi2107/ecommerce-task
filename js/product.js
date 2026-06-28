const params = new URLSearchParams(window.location.search);

const id = params.get("id");

fetch(`https://dummyjson.com/products/${id}`)
  .then(res => res.json())
  .then(product => {

    document.getElementById("product-detail").innerHTML = `
      <img src="${product.thumbnail}" width="300">
      <h1>${product.title}</h1>
      <p>${product.description}</p>
      <h2>₹${product.price}</h2>

      <button onclick="addToCart()">
         Add To Cart
      </button>
    `;

    window.currentProduct = product;
  });

function addToCart(){

   let cart = JSON.parse(localStorage.getItem("cart")) || [];

   cart.push(window.currentProduct);

   localStorage.setItem("cart", JSON.stringify(cart));

   alert("Added to Cart");
}