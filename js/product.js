const params = new URLSearchParams(window.location.search);

const id = params.get("id");

fetchProduct(id)
  .then(product => {

    document.getElementById("product-detail").innerHTML = `
      <img src="${product.thumbnail}" width="300">
      <h1>${product.title}</h1>
      <p>${product.description}</p>
      <h2>${formatPrice(product.price)}</h2>

      <button onclick="addToCart()">
         Add To Cart
      </button>
    `;

    window.currentProduct = product;
  });

function addToCart(){
   const cart = getCart();
   cart.push(window.currentProduct);
   saveCart(cart);
   alert("Added to Cart");
}
