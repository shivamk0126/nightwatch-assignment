Feature: Automation Page Testing

  @automation
  Scenario: Validate automation page title
    Given I open the automation page
    Then the page title should contain "Automation"

  Scenario: Validate automation page links
    Given I open the automation page
    Then I validate all key link redirects and texts 

  Scenario: Validate automation page console logs
    Given I open the automation page
    Then I should not see any console errors  
