const {
  getProductId,
  fetchProduct,
  renderProduct,
  addToCart,
  initProduct
} = require("../js/product");

describe("product module", () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = "";
    delete window.currentProduct;
    jest.restoreAllMocks();
  });

  describe("getProductId", () => {
    test("returns the id query parameter", () => {
      const spy = jest
        .spyOn(window, "location", "get")
        .mockReturnValue({ search: "?id=42" });

      expect(getProductId()).toBe("42");

      spy.mockRestore();
    });

    test("returns null when no id is present", () => {
      const spy = jest
        .spyOn(window, "location", "get")
        .mockReturnValue({ search: "" });

      expect(getProductId()).toBeNull();

      spy.mockRestore();
    });
  });

  describe("fetchProduct", () => {
    test("requests the product by id and returns the parsed json", async () => {
      const product = { id: 7, title: "Widget" };
      global.fetch = jest.fn().mockResolvedValue({
        json: () => Promise.resolve(product)
      });

      const result = await fetchProduct(7);

      expect(global.fetch).toHaveBeenCalledWith(
        "https://dummyjson.com/products/7"
      );
      expect(result).toEqual(product);
    });
  });

  describe("renderProduct", () => {
    test("renders product details and stores it on window", () => {
      const product = {
        title: "Laptop",
        description: "Fast laptop",
        price: 999,
        thumbnail: "laptop.jpg"
      };
      const container = document.createElement("div");

      renderProduct(product, container);

      expect(container.innerHTML).toContain("Laptop");
      expect(container.innerHTML).toContain("Fast laptop");
      expect(container.innerHTML).toContain("₹999");
      expect(container.innerHTML).toContain("laptop.jpg");
      expect(window.currentProduct).toBe(product);
    });
  });

  describe("addToCart", () => {
    test("appends the current product to an empty cart", () => {
      window.currentProduct = { title: "Pen", price: 5 };
      jest.spyOn(window, "alert").mockImplementation(() => {});

      addToCart();

      expect(JSON.parse(localStorage.getItem("cart"))).toEqual([
        { title: "Pen", price: 5 }
      ]);
      expect(window.alert).toHaveBeenCalledWith("Added to Cart");
    });

    test("appends to an existing cart", () => {
      localStorage.setItem("cart", JSON.stringify([{ title: "Pen", price: 5 }]));
      window.currentProduct = { title: "Book", price: 15 };
      jest.spyOn(window, "alert").mockImplementation(() => {});

      addToCart();

      expect(JSON.parse(localStorage.getItem("cart"))).toEqual([
        { title: "Pen", price: 5 },
        { title: "Book", price: 15 }
      ]);
    });
  });

  describe("initProduct", () => {
    test("fetches the product and renders it into the DOM", async () => {
      document.body.innerHTML = `<div id="product-detail"></div>`;
      const product = {
        title: "Camera",
        description: "DSLR",
        price: 500,
        thumbnail: "cam.jpg"
      };
      jest
        .spyOn(window, "location", "get")
        .mockReturnValue({ search: "?id=3" });
      global.fetch = jest.fn().mockResolvedValue({
        json: () => Promise.resolve(product)
      });

      await initProduct();

      expect(global.fetch).toHaveBeenCalledWith(
        "https://dummyjson.com/products/3"
      );
      expect(document.getElementById("product-detail").innerHTML).toContain(
        "Camera"
      );
    });
  });
});
