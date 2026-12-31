@demo-experience @discover-library @home-features-principles
Feature: Home Features and Principles Sections
  As a visitor on the demo site
  I want the features and principles sections to render with their headings and content
  So that I can understand the library's design philosophy

  @smoke @happy
  Scenario: Features and principles sections render with correct content
    Given I navigate to the Home page
    Then the features section should be visible
    And the features section should contain the heading "Built for the Modern Web"
    And the principles section should be visible
    And the principles section should contain the heading "Core Principles"
    And the principles section should contain the text "Accessibility First"
