import { Given , When , Then , Before } from "cypress-cucumber-preprocessor/steps";
import dataUtils from "../../../support/dataUtils.cy";

import sharedActions from "../../../pageObjects/Shared/Actions.cy";
import hideTemplateActions from "../../../pageObjects/HideTemplate/Actions.cy";
import hideTemplateAssertions from "../../../pageObjects/HideTemplate/Assertions.cy";

const dataUtil = new dataUtils()
const templateAction = new hideTemplateActions()
const templateAssertion = new hideTemplateAssertions()
const sharedAction= new sharedActions()
const boardName = "cy-Board"
const cardName = "cy-card-title"
const templateTitle = "template-title"
let boardId , boardUrl , listName , cardID , listID

beforeEach(()=>{
    cy.loginToTrello()
    dataUtil.createBoard(boardName).then((response)=>{
        boardId = response.body.id
        boardUrl = response.body.url
    })
    cy.wait(3000)
    
})

Given("The user navigates to the board",()=>{
    dataUtil.getBoardList(boardId).then((response)=>{
        listName = response.body[0].name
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

When("The user Click Template Actions button",()=>{
    templateAction.clickOnTemplateActionsButton()
})
When("The user clicks on Hide Template button",()=>{
    templateAction.clickOnHideTemplateButton()
})

When("The user clicks on close Template button",()=>{
    templateAction.clickOnCloseButton()
})


When("The user Click on edit card button",()=>{
    templateAction.clickOnEditCardButton()
})
When("The user clicks on Hide from list button",()=>{
    templateAction.clickOnHideFromListButton()
})

Then("The Template should be hiden successfully",()=>{
    templateAssertion.checkTemplateIsHiden(listName)
})

afterEach(()=>{
    dataUtil.deleteBoard(boardId)
})