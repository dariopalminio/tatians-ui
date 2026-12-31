@data-entry @choose-options @checkbox
Feature: Checkbox Component
  As a developer using the UI library
  I want to verify the Checkbox component renders and interacts correctly
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Checkbox demo page

  # ── Interactive state ───────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Interactive checkbox toggles checked state on click
    Then the interactive checkbox should be visible
    And the interactive checkbox should not be checked
    When I click the interactive checkbox
    Then the interactive checkbox should be checked
    When I click the interactive checkbox
    Then the interactive checkbox should not be checked

  @sanity @regression
  Scenario: Interactive checkbox toggles on Space key press
    Then the interactive checkbox should be visible
    And the interactive checkbox should be enabled
    And the interactive checkbox should not be checked
    When I press Space on the interactive checkbox
    Then the interactive checkbox should be checked
    When I press Space on the interactive checkbox
    Then the interactive checkbox should not be checked

  # ── Disabled state ──────────────────────────────────────────────────────────

  @smoke @regression
  Scenario: Disabled checkbox is not interactable
    Then the disabled unchecked checkbox should be visible
    And the disabled unchecked checkbox should be disabled
    When I force-click the disabled unchecked checkbox
    Then the disabled unchecked checkbox should not be checked

  # ── Size variants ───────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: All size variants are visible
    Then the small checkbox should be visible
    And the medium checkbox should be visible
    And the large checkbox should be visible

  # ── Color variants ──────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: Primary color variant is checked and enabled
    Then the primary color checkbox should be visible
    And the primary color checkbox should be enabled
    And the primary color checkbox should be checked

  # ── Line-through style ──────────────────────────────────────────────────────

  @regression @ui
  Scenario: Line-through style is applied when checked
    When I ensure line-through mode is enabled
    And I click the interactive checkbox
    Then the interactive checkbox label should have line-through text decoration

  # ── Accessibility ────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: Checkbox page has no accessibility violations
    Then the checkbox page should have no accessibility violations
