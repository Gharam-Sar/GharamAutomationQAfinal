import { Given , When , Then } from "cypress-cucumber-preprocessor/steps";
import dataUtils from "../../../support/dataUtils.cy";

import sharedActions from "../../../pageObjects/Shared/Actions.cy";
import updateTemplateActions from "../../../pageObjects/UpdateTemplate/Actions.cy";
import updateTemplateAssertions from "../../../pageObjects/UpdateTemplate/Assertions.cy";

const dataUtil = new dataUtils()
const templateAction = new updateTemplateActions()
const templateAssertion = new updateTemplateAssertions()
const sharedAction= new sharedActions()
const boardName = "cy-Board"
const cardName = "cy-card-title"
const templateTitle = "template-title"
const newTemplateTitle = "new-template-title"

let boardId , boardUrl, listID,cardID

beforeEach(()=>{
    dataUtil.createBoard(boardName).then((response)=>{
        boardId = response.body.id
       boardUrl = response.body.url
    })
    cy.loginToTrello()

    cy.wait(3000)
})

Given("The user navigates to the board",()=>{
    dataUtil.getBoardList(boardId).then((response)=>{
        listID = response.body[0].id
    })
    sharedAction.openBoard(boardUrl)
    cy.wait(3000)
    
})

When("The user creates a Template",()=>{
    dataUtil.createTemplate(listID,templateTitle).then((response)=>{
        cardID = response.body.id

    })
})
When("The user Clicks on created Template",()=>{
    templateAction.clickOnCreatedTemplate()
})


When("The user types new Template title in Template title input field",()=>{
    templateAction.typeTemplateTitleInTemplateTitleInput(newTemplateTitle)
})

When("The user clicks on close Template button",()=>{
    templateAction.clickOnCloseTemplateButton()
}) 

When("The user Clicks on edit card button",()=>{
    templateAction.clickOnEditCardButton()

})
When("The user Clicks on open card button",()=>{
    templateAction.clickOnOpenCardButton()
})

Then("The Template should be updated successfully",()=>{
    templateAssertion.checkTemplateTitleIsContain(newTemplateTitle)
})


afterEach(()=>{
    dataUtil.deleteBoard(boardId)
   
})