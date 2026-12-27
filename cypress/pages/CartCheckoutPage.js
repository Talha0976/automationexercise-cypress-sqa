class CartCheckoutPage {
  visitCart() {
    cy.visit("/view_cart");
  }

  addFirstProductFromProductsPage() {
    cy.visit("/products");
    cy.get('.productinfo a[data-product-id="1"]').first().click();
    cy.contains("button", "Continue Shopping").click();
  }

  proceedToCheckout() {
    cy.contains("a", "Proceed To Checkout").click();
  }

  fillPaymentAndConfirm(card) {
    cy.get('[data-qa="name-on-card"]').type(card.name);
    cy.get('[data-qa="card-number"]').type(card.number);
    cy.get('[data-qa="cvc"]').type(card.cvc);
    cy.get('[data-qa="expiry-month"]').type(card.month);
    cy.get('[data-qa="expiry-year"]').type(card.year);
    cy.get('[data-qa="pay-button"]').click();
  }
}

export default new CartCheckoutPage();