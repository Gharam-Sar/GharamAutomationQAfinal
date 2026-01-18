Feature: Delete Card functionality

    Scenario: Validate that the user can delete a card by opening card
        Given The user has a board
        And The user navigates to a board
        When The user Clicks on the card
        And The user archives Card
        And The user clicks on delete button
        Then The card should be deleted successfully

    Scenario: Validate that the user can delete a card by archiving it using edit card button
        Given The user has a board
        And The user navigates to a board
        When The user Click on edit card button
        And The user Click on hide from list button
        And The user Click on board actions button
        And The user clicks on archived items button
        And The user clicks on delete archived item button        
        Then The card should be deleted successfully