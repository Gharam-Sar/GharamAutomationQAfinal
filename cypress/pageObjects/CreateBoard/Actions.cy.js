class createBoardActions {

    clickOnCreateButtonInNavBar(){
        cy.findByTestId("header-create-menu-button").click();
        cy.wait(6000)
        return this;
    }

    clickOnCreateBoardButton(){
        
        cy.findByTestId("header-create-board-button").click();
        return this;
    }

    typeBoardNameInBoardTitleInputField(boardName){
        cy.wait(3000)
        cy.findByTestId("create-board-title-input").type(boardName);
        return this;
    }

    clickOnCreateButton(){
        cy.findByTestId("create-board-submit-button").click();
        return this;
    }

}
export default createBoardActions;