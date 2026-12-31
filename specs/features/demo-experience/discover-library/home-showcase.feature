@demo-experience @discover-library @home-showcase
Feature: Home Showcase Section
  As a visitor on the demo site
  I want the components showcase section to display representative UI components
  So that I can get a visual preview of the library's capabilities

  @smoke @happy
  Scenario: Showcase section renders with representative components
    Given I navigate to the Home page
    Then the components section should be visible
    And the components section should contain the heading "Crafted Components"
    And the showcase should have a visible primary button
    And the showcase should have a card image preview
    And the showcase should show the alert text "Changes saved successfully"
