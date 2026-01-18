class updateTemplateAssertions {
    checkTemplateTitleIsContain(templateTitle){
        cy.findByTestId("card-name").should('contain',templateTitle)
        return this
    }
}
export default updateTemplateAssertions
