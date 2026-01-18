
class createTemplateActions {


    clickOnCreateFromTemplateButton(){
        cy.wait(6000)
        cy.findByTestId("card-template-list-button").first().click()
        cy.wait(4000)
        return this
    }
    clickOnCreateNewTemplateButton(){
        cy.findByTestId("create-new-template-card-button").first().click()
        cy.wait(8000)
        return this
    }


    
    typeTemplateTitleInTemplateTitleInput(templateTitle){
        cy.findByTestId("create-template-card-composer").type(templateTitle)
        return this
    }

    clickOnAddTemplateButton(){
        cy.findByTestId("new-template-card-submit-button").click()
        cy.wait(6000)

        return this
    }
    createCard(cardName){
        cy.wait(6000)
        cy.findByTestId("list-add-card-button").first().click()
        cy.wait(3000)
        cy.findByTestId("list-card-composer-textarea").type(cardName)
        cy.wait(3000)
        cy.findByTestId("list-card-composer-add-card-button").click()
        return this
    }

    clickOnCreatedCard(){
        cy.wait(3000)
        cy.findByTestId("trello-card").first().click()
        cy.wait(6000)
        return this
    }
    clickOnCardActionsButton(){
        cy.findByTestId("card-back-actions-button").first().click()
        cy.wait(6000)
        return this
    }

    clickOnMakeTemplateButton(){
        cy.findByTestId("card-back-make-template-button").first().click()
        cy.wait(3000)
        return this
    }
}
export default createTemplateActions