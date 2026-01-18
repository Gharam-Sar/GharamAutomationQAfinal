Feature: Update Template functionality

    Scenario: Validate that the user can update a Template name by clicking on Template
        Given The user navigates to the board
        When The user creates a Template
        And The user Clicks on created Template
        And The user types new Template title in Template title input field
        And The user clicks on close Template button
        Then The Template should be updated successfully

    Scenario: Validate that the user can update a Template name using edit card button
        Given The user navigates to the board
        When The user creates a Template
        And The user Clicks on edit card button
        And The user Clicks on open card button
        And The user types new Template title in Template title input field
        And The user clicks on close Template button
        Then The Template should be updated successfully