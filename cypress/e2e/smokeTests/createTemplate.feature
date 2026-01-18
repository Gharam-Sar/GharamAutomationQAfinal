Feature: Create Template functionality

    Scenario: Validate that the user can create a Template using new template button
        Given The user navigates to the board
        When The user Clicks on create from Template button
        And The user Clicks on create a new Template button
        And The user types Template title in Template title input field
        And The user clicks on add button
        Then The Template should be created successfully

    Scenario: Validate that the user can create a Template by creating card and using make template button
        Given The user navigates to the board
        When The user creates card
        And The user Clicks on created card
        And The user Clicks on card actions button
        And The user clicks on make template button
        Then The Template should be created successfully