// const { describe } = require("node:test");


// describe("", "");


describe("Login with invalid data", () => {
  // Test case 2: Negative username test

  it("Test case 2: Negative username test", () => {
    // Test Steps

    // Open page
    const url = "https://practicetestautomation.com/practice-test-login/";
    cy.visit(url);

    // Type username incorrectUser into Username field
    // target the element using css locator
    // cy.get('div > p’)
    const usernameInputElement = cy.get("div>input#username");

    // action ? => type the username
    const demoUser = "incorrectUser";
    usernameInputElement.type(demoUser);

    // Type password Password123 into Password field
    const passwordInputElement = cy.get("div>input#password");

    // action => type
    const demoPass = "Password123";
    passwordInputElement.type(demoPass);

    // Push Submit button
    const submitButtonElement = cy.get("div>button#submit");

    // action => click()
    submitButtonElement.click();

    // Verify error message is displayed
    const errorMessageElement = cy.get('section>div#error');

    // assertion 
    errorMessageElement.should('be.visible');

    // Verify error message text is Your username is invalid!
    // exp => Your username is invalid!



  });
});
