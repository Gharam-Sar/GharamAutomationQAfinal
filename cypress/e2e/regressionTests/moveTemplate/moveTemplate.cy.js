import { Given , When , Then } from "cypress-cucumber-preprocessor/steps";
import dataUtils from "../../../support/dataUtils.cy";

import sharedActions from "../../../pageObjects/Shared/Actions.cy";
import moveTemplateActions from "../../../pageObjects/MoveTemplate/Actions.cy";
import moveTemplateAssertions from "../../../pageObjects/MoveTemplate/Assertions.cy";

const dataUtil = new dataUtils()
const templateAction = new moveTemplateActions()
const templateAssertion = new moveTemplateAssertions()
const sharedAction= new sharedActions()
const boardName = "cy-Board"
const cardName = "cy-card-title"
const templateTitle = "template-title"
const listName = "Done"
let boardId , boardUrl , listID , cardID
const dataTransfer = new DataTransfer()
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
When("The user clicks on Move Template button",()=>{
    templateAction.clickOnMoveTemplateButton()
})
When("The user selects a list to Move Template to",()=>{
    templateAction.selectListToMoveTemplate(listName)
})
When("The user clicks on Move button",()=>{
    templateAction.clickOnMoveButton()
})

When("The user Click Template header button",()=>{
    templateAction.clickOnTemplateHeaderButton()
})

When("The user Click on edit card button",()=>{
    templateAction.clickOnEditCardButton()
})
When("The user Click on move card button",()=>{
    templateAction.clickOnMoveCardButton()
})


Then("The Template should be moved successfully",()=>{
    templateAssertion.checkTemplateIsMoved(listName)
})

afterEach(()=>{
    dataUtil.deleteBoard(boardId)

})