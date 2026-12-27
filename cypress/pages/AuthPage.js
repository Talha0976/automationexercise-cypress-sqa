class AuthPage {
  visitLogin() {
    cy.visit("/login");
  }

  enterLoginCredentials(email, password) {
    cy.get('[data-qa="login-email"]').clear().type(email);
    cy.get('[data-qa="login-password"]').clear().type(password);
    cy.get('[data-qa="login-button"]').click();
  }

  enterSignupCredentials(name, email) {
    cy.get('[data-qa="signup-name"]').clear().type(name);
    cy.get('[data-qa="signup-email"]').clear().type(email);
    cy.get('[data-qa="signup-button"]').click();
  }

  verifyLoggedInAs(username) {
    cy.contains(`Logged in as ${username}`).should("be.visible");
  }

  logout() {
    cy.contains("Logout").click();
  }

  deleteAccount() {
    cy.contains("Delete Account").click();
    cy.get('[data-qa="account-deleted"]').should("be.visible");
    cy.get('[data-qa="continue-button"]').click();
  }
}

export default new AuthPage();