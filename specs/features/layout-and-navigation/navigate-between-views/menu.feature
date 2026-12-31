@layout-and-navigation @navigate-between-views @menu
Feature: Menu Component
  As a developer using the UI library
  I want to verify the Menu component renders in the sidebar and supports expand/collapse
  So that I can trust the component works as expected in a real application

  # ── Rendering and expand/collapse ────────────────────────────────────────────

  @smoke @happy
  Scenario: Menu renders in sidebar and supports expand/collapse
    Given I navigate to the Home page
    When I ensure the menu is visible
    Then the sidebar menu should be visible
    And the layout menu item should be visible
    When I click the actions menu toggle
    Then the button menu item should be visible

  # ── data-testid contract ─────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Menu supports data-testid contract
    Given I navigate to the Home page
    When I ensure the menu is visible
    Then the element with testId "ui-menu" should be visible
    And the element with testId "ui-menu-toggle-actions" should be visible
    And the element with testId "ui-menu-item-layout" should be visible
