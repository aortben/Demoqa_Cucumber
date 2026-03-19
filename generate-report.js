const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "cypress/reports/cucumber-json/", 
  reportPath: "cypress/reports/cucumber-html/", 
  metadata: {
    browser: {
      name: "chrome",
      version: "latest",
    },
    device: "Local Test Machine",
    platform: {
      name: "windows",
      version: "10",
    },
  },
  customData: {
    title: "Información de la Ejecución",
    data: [
      { label: "Proyecto", value: "DemoQA Automation" },
      { label: "Entorno", value: "Producción" },
      { label: "QA", value: "Álvaro Ortega" }
    ],
  },
});