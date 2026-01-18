class moveTemplateActions {

    clickOnCreatedTemplate(){
        cy.wait(8000)
        cy.findByTestId("trello-card").first().click()
        cy.wait(6000)
        return this
    }

    clickOnTemplateActionsButton(){
        cy.findByTestId("card-back-actions-button").first().click()
        cy.wait(6000)
        return this
    }

    clickOnMoveTemplateButton(){
        cy.findByTestId("card-back-move-card-button").first().click()
        cy.wait(3000)
        return this
    }

    selectListToMoveTemplate(listName){
        cy.wait(6000)
        cy.findByTestId("move-card-popover-select-list-destination-select--control").click()
        cy.wait(3000)
        cy.findByTestId("move-card-popover-select-list-destination-select--listbox").contains(listName).click()

        return this
    }

    clickOnMoveButton(){
        cy.findByTestId("move-card-popover-move-button").first().click()
        cy.wait(3000)
        // cy.findByTestId("CloseIcon").last().click()
        cy.wait(6000)

        return this
    }

    clickOnTemplateHeaderButton(){
        cy.findByTestId("DownIcon").last().click()
        cy.wait(3000)
        return this
    }

    clickOnEditCardButton(){
        cy.wait(6000)
        cy.findByTestId("trello-card").first().trigger('mouseover');
        cy.findByTestId("quick-card-editor-button").first().click({force: true})
        cy.wait(3000)
        return this
    }
    clickOnMoveCardButton(){

        cy.findByTestId("quick-card-editor-move").first().click()
        cy.wait(3000)
        return this
    }

   

}
export default moveTemplateActions
