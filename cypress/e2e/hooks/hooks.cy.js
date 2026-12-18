describe("Hooks Demo", () => {

  // Runs once before all test cases
  before(() => {
    console.log("Before hook");
  });

  // Runs before each test case
  beforeEach(() => {
    console.log("Before each hook");
  });

  it("Test Case 001: Login with valid data", () => {
    console.log("Open page");
    cy.visit("https://www.google.com");
  });

  it("Test Case 002: Login with invalid data", () => {
    console.log("Open page");
    cy.visit("https://www.google.com");
  });

  // Runs after each test case
  afterEach(() => {
    console.log("After each hook");
  });

  // Runs once after all test cases
  after(() => {
    console.log("After hook");
  });

});