const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    chromeWebSecurity: false,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    specPattern: "cypress/e2e/**/*.{js,jsx,ts,tsx,feature}",

      baseUrl: "https://demowebshop.tricentis.com/",
      viewportHeight: 900,
      viewportWidth: 1500,
      watchForFileChanges: false,
      defaultCommandTimeout:15000,
      responseTimeout:30000,
      requestTimeout:30000
  },
    
});
