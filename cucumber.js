module.exports = {
  default: {
    require: [
      "StepDefinations/**/*.js",
      "Support/**/*.js"
    ],
    format: [
      "progress",
      "html:reports/cucumber-report.html"
    ],
    paths: [
      "features/**/*.feature"
    ],
    publishQuiet: true
  }
};
