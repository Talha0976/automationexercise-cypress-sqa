import AuthPage from "../pages/AuthPage";

describe("Module 01: Authentication & Account Management", () => {
  const uniqueEmail = `sqa_student_${Date.now()}@testmail.com`;
  const userData = {
    name: "Ali Raza",
    email: uniqueEmail,
    password: "Password@123",
    firstName: "Ali",
    lastName: "Raza",
    company: "GCUF SQA Lab",
    address: "123 Canal Road",
    state: "Punjab",
    city: "Faisalabad",
    zipcode: "38000",
    mobile: "03001234567",
  };

  it("TC_01: Register a new user with valid details", () => {
    cy.registerFullUser(userData);
    AuthPage.verifyLoggedInAs(userData.name);
  });

  it("TC_03: Register user with already existing email shows error", () => {
    AuthPage.visitLogin();
    AuthPage.enterSignupCredentials(userData.name, userData.email);
    cy.contains("Email Address already exist!").should("be.visible");
  });

  it("TC_04: Signup submission with empty fields triggers validation", () => {
    AuthPage.visitLogin();
    cy.get('[data-qa="signup-button"]').click();
    cy.get('[data-qa="signup-name"]').then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it("TC_05: Signup with invalid email format fails HTML5 validation", () => {
    AuthPage.visitLogin();
    AuthPage.enterSignupCredentials("Test User", "invalid-email-format");
    cy.get('[data-qa="signup-email"]').then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it("TC_06: Login user with valid credentials", () => {
    cy.loginUser(userData.email, userData.password);
    AuthPage.verifyLoggedInAs(userData.name);
  });

  it("TC_07: Login user with incorrect password shows error", () => {
    cy.loginUser(userData.email, "WrongPass@999");
    cy.contains("Your email or password is incorrect!").should("be.visible");
  });

  it("TC_08: Login user with unregistered email shows error", () => {
    cy.loginUser("nonexistent_user_999@testmail.com", "Password@123");
    cy.contains("Your email or password is incorrect!").should("be.visible");
  });

  it("TC_09: Logout user redirects to login page", () => {
    cy.loginUser(userData.email, userData.password);
    AuthPage.logout();
    cy.url().should("include", "/login");
  });

  it("TC_10: Session persists after browser reload", () => {
    cy.loginUser(userData.email, userData.password);
    cy.reload();
    AuthPage.verifyLoggedInAs(userData.name);
  });

  it("TC_02: Delete registered user account cleanly", () => {
    cy.loginUser(userData.email, userData.password);
    AuthPage.deleteAccount();
    cy.url().should("eq", "https://automationexercise.com/");
  });
});