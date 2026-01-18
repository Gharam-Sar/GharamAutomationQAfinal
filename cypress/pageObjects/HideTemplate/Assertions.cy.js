class hideTemplateAssertions {
    checkTemplateIsHiden(listName){
        cy.findByTestId("list-name-textarea").contains(listName).parent().parent().parent().find("ol").find("li").should("not.exist")
       
        
        return this


    }
}
export default hideTemplateAssertions
