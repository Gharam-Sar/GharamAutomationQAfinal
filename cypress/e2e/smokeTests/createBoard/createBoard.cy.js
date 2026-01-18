/// <reference types ="cypress" />

import { Given , When , Then } from "cypress-cucumber-preprocessor/steps";
import createBoardActions from "../../../pageObjects/CreateBoard/Actions.cy";
import createBoardAssertions from "../../../pageObjects/CreateBoard/Assertions.cy";
import sharedAssertions from "../../../pageObjects/Shared/Assertions.cy";


const createBoardAction = new createBoardActions()
const createBoardAssertion = new createBoardAssertions()

const boardTitle = "board-cy";

Given("The user login to trello website",()=>{
    cy.loginToTrello()
    cy.wait(6000)
})

When("Clicks on create button in navbar",()=>{
    createBoardAction.clickOnCreateButtonInNavBar()
})

When("Choose create board option",()=>{
    createBoardAction.clickOnCreateBoardButton()
})

When("Types board name in board title field",()=>{
    
    createBoardAction.typeBoardNameInBoardTitleInputField(boardTitle)
})

When("Clicks on create button",()=>{
    createBoardAction.clickOnCreateButton()
})

Then("The board should be created successfully",()=>{
    cy.wait(8000)
    createBoardAssertion.checkURLIsContain(boardTitle).checkBoardNameIsContain(boardTitle)
})

after(()=>{
    cy.deleteBoard()
})