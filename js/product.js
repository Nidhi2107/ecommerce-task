const params = new URLSearchParams(window.location.search);

const id = params.get("id");

const detailContainer = document.getElementById("product-detail");

function showError(message) {
  if (detailContainer) {
    detailContainer.innerHTML = `<p class="error">${message}</p>`;
  }
  console.error(message);
}

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem("cart"));
    return Array.isArray(stored) ? stored : [];
  } catch (err) {
    console.error("Stored cart was corrupt and has been reset.", err);
    return [];
  }
}

if (!detailContainer) {
  console.error('Missing "product-detail" container in the page.');
} else if (!id) {
  showError("No product selected.");
} else {
  fetch(`https://dummyjson.com/products/${id}`)
    .then(res => {
      if (!res.ok) {
        throw new Error(`Failed to load product (HTTP ${res.status})`);
      }
      return res.json();
    })
    .then(product => {
      if (!product || !product.id) {
        throw new Error("Product not found.");
      }

      detailContainer.innerHTML = `
        <img src="${product.thumbnail}" width="300">
        <h1>${product.title}</h1>
        <p>${product.description}</p>
        <h2>₹${product.price}</h2>

        <button onclick="addToCart()">
           Add To Cart
        </button>
      `;

      window.currentProduct = product;
    })
    .catch(err => {
      showError("Could not load this product. Please try again later.");
      console.error(err);
    });
}

function addToCart(){

   if (!window.currentProduct) {
     alert("Product is not ready yet. Please wait for it to load.");
     return;
   }

   const cart = readCart();

   cart.push(window.currentProduct);

   try {
     localStorage.setItem("cart", JSON.stringify(cart));
     alert("Added to Cart");
   } catch (err) {
     console.error("Failed to save cart.", err);
     alert("Sorry, we couldn't add this item to your cart.");
   }
}
