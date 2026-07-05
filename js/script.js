const productContainer = document.getElementById("products");

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

fetch("https://dummyjson.com/products?limit=194")
  .then(res => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  })
  .then(data => {
    data.products.forEach(product => {
      const card = document.createElement("div");
      card.classList.add("card");

      const img = document.createElement("img");
      img.src = product.thumbnail;
      img.alt = escapeHTML(product.title);

      const title = document.createElement("h3");
      title.textContent = product.title;

      const price = document.createElement("p");
      price.textContent = `₹${product.price}`;

      const btn = document.createElement("button");
      btn.textContent = "View Details";
      btn.addEventListener("click", () => viewProduct(product.id));

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(price);
      card.appendChild(btn);
      productContainer.appendChild(card);
    });
  })
  .catch(err => {
    productContainer.textContent = "Failed to load products. Please try again later.";
    console.error("Fetch error:", err);
  });

function viewProduct(id) {
  const safeId = Number(id);
  if (!Number.isFinite(safeId) || safeId < 1) return;
  window.location.href = `product.html?id=${safeId}`;
}
