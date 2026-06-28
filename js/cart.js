let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cart-items");

let total = 0;

cart.forEach(item => {

    total += item.price;

    cartContainer.innerHTML += `
      <div class="card">
        <img src="${item.thumbnail}" width="150">
        <h3>${item.title}</h3>
        <p>₹${item.price}</p>
      </div>
    `;
});

document.getElementById("total").innerText =
`Total Bill: ₹${total}`;