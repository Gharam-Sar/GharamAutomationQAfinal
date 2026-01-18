class hideTemplateActions {

    clickOnCreatedTemplate(){
        cy.wait(8000)
        cy.findByTestId("trello-card").first().click()
        cy.wait(6000)
        return this
    }

    clickOnTemplateActionsButton(){
        cy.wait(6000)
        cy.findByTestId("card-back-actions-button").first().click()
        cy.wait(3000)
        return this
    }

    clickOnHideTemplateButton(){
        cy.wait(3000)
        cy.findByTestId("card-back-archive-button").first().click()
        cy.wait(3000)
        return this
    }


    
    clickOnCloseButton(){
        cy.findByTestId("CloseIcon").last().click()
        cy.wait(6000)

        return this
    }

    
    clickOnEditCardButton(){
        cy.wait(8000)
        cy.findByTestId("trello-card").first().trigger('mouseover');
        cy.findByTestId("quick-card-editor-button").first().click({force: true})
        cy.wait(3000)
        return this
    }

    clickOnHideFromListButton(){
        cy.findByTestId("quick-card-editor-archive").first().click()
        cy.wait(3000)
        return this
    }
}
export default hideTemplateActions
