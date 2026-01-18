import { Given , When , Then } from "cypress-cucumber-preprocessor/steps";
import dataUtils from "../../../support/dataUtils.cy";

import sharedActions from "../../../pageObjects/Shared/Actions.cy";
import createTemplateActions from "../../../pageObjects/CreateTemplate/Actions.cy";
import createTemplateAssertions from "../../../pageObjects/CreateTemplate/Assertions.cy";

const dataUtil = new dataUtils()
const templateAction = new createTemplateActions()
const templateAssertion = new createTemplateAssertions()
const sharedAction= new sharedActions()
const boardName = "cy-Board"
const cardName = "cy-card-title"
const templateTitle = "template-title"
let boardId , boardUrl 

beforeEach(()=>{
    dataUtil.createBoard(boardName).then((response)=>{
        boardId = response.body.id
       boardUrl = response.body.url
    })
            cy.loginToTrello()

    cy.wait(3000)
})

Given("The user navigates to the board",()=>{
    sharedAction.openBoard(boardUrl)
        cy.wait(3000)
})

When("The user Clicks on create from Template button",()=>{
    templateAction.clickOnCreateFromTemplateButton()
})
When("The user Clicks on create a new Template button",()=>{
    templateAction.clickOnCreateNewTemplateButton()
})


When("The user types Template title in Template title input field",()=>{
    templateAction.typeTemplateTitleInTemplateTitleInput(templateTitle)
})

When("The user clicks on add button",()=>{
    templateAction.clickOnAddTemplateButton()
}) 

When("The user creates card",()=>{
    templateAction.createCard(templateTitle)
}) 
 
When("The user Clicks on created card",()=>{
    templateAction.clickOnCreatedCard()
}) 

When("The user Clicks on card actions button",()=>{
    templateAction.clickOnCardActionsButton()
}) 
When("The user clicks on make template button",()=>{
    templateAction.clickOnMakeTemplateButton()
}) 

Then("The Template should be created successfully",()=>{
    templateAssertion.checkTemplateTitleIsContain(templateTitle)
})


afterEach(()=>{
    dataUtil.deleteBoard(boardId)
   
})