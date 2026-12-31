@demo-experience @discover-library @home-hero-a11y
Feature: Home Hero Accessibility
  As a developer using the UI library
  I want the home page to expose correct semantic landmarks and keyboard navigation
  So that users with assistive technologies can navigate the page effectively

  @smoke @a11y
  Scenario: Home page exposes semantic landmarks and visible keyboard focus
    Given I navigate to the Home page
    Then the main topbar should be visible
    And the main landmark should be visible
    And the main footer should be visible
    And the skip link should be visible
    When I press Tab
    Then the active element should not be the body

  @regression @a11y
  Scenario: Hero section has no critical accessibility violations
    Given I navigate to the Home page
    Then the hero section should have no critical accessibility violations
