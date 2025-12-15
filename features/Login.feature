@smoke
Feature: Google Search

  Scenario: Search text in Google
    Given I open Google
    When I search for "Playwright Cucumber"
    Then results should be displayed