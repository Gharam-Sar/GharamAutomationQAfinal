class deleteCardAssertions {
    checkCardIsDeleted(cardName){
        cy.findByTestId("list-cards").find("li").should("not.exist")
        return this
    }
}
export default deleteCardAssertions