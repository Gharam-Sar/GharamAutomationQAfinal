Feature: Move Template functionality

    Scenario: Validate that the user can Move a Template to any list by opening the template and using Template Actions
        Given The user navigates to the board
        When The user creates a Template
        And The user Clicks on created Template
        And The user Click Template Actions button
        And The user clicks on Move Template button
        And The user selects a list to Move Template to
        And The user clicks on Move button
        Then The Template should be moved successfully

    Scenario: Validate that the user can Move a Template to any list by opening the template and using Template header button
        Given The user navigates to the board
        When The user creates a Template
        And The user Clicks on created Template
        And The user Click Template header button
        And The user selects a list to Move Template to
        And The user clicks on Move button
        Then The Template should be moved successfully

    Scenario: Validate that the user can Move a Template to any list using edit card button
        Given The user navigates to the board
        When The user creates a Template
        And The user Click on edit card button
        And The user Click on move card button
        And The user selects a list to Move Template to
        And The user clicks on Move button
        Then The Template should be moved successfully
