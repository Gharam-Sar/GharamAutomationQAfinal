// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('loginToTrello',()=>{
    cy.visit("/login")
    cy.wait(10000)
    cy.fixture("trelloUser").then((data)=>{
    cy.findByTestId("username").type(data.email)
    cy.findByTestId("login-submit-idf-testid").click()
    cy.wait(10000)
    cy.findByTestId("password").type(data.password)
    cy.findByTestId("login-submit-idf-testid").click()
    cy.wait(6000)
   })
})

Cypress.Commands.add('deleteBoard',()=>{

    cy.wait(3000)
    cy.findByTestId("OverflowMenuHorizontalIcon").first().click()
    cy.wait(3000)
    cy.get("div").contains("Close board").click()
    cy.wait(3000)
    cy.findByTestId("popover-close-board-confirm").click()
    cy.wait(3000)
    cy.findByTestId("OverflowMenuHorizontalIcon").first().click()
    cy.wait(3000)
    cy.findByTestId("close-board-delete-board-button").click()
    cy.wait(3000)
    cy.findByTestId("close-board-delete-board-confirm-button").click()
    
   
})

Cypress.Commands.add('createBoard',(boardName)=>{

    cy.findByTestId("header-create-menu-button").click();
    cy.wait(6000)
    cy.findByTestId("header-create-board-button").click();
    cy.wait(3000)
    cy.findByTestId("create-board-title-input").type(boardName);
    cy.wait(3000)
    cy.findByTestId("create-board-submit-button").click();
    cy.wait(10000)   
    cy.findByTestId("board-name-input").should("have.value",boardName)
   
})

Cypress.Commands.add('createTemplate',(templateTitle)=>{

    cy.wait(3000)
    cy.findByTestId("card-template-list-button").first().click()
    cy.wait(6000)
    cy.findByTestId("create-new-template-card-button").first().click()
    cy.wait(3000)
    cy.findByTestId("create-template-card-composer").type(templateTitle)
    cy.findByTestId("new-template-card-submit-button").click()
    cy.wait(8000)
    cy.findByTestId("card-back-title-input").should('contain',templateTitle)
    cy.findByTestId("CloseIcon").last().click()
    cy.wait(3000)
})

Cypress.Commands.add('createList',(listName)=>{


    cy.findByTestId("list-name-textarea").type(listName);
    cy.wait(3000)
    cy.findByTestId("list-composer-add-list-button").click();
    cy.wait(10000)   
   
})

Cypress.Commands.add('createCard',(cardName)=>{

    cy.findByTestId("list-add-card-button").first().click()
    cy.wait(3000)
    cy.findByTestId("list-card-composer-textarea").type(cardName)
    cy.wait(3000)
    cy.findByTestId("list-card-composer-add-card-button").click()
    cy.wait(3000)
    cy.findByTestId("card-name").should('contain',cardName)
       
   
})
Cypress.Commands.add('findByTestId',(dataTestId)=>{
    cy.get(`[data-testid=${dataTestId}]`)
})