Cypress.Commands.add("loginUser", (email, password) => {
  cy.visit("/login");
  cy.get('[data-qa="login-email"]').clear().type(email);
  cy.get('[data-qa="login-password"]').clear().type(password);
  cy.get('[data-qa="login-button"]').click();
});

Cypress.Commands.add("registerFullUser", (user) => {
  cy.visit("/login");
  cy.get('[data-qa="signup-name"]').type(user.name);
  cy.get('[data-qa="signup-email"]').type(user.email);
  cy.get('[data-qa="signup-button"]').click();

  cy.get("#id_gender1").check();
  cy.get('[data-qa="password"]').type(user.password);
  cy.get('[data-qa="days"]').select("15");
  cy.get('[data-qa="months"]').select("May");
  cy.get('[data-qa="years"]').select("2000");
  cy.get("#newsletter").check();
  cy.get("#optin").check();

  cy.get('[data-qa="first_name"]').type(user.firstName);
  cy.get('[data-qa="last_name"]').type(user.lastName);
  cy.get('[data-qa="company"]').type(user.company);
  cy.get('[data-qa="address"]').type(user.address);
  cy.get('[data-qa="country"]').select("Canada");
  cy.get('[data-qa="state"]').type(user.state);
  cy.get('[data-qa="city"]').type(user.city);
  cy.get('[data-qa="zipcode"]').type(user.zipcode);
  cy.get('[data-qa="mobile_number"]').type(user.mobile);

  cy.get('[data-qa="create-account"]').click();
  cy.get('[data-qa="account-created"]').should("be.visible");
  cy.get('[data-qa="continue-button"]').click();
});