import { Given , When , Then } from "cypress-cucumber-preprocessor/steps";
import dataUtils from "../../../support/dataUtils.cy";
import createCardActions from "../../../pageObjects/CreateCard/Actions.cy";
import createCardAssertions from "../../../pageObjects/CreateCard/Assertions.cy";
import sharedActions from "../../../pageObjects/Shared/Actions.cy";

const dataUtil = new dataUtils()
const cardAction = new createCardActions()
const cardAssertion = new createCardAssertions()
const sharedAction= new sharedActions()
const boardName = "cy-Board"
const cardName = "cy-card-title"
let boardId , boardUrl 

before(()=>{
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

When("The user Clicks on Add a card button",()=>{
    cardAction.clickOnAddACardButton()
})

When("The user types card title in card title input field",()=>{
    cardAction.typeCardNameInCardTitleInput(cardName)
})

When("The user clicks on add card button",()=>{
    cardAction.clickOnAddCardButton()
})

Then("The card should be created successfully",()=>{
    cardAssertion.checkCardTitleIsContain(cardName)
})

after(()=>{
    dataUtil.deleteBoard(boardId)
   
})