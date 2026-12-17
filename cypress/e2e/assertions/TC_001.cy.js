

describe("1) Implicit Assertions " , ()=>{


    // test case 

    it("Assertions ", ()=>{


    // filling form 
    
    // open page 
    cy.visit("https://testautomationpractice.blogspot.com/");

    // check the header element is visible or not 
    cy.xpath('//h3/a').should('be.visible');

    // check the header element text
    cy.xpath('//h3/a').should('have.text', "Data Entry Form");






    });




});