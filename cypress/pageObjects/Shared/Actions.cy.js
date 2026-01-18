class sharedActions {
    openBoard(boardUrl){
        cy.log(boardUrl)
        cy.visit(boardUrl)
        return this
    }
    takeScreenshot(){
        cy.screenshot()
        return this
    }
}
export default sharedActions