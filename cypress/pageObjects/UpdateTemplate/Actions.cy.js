class updateTemplateActions {


    clickOnCreatedTemplate(){
        cy.wait(6000)
        cy.findByTestId("trello-card").first().click()
        cy.wait(3000)
        return this
    }

    
    typeTemplateTitleInTemplateTitleInput(templateTitle){
        cy.findByTestId("card-back-title-input").clear().type(templateTitle)

        return this
    }

    clickOnCloseTemplateButton(){
        cy.findByTestId("CloseIcon").last().click()
        cy.wait(6000)

        return this
    }
    clickOnEditCardButton(){
        cy.wait(10000)
        cy.findByTestId("trello-card").first().trigger('mouseover');
        cy.findByTestId("quick-card-editor-button").first().click({force: true})
        cy.wait(3000)
        return this
    }
    clickOnOpenCardButton(){
        cy.wait(6000)
        cy.findByTestId("quick-card-editor-open-card").first().click()
        cy.wait(3000)
        return this
    }

}
export default updateTemplateActions
