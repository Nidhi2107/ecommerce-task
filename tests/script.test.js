const {
  createProductCard,
  renderProducts,
  fetchProducts,
  viewProduct,
  initProducts
} = require("../js/script");

describe("script (product listing) module", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
    jest.restoreAllMocks();
  });

  describe("createProductCard", () => {
    test("builds a card element with product details", () => {
      const product = {
        id: 1,
        title: "Shoes",
        price: 50,
        thumbnail: "shoes.jpg"
      };

      const card = createProductCard(product);

      expect(card.tagName).toBe("DIV");
      expect(card.classList.contains("card")).toBe(true);
      expect(card.innerHTML).toContain("Shoes");
      expect(card.innerHTML).toContain("₹50");
      expect(card.innerHTML).toContain("shoes.jpg");
      expect(card.innerHTML).toContain("viewProduct(1)");
    });
  });

  describe("renderProducts", () => {
    test("appends a card for each product", () => {
      const container = document.createElement("div");
      const products = [
        { id: 1, title: "A", price: 1, thumbnail: "a.jpg" },
        { id: 2, title: "B", price: 2, thumbnail: "b.jpg" }
      ];

      renderProducts(products, container);

      expect(container.querySelectorAll(".card")).toHaveLength(2);
    });

    test("appends nothing for an empty product list", () => {
      const container = document.createElement("div");

      renderProducts([], container);

      expect(container.querySelectorAll(".card")).toHaveLength(0);
    });
  });

  describe("fetchProducts", () => {
    test("requests the products endpoint and returns the parsed json", async () => {
      const data = { products: [{ id: 1 }] };
      global.fetch = jest.fn().mockResolvedValue({
        json: () => Promise.resolve(data)
      });

      const result = await fetchProducts();

      expect(global.fetch).toHaveBeenCalledWith(
        "https://dummyjson.com/products?limit=194"
      );
      expect(result).toEqual(data);
    });
  });

  describe("viewProduct", () => {
    test("navigates to the product page with the id", () => {
      delete window.location;
      window.location = { href: "" };

      viewProduct(9);

      expect(window.location.href).toBe("product.html?id=9");
    });
  });

  describe("initProducts", () => {
    test("fetches products and renders them into the container", async () => {
      document.body.innerHTML = `<div id="products"></div>`;
      const data = {
        products: [
          { id: 1, title: "A", price: 1, thumbnail: "a.jpg" },
          { id: 2, title: "B", price: 2, thumbnail: "b.jpg" }
        ]
      };
      global.fetch = jest.fn().mockResolvedValue({
        json: () => Promise.resolve(data)
      });

      await initProducts();

      expect(
        document.getElementById("products").querySelectorAll(".card")
      ).toHaveLength(2);
    });
  });
});
