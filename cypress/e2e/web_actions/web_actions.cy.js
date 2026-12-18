


// test suite 

describe("Web Actions Demo ", ()=>{


    it("TC001 : Web action", ()=>{

        cy.visit("https://dd-countdown-timer.vercel.app/");

        cy.visit('www.google.com');

        // input box 
        // cy.get('locator').type();

        // button 
        // cy.get('locator').click();

        // checkbox 
        // cy.get('locator').check();

        // navigation commands
        cy.go('back');
        cy.go('forward');
              cy.go('back');
        cy.reload();









    });






});