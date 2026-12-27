describe("Module 05: Forms, Reviews & Subscriptions", () => {
  it("TC_43: Submit Contact Us form with valid fields and file attachment", () => {
    cy.visit("/contact_us");
    cy.get('[data-qa="name"]').type("Ali Raza");
    cy.get('[data-qa="email"]').type("ali.sqa@testmail.com");
    cy.get('[data-qa="subject"]').type("Order Inquiry");
    cy.get('[data-qa="message"]').type("Testing contact form submission via Cypress.");
    cy.get('input[name="upload_file"]').selectFile({
      contents: Cypress.Buffer.from("Sample SQA test attachment"),
      fileName: "evidence.txt",
      mimeType: "text/plain",
    });
    cy.get('[data-qa="submit-button"]').click();
    cy.contains("Success! Your details have been submitted successfully.").should("be.visible");
  });

  it("TC_44: Submit Contact Us form without required email triggers validation", () => {
    cy.visit("/contact_us");
    cy.get('[data-qa="name"]').type("Ali Raza");
    cy.get('[data-qa="submit-button"]').click();
    cy.get('[data-qa="email"]').then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it("TC_45: Submit valid email in homepage footer Subscription box", () => {
    cy.visit("/");
    cy.scrollTo("bottom");
    cy.get("#susbscribe_email").type(`sub_${Date.now()}@testmail.com`);
    cy.get("#subscribe").click();
    cy.contains("You have been successfully subscribed!").should("be.visible");
  });

  it("TC_46: Submit invalid email in homepage footer Subscription box", () => {
    cy.visit("/");
    cy.scrollTo("bottom");
    cy.get("#susbscribe_email").type("invalid-email");
    cy.get("#subscribe").click();
    cy.get("#susbscribe_email").then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it("TC_47: Verify Subscription box works from /view_cart footer", () => {
    cy.visit("/view_cart");
    cy.scrollTo("bottom");
    cy.get("#susbscribe_email").type(`cartsub_${Date.now()}@testmail.com`);
    cy.get("#subscribe").click();
    cy.contains("You have been successfully subscribed!").should("be.visible");
  });

  it("TC_48: Submit product review on product detail page", () => {
    cy.visit("/product_details/1");
    cy.get("#name").type("Ali Raza");
    cy.get("#email").type("ali.review@testmail.com");
    cy.get("#review").type("Fabric quality and stitching are great for the price.");
    cy.get("#button-review").click();
    cy.contains("Thank you for your review.").should("be.visible");
  });

  it("TC_49: Submit product review with empty fields triggers validation", () => {
    cy.visit("/product_details/1");
    cy.get("#button-review").click();
    cy.get("#name").then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it("TC_50: Verify Contact Us Home button redirects back to homepage", () => {
    cy.visit("/contact_us");
    cy.get('[data-qa="name"]').type("Ali Raza");
    cy.get('[data-qa="email"]').type("ali.home@testmail.com");
    cy.get('[data-qa="subject"]').type("Redirect Test");
    cy.get('[data-qa="message"]').type("Verifying Home button after form submit.");
    cy.get('[data-qa="submit-button"]').click();
    cy.contains("a.btn-success", "Home").click();
    cy.url().should("eq", "https://automationexercise.com/");
  });
});