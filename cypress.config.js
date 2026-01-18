const { defineConfig } = require("cypress");
const cucumber = require("cypress-cucumber-preprocessor").default;

module.exports = defineConfig({
  e2e: {
    specPattern: "**/*.feature",

    setupNodeEvents(on, config) {
       on("file:preprocessor", cucumber());
    },
    baseUrl:"https://trello.com/",
    chromeWebSecurity: false,
    failOnStatusCode: false,
    screenshotOnRunFailure : false,
    screenshotsFolder:"screenshots",
    trashAssetsBeforeRuns:true,    


  },
});
