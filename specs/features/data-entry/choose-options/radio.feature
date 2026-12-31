@data-entry @choose-options @radio
Feature: Radio Component
  As a developer using the UI library
  I want to verify the Radio component renders and interacts correctly
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Radio demo page

  # ── Initial state ────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Interactive radio playground renders with correct initial state
    Then the radio heading should be visible
    And the monthly radio should be visible
    And the annual radio should be visible
    And the lifetime radio should be visible
    And the monthly radio should be checked
    And the annual radio should not be checked
    And the lifetime radio should not be checked
    And the selected value should show "monthly"

  # ── Selection ────────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Selecting annual plan updates the selected state
    When I select the "annual" plan
    Then the monthly radio should not be checked
    And the annual radio should be checked
    And the lifetime radio should not be checked
    And the selected value should show "annual"

  # ── Disabled state ───────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Disabled state disables all radio inputs
    When I enable disabled state from playground controls
    Then the monthly radio should be disabled
    And the annual radio should be disabled
    And the lifetime radio should be disabled
    And the monthly radio root should have attribute "data-disabled" with value ""
    And the monthly radio should be checked
    And the annual radio should not be checked
    And the selected value should show "monthly"

  # ── Readonly state ───────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Readonly state prevents selection changes
    When I enable readonly state from playground controls
    Then the monthly radio root should have attribute "data-readonly" with value ""
    And the annual radio root should have attribute "data-readonly" with value ""
    When I click the annual radio root
    Then the monthly radio should be checked
    And the annual radio should not be checked
    And the selected value should show "monthly"

  # ── Accessibility ────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: Radio page has no accessibility violations
    Then the radio page should have no accessibility violations
