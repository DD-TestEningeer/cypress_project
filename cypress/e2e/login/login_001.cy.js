// group of test cases => test suite
// test suite name, callback function
describe("Login module test cases ", () => {
  // Test case 1: Positive LogIn test
  // test case name , callback function
  it("Test case 1: Positive LogIn test", () => {
    // Test Steps
    // Open page
    cy.visit("https://practicetestautomation.com/practice-test-login/");

    // Type username student into Username field
    cy.get("#username").type("student"); // css selector

    // Type password Password123 into Password field
    cy.get("#password").type("Password123");

    // Push Submit button
    cy.get(".btn").click();

    // Verify new page URL contains practicetestautomation.com/logged-in-successfully/
    cy.url().should(
      "include",
      "practicetestautomation.com/logged-in-successfully/",
    );

    // Verify new page contains expected text ('Congratulations' or 'successfully logged in')
    cy.get(".has-text-align-center").should("contain", "Congratulations");

    // Verify button Log out is displayed on the new page
  });
});
