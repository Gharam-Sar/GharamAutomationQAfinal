Feature: Hide Template functionality

    Scenario: Validate that the user can Hide a Template from a list by opening the template
        Given The user navigates to the board
        When The user creates a Template
        And The user Clicks on created Template
        And The user Click Template Actions button
        And The user clicks on Hide Template button
        And The user clicks on close Template button
        Then The Template should be hiden successfully

    Scenario: Validate that the user can Hide a Template from a list using edit card button
        Given The user navigates to the board
        When The user creates a Template
        And The user Click on edit card button
        And The user clicks on Hide from list button
        Then The Template should be hiden successfully