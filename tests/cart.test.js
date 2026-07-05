const { getCart, calculateTotal, renderCart, initCart } = require("../js/cart");

describe("cart module", () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = "";
    jest.restoreAllMocks();
  });

  describe("getCart", () => {
    test("returns an empty array when nothing is stored", () => {
      expect(getCart()).toEqual([]);
    });

    test("returns the parsed cart from localStorage", () => {
      const cart = [{ title: "A", price: 10 }];
      localStorage.setItem("cart", JSON.stringify(cart));
      expect(getCart()).toEqual(cart);
    });
  });

  describe("calculateTotal", () => {
    test("returns 0 for an empty cart", () => {
      expect(calculateTotal([])).toBe(0);
    });

    test("sums the price of all items", () => {
      const cart = [{ price: 10 }, { price: 5.5 }, { price: 4 }];
      expect(calculateTotal(cart)).toBe(19.5);
    });
  });

  describe("renderCart", () => {
    test("renders each item and displays the total", () => {
      const cart = [
        { title: "Phone", price: 100, thumbnail: "phone.jpg" },
        { title: "Case", price: 20, thumbnail: "case.jpg" }
      ];
      const cartContainer = document.createElement("div");
      const totalElement = document.createElement("h2");

      const total = renderCart(cart, cartContainer, totalElement);

      expect(total).toBe(120);
      expect(totalElement.innerText).toBe("Total Bill: ₹120");
      expect(cartContainer.querySelectorAll(".card")).toHaveLength(2);
      expect(cartContainer.innerHTML).toContain("Phone");
      expect(cartContainer.innerHTML).toContain("case.jpg");
    });

    test("renders nothing and shows a zero total for an empty cart", () => {
      const cartContainer = document.createElement("div");
      const totalElement = document.createElement("h2");

      const total = renderCart([], cartContainer, totalElement);

      expect(total).toBe(0);
      expect(totalElement.innerText).toBe("Total Bill: ₹0");
      expect(cartContainer.querySelectorAll(".card")).toHaveLength(0);
    });
  });

  describe("initCart", () => {
    test("reads the stored cart and renders it into the DOM", () => {
      document.body.innerHTML = `
        <div id="cart-items"></div>
        <h2 id="total"></h2>
      `;
      localStorage.setItem(
        "cart",
        JSON.stringify([{ title: "Book", price: 15, thumbnail: "book.jpg" }])
      );

      initCart();

      expect(document.getElementById("total").innerText).toBe("Total Bill: ₹15");
      expect(
        document.getElementById("cart-items").querySelectorAll(".card")
      ).toHaveLength(1);
    });
  });
});
