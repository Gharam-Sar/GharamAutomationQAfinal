class moveTemplateAssertions {
    checkTemplateIsMoved(listName){
        cy.findByTestId("list-name-textarea").contains(listName).parent().parent().parent().find("ol").find("li").should("exist")
        return this
    }
}
export default moveTemplateAssertions
