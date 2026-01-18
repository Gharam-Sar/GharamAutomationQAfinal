class deleteCardActions {


    clickOnCardButton(){
        cy.wait(8000)
        cy.findByTestId("trello-card").first().click()
        cy.wait(3000)

        return this
    }

    archiveCard(){
        cy.wait(4000)
        cy.findByTestId("card-back-actions-button").click()
        cy.wait(3000)
        cy.findByTestId("card-back-archive-button").click()
        cy.wait(3000)

        return this
    }

    clickOnDeleteCardButton(){
        cy.wait(3000)
        cy.findByTestId("card-back-delete-card-button").click()
        cy.wait(3000)
        cy.findByTestId("popover-confirm-button").click()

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
    clickOnBoardActionsButton(){
        cy.findByTestId("OverflowMenuHorizontalIcon").first().click()
        cy.wait(8000)
        return this
    }
    clickOnArchivedItemsButton(){
        cy.get("div").contains("Archived items").click()
        cy.wait(4000)
        return this
    }
    clickOnDeleteArchivedButton(){
        cy.get("button").contains("Delete").click()
        cy.wait(4000)
        cy.get('[aria-label="delete-confirm"]').click()
        return this  
    }

}
export default deleteCardActions