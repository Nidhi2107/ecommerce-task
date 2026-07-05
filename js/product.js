const params = new URLSearchParams(window.location.search);
const rawId = params.get("id");
const id = Number(rawId);

if (!Number.isFinite(id) || id < 1) {
  document.getElementById("product-detail").textContent =
    "Invalid product ID.";
} else {
  fetch(`https://dummyjson.com/products/${id}`)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(product => {
      const container = document.getElementById("product-detail");

      const img = document.createElement("img");
      img.src = product.thumbnail;
      img.width = 300;
      img.alt = product.title;

      const title = document.createElement("h1");
      title.textContent = product.title;

      const desc = document.createElement("p");
      desc.textContent = product.description;

      const price = document.createElement("h2");
      price.textContent = `₹${product.price}`;

      const btn = document.createElement("button");
      btn.textContent = "Add To Cart";
      btn.addEventListener("click", () => addToCart());

      container.appendChild(img);
      container.appendChild(title);
      container.appendChild(desc);
      container.appendChild(price);
      container.appendChild(btn);

      window.currentProduct = {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail
      };
    })
    .catch(err => {
      document.getElementById("product-detail").textContent =
        "Failed to load product. Please try again later.";
      console.error("Fetch error:", err);
    });
}

function addToCart() {
  if (!window.currentProduct) return;

  let cart;
  try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    cart = [];
  }

  if (!Array.isArray(cart)) cart = [];

  cart.push(window.currentProduct);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to Cart");
}
