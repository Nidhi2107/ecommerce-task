const cart = getCart();

const cartContainer = document.getElementById("cart-items");

let total = 0;

cart.forEach(item => {
    total += item.price;
    cartContainer.appendChild(createProductCard(item));
});

document.getElementById("total").innerText =
`Total Bill: ${formatPrice(total)}`;
