describe("Module 02: Navigation & UI Layout", () => {
  it("TC_11: Homepage loads with slider, featured items, and logo", () => {
    cy.visit("/");
    cy.get(".logo img").should("be.visible");
    cy.get("#slider-carousel").should("be.visible");
    cy.get(".features_items").should("be.visible");
  });

  it("TC_12: Clicking Products nav link navigates to /products", () => {
    cy.visit("/");
    cy.contains("a", "Products").click();
    cy.url().should("include", "/products");
  });

  it("TC_13: Clicking Cart nav link navigates to /view_cart", () => {
    cy.visit("/");
    cy.contains("a", "Cart").click();
    cy.url().should("include", "/view_cart");
  });

  it("TC_14: Clicking Test Cases nav link loads Test Cases page", () => {
    cy.visit("/");
    cy.contains("a", "Test Cases").first().click();
    cy.url().should("include", "/test_cases");
  });

  it("TC_15: Clicking API Testing nav link loads API list page", () => {
    cy.visit("/");
    cy.contains("a", "API Testing").first().click();
    cy.url().should("include", "/api_list");
  });

  it("TC_16: Clicking Contact us nav link loads /contact_us", () => {
    cy.visit("/");
    cy.contains("a", "Contact us").click();
    cy.url().should("include", "/contact_us");
  });

  it("TC_17: Scroll Up arrow button returns page to top", () => {
    cy.visit("/");
    cy.scrollTo("bottom");
    cy.get("#scrollUp").should("be.visible").click();
    cy.window().its("scrollY").should("eq", 0);
  });

  it("TC_18: Browser Back and Forward navigation works between Home and Products", () => {
    cy.visit("/");
    cy.contains("a", "Products").click();
    cy.url().should("include", "/products");
    cy.go("back");
    cy.url().should("eq", "https://automationexercise.com/");
    cy.go("forward");
    cy.url().should("include", "/products");
  });
});