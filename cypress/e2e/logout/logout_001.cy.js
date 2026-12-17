// group of test cases => test suite
// test suite name, callback function

// for xpath => npm install -D cypress-xpath
// import 'cypress-xpath'


describe("Logout module test cases ", () => {
  
  // test case name , callback function
  it("Test case 1: Positive Logout test", () => {
    // Test Steps
    // Open page
    cy.visit("https://practicetestautomation.com/practice-test-login/");

    // enter the username 
    cy.xpath("//input[@name='username']").type("student");

    // enter the password 
    cy.xpath("//input[@name='password']").type("Password123");

    // click on the submit button 
    cy.xpath("//button[@id='submit']").click();

    // verify if the logout button is visible 
    cy.xpath("//a[text()='Log out']").should('be.visible');

    // Click on the logout button 
     cy.xpath("//a[text()='Log out']").click();

     // verify that the user is logged out successfully 

     cy.url().should('contain', 'practice-test-login/');


  });




  it("Test Case 2 : Logout and verify the login header", ()=>{

    // Open page
    cy.visit("https://practicetestautomation.com/practice-test-login/");

    // enter username 
    // Data Attributes: data-cy
    cy.get('[type="text"]').type("student");

    // enter the password 
    cy.get('[type="password"]').type("Password123");

    // click on the submit button 
    // Text Content locator 
    cy.contains('Submit').click();

    // verify the login is success 
    // tag name locator 
    cy.get('h1').should('be.visible');

    // check for the message 
    // chaining locator
    cy.get('div').find('.post-content').should('be.visible');

    // click on the logout button 
    // parent/child relationship 
    cy.get('div').children('a').eq(0).click();

    // positing with index value 
    cy.get('li').eq(0).should('be.visible');

    // filtering 
    cy.get('li').filter('#menu-item-21');












  });






});
