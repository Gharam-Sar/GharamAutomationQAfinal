import { Given , When , Then } from "cypress-cucumber-preprocessor/steps";
import dataUtils from "../../../support/dataUtils.cy";
import deleteCardActions from "../../../pageObjects/DeleteCard/Actions.cy";
import deleteCardAssertions from "../../../pageObjects/DeleteCard/Assertions.cy";
import sharedActions from "../../../pageObjects/Shared/Actions.cy";

const dataUtil = new dataUtils()
const cardAction = new deleteCardActions()
const cardAssertion = new deleteCardAssertions()
const sharedAction= new sharedActions()
const boardName = "cy-Board"
const cardName = "cy-card-title"
let boardId , boardUrl , listID, cardID

beforeEach(()=>{
    cy.loginToTrello()
    dataUtil.createBoard(boardName).then((response)=>{
        boardId = response.body.id
        boardUrl = response.body.url
    })
    cy.wait(3000)
    
})

Given("The user has a board",()=>{
    dataUtil.getBoardList(boardId).then((response)=>{
        listID = response.body[0].id
    })


})

Given("The user navigates to a board",()=>{

    dataUtil.createCard(listID,cardName).then((response)=>{
        cardID = response.body.id
    })

    sharedAction.openBoard(boardUrl)

    sharedAction.takeScreenshot()

})


When("The user Clicks on the card",()=>{
    cardAction.clickOnCardButton()
})

When("The user archives Card",()=>{
    cardAction.archiveCard()
})

When("The user clicks on delete button",()=>{
    cardAction.clickOnDeleteCardButton()
})

When("The user Click on edit card button",()=>{
    cardAction.clickOnEditCardButton()
})

When("The user Click on hide from list button",()=>{
    cardAction.clickOnHideFromListButton()
})

When("The user Click on board actions button",()=>{
    cardAction.clickOnBoardActionsButton()
})

When("The user clicks on archived items button",()=>{
    cardAction.clickOnArchivedItemsButton()
})

When("The user clicks on delete archived item button",()=>{
    cardAction.clickOnDeleteArchivedButton()
})


Then("The card should be deleted successfully",()=>{
    cardAssertion.checkCardIsDeleted(cardName)
})

afterEach(()=>{
    dataUtil.deleteBoard(boardId)

})