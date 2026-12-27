describe("Module 06: Responsive Viewports & Edge Cases", () => {
  it("TC_51: Homepage renders cleanly on Mobile (375x812) with no horizontal overflow", () => {
    cy.viewport(375, 812);
    cy.visit("/");
    cy.get(".logo img").should("be.visible");
    cy.window().then((win) => {
      expect(win.document.documentElement.scrollWidth).to.be.at.most(win.innerWidth + 1);
    });
  });

  it("TC_52: Homepage renders cleanly on Tablet (768x1024)", () => {
    cy.viewport(768, 1024);
    cy.visit("/");
    cy.get("#slider-carousel").should("be.visible");
    cy.get(".features_items").should("be.visible");
  });

  it("TC_53: Products grid and search bar usability on Mobile viewport", () => {
    cy.viewport(375, 812);
    cy.visit("/products");
    cy.get("#search_product").should("be.visible").type("Top");
    cy.get("#submit_search").should("be.visible").click();
    cy.contains("h2", "Searched Products").should("be.visible");
  });

  it("TC_54: Cart table and Proceed To Checkout button accessible on Mobile viewport", () => {
    cy.viewport(375, 812);
    cy.visit("/products");
    cy.get('.productinfo a[data-product-id="1"]').first().click();
    cy.contains("u", "View Cart").click();
    cy.contains("a", "Proceed To Checkout").should("be.visible");
  });

  it("TC_55: Direct URL access to /product_details/1 loads valid product", () => {
    cy.visit("/product_details/1");
    cy.get(".product-information h2").should("be.visible");
  });

  it("TC_56: Direct URL access to non-existent product /product_details/999999", () => {
    cy.request({
      url: "/product_details/999999",
      failOnStatusCode: false,
    }).then((response) => {
      expect([200, 404]).to.include(response.status);
    });
  });
});