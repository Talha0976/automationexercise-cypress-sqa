import ProductsPage from "../pages/ProductsPage";

describe("Module 03: Products, Search & Filters", () => {
  it("TC_19: Verify ALL PRODUCTS list is visible and non-empty", () => {
    ProductsPage.visitProducts();
    cy.contains("h2", "All Products").should("be.visible");
    cy.get(".features_items .product-image-wrapper").should("have.length.greaterThan", 5);
  });

  it("TC_20: View first product detail page and verify metadata", () => {
    ProductsPage.visitProducts();
    ProductsPage.openFirstProductDetails();
    cy.get(".product-information h2").should("be.visible");
    cy.contains(".product-information p", "Category:").should("be.visible");
    cy.contains(".product-information span", "Rs.").should("be.visible");
    cy.contains(".product-information p", "Availability:").should("be.visible");
    cy.contains(".product-information p", "Condition:").should("be.visible");
    cy.contains(".product-information p", "Brand:").should("be.visible");
  });

  it("TC_21: Search product with exact keyword (Blue Top)", () => {
    ProductsPage.visitProducts();
    ProductsPage.searchProduct("Blue Top");
    cy.contains("h2", "Searched Products").should("be.visible");
    cy.contains(".productinfo p", "Blue Top").should("be.visible");
  });

  it("TC_22: Search product with partial/case-insensitive keyword (dress)", () => {
    ProductsPage.visitProducts();
    ProductsPage.searchProduct("dress");
    cy.get(".features_items .product-image-wrapper").should("have.length.greaterThan", 0);
  });

  it("TC_23: Search product with non-existent keyword returns empty list", () => {
    ProductsPage.visitProducts();
    ProductsPage.searchProduct("xyzInvalid999");
    cy.contains("h2", "Searched Products").should("be.visible");
    cy.get(".features_items .product-image-wrapper").should("have.length", 0);
  });

  it("TC_24: Search with special characters handles gracefully", () => {
    ProductsPage.visitProducts();
    ProductsPage.searchProduct("@#$%");
    cy.contains("h2", "Searched Products").should("be.visible");
  });

  it("TC_25: Filter products by Women > Dress category", () => {
    ProductsPage.visitProducts();
    ProductsPage.selectCategory("Women", "Dress");
    cy.contains("h2", "Women - Dress Products").should("be.visible");
  });

  it("TC_26: Filter products by Men > Tshirts category", () => {
    ProductsPage.visitProducts();
    ProductsPage.selectCategory("Men", "Tshirts");
    cy.contains("h2", "Men - Tshirts Products").should("be.visible");
  });

  it("TC_27: Filter products by Kids > Tops & Shirts category", () => {
    ProductsPage.visitProducts();
    ProductsPage.selectCategory("Kids", "Tops & Shirts");
    cy.contains("h2", "Kids - Tops & Shirts Products").should("be.visible");
  });

  it("TC_28: Filter products by Brand (Polo)", () => {
    ProductsPage.visitProducts();
    ProductsPage.selectBrand("Polo");
    cy.contains("h2", "Brand - Polo Products").should("be.visible");
  });

  it("TC_29: Filter products by Brand (H&M)", () => {
    ProductsPage.visitProducts();
    ProductsPage.selectBrand("H&M");
    cy.contains("h2", "Brand - H&M Products").should("be.visible");
  });

  it("TC_30: Cart persists after searching, adding product, and logging in", () => {
    const email = `sqa_cart_${Date.now()}@testmail.com`;
    const user = {
      name: "Cart Tester",
      email,
      password: "Password@123",
      firstName: "Cart",
      lastName: "Tester",
      company: "SQA Lab",
      address: "10 Mall Road",
      state: "Punjab",
      city: "Faisalabad",
      zipcode: "38000",
      mobile: "03001112233",
    };

    cy.registerFullUser(user);
    cy.contains("Logout").click();

    ProductsPage.visitProducts();
    ProductsPage.searchProduct("Blue Top");
    cy.get('.productinfo a[data-product-id="1"]').first().click();
    cy.contains("button", "Continue Shopping").click();

    cy.loginUser(user.email, user.password);
    cy.visit("/view_cart");
    cy.get("#product-1").should("be.visible");
  });
});