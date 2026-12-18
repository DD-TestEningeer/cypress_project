


// test suite 

describe("Web Actions Demo2 ", ()=>{


    it("TC001 : Dropdown handling", ()=>{

      

        cy.visit('https://practice.expandtesting.com/dropdown');

        cy.get('#dropdown').select('Option 1');
        cy.get('#dropdown').select(2);
        


    });






});