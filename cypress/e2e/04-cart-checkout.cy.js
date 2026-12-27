import CartCheckoutPage from "../pages/CartCheckoutPage";

describe("Module 04: Cart & Checkout Flow", () => {
  it("TC_31: Add single product to cart and continue shopping", () => {
    CartCheckoutPage.addFirstProductFromProductsPage();
    CartCheckoutPage.visitCart();
    cy.get("#product-1").should("be.visible");
  });

  it("TC_32: Add multiple distinct products to cart and verify both appear", () => {
    cy.visit("/products");
    cy.get('.productinfo a[data-product-id="1"]').first().click();
    cy.contains("button", "Continue Shopping").click();
    cy.get('.productinfo a[data-product-id="2"]').first().click();
    cy.contains("u", "View Cart").click();

    cy.get("#product-1").should("be.visible");
    cy.get("#product-2").should("be.visible");
  });

  it("TC_33: Verify unit price, quantity, and line total math in cart", () => {
    CartCheckoutPage.addFirstProductFromProductsPage();
    CartCheckoutPage.visitCart();
    cy.get("#product-1 .cart_price p").should("contain", "Rs. 500");
    cy.get("#product-1 .cart_quantity button").should("have.text", "1");
    cy.get("#product-1 .cart_total_price").should("contain", "Rs. 500");
  });

  it("TC_34: Increase product quantity to 4 on product detail page", () => {
    cy.visit("/product_details/1");
    cy.get("#quantity").clear().type("4");
    cy.contains("button", "Add to cart").click();
    cy.contains("u", "View Cart").click();
    cy.get("#product-1 .cart_quantity button").should("have.text", "4");
  });

  it("TC_35: Remove single product from cart using X button", () => {
    CartCheckoutPage.addFirstProductFromProductsPage();
    CartCheckoutPage.visitCart();
    cy.get("#product-1 .cart_quantity_delete").click();
    cy.get("#product-1").should("not.exist");
  });

  it("TC_36: Remove all products and verify Cart is empty message", () => {
    CartCheckoutPage.addFirstProductFromProductsPage();
    CartCheckoutPage.visitCart();
    cy.get("#product-1 .cart_quantity_delete").click();
    cy.contains("Cart is empty!").should("be.visible");
  });

  it("TC_37: Proceed to checkout as guest shows Register / Login modal", () => {
    CartCheckoutPage.addFirstProductFromProductsPage();
    CartCheckoutPage.visitCart();
    CartCheckoutPage.proceedToCheckout();
    cy.get("#checkoutModal").should("be.visible");
    cy.contains("Register / Login").should("be.visible");
  });

  it("TC_38: Register and verify delivery & billing addresses match registration data", () => {
    const user = {
      name: "Checkout User",
      email: `sqa_chk_${Date.now()}@testmail.com`,
      password: "Password@123",
      firstName: "Checkout",
      lastName: "User",
      company: "SQA Corp",
      address: "45 Jaranwala Road",
      state: "Punjab",
      city: "Faisalabad",
      zipcode: "38000",
      mobile: "03009998877",
    };

    cy.registerFullUser(user);
    CartCheckoutPage.addFirstProductFromProductsPage();
    CartCheckoutPage.visitCart();
    CartCheckoutPage.proceedToCheckout();

    cy.get("#address_delivery").should("contain", user.address);
    cy.get("#address_invoice").should("contain", user.address);
  });

  it("TC_39: Place order with valid payment card details", () => {
    const user = {
      name: "Order User",
      email: `sqa_ord_${Date.now()}@testmail.com`,
      password: "Password@123",
      firstName: "Order",
      lastName: "User",
      company: "SQA Corp",
      address: "45 Jaranwala Road",
      state: "Punjab",
      city: "Faisalabad",
      zipcode: "38000",
      mobile: "03009998877",
    };

    cy.registerFullUser(user);
    CartCheckoutPage.addFirstProductFromProductsPage();
    CartCheckoutPage.visitCart();
    CartCheckoutPage.proceedToCheckout();
    cy.get('textarea[name="message"]').type("Deliver between 10 AM and 5 PM");
    cy.contains("a", "Place Order").click();

    CartCheckoutPage.fillPaymentAndConfirm({
      name: "Order User",
      number: "4111111111111111",
      cvc: "123",
      month: "12",
      year: "2028",
    });

    cy.get('[data-qa="order-placed"]').should("be.visible");
  });

  it("TC_40: Download invoice after order placement", () => {
    const user = {
      name: "Invoice User",
      email: `sqa_inv_${Date.now()}@testmail.com`,
      password: "Password@123",
      firstName: "Invoice",
      lastName: "User",
      company: "SQA Corp",
      address: "45 Jaranwala Road",
      state: "Punjab",
      city: "Faisalabad",
      zipcode: "38000",
      mobile: "03009998877",
    };

    cy.registerFullUser(user);
    CartCheckoutPage.addFirstProductFromProductsPage();
    CartCheckoutPage.visitCart();
    CartCheckoutPage.proceedToCheckout();
    cy.contains("a", "Place Order").click();

    CartCheckoutPage.fillPaymentAndConfirm({
      name: "Invoice User",
      number: "4111111111111111",
      cvc: "123",
      month: "12",
      year: "2028",
    });

    cy.contains("a", "Download Invoice").click();
    cy.readFile("cypress/downloads/invoice.txt").should("contain", "Invoice User");
  });

  it("TC_41: Attempt payment submission with missing card fields fails validation", () => {
    const user = {
      name: "CardVal User",
      email: `sqa_val_${Date.now()}@testmail.com`,
      password: "Password@123",
      firstName: "CardVal",
      lastName: "User",
      company: "SQA Corp",
      address: "45 Jaranwala Road",
      state: "Punjab",
      city: "Faisalabad",
      zipcode: "38000",
      mobile: "03009998877",
    };

    cy.registerFullUser(user);
    CartCheckoutPage.addFirstProductFromProductsPage();
    CartCheckoutPage.visitCart();
    CartCheckoutPage.proceedToCheckout();
    cy.contains("a", "Place Order").click();

    cy.get('[data-qa="pay-button"]').click();
    cy.get('[data-qa="name-on-card"]').then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it("TC_42: Add product from RECOMMENDED ITEMS carousel on homepage", () => {
    cy.visit("/");
    cy.scrollTo("bottom");
    cy.contains("h2", "recommended items").should("be.visible");
    cy.get("#recommended-item-carousel .item.active .add-to-cart").first().click();
    cy.contains("u", "View Cart").click();
    cy.get("#cart_info_table tbody tr").should("have.length.greaterThan", 0);
  });
});