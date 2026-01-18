
class createTemplateAssertions {
    checkTemplateTitleIsContain(templateTitle){
        cy.wait(8000)
        cy.findByTestId("card-back-title-input").should('contain',templateTitle)
        cy.get("h1").should('contain',"This is a Template card.")
        return this
    }
}
export default createTemplateAssertions