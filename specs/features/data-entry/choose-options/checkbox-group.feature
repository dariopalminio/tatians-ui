@data-entry @choose-options @checkbox-group
Feature: CheckboxGroup Component
  As a developer using the UI library
  I want to verify the CheckboxGroup component renders and interacts correctly
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the CheckboxGroup demo page

  # ── Playground ──────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Cities playground renders with 5 checkboxes
    Then the cities checkbox group should be visible
    And the cities checkbox group should have 5 checkboxes

  @sanity @happy
  Scenario: Clicking a city checkbox changes its checked state
    Then the London checkbox should not be checked
    When I click the London checkbox
    Then the London checkbox should be checked

  # ── Orientation variants ────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: Vertical orientation group renders
    Then the vertical checkbox group should be visible

  @sanity @variation @ui
  Scenario: Horizontal orientation group renders
    Then the horizontal checkbox group should be visible

  # ── Color variants ──────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: All 6 color variants are visible
    Then all 6 checkbox group color variants should be visible
      | color     |
      | default   |
      | primary   |
      | secondary |
      | success   |
      | warning   |
      | danger    |

  # ── Disabled state ──────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Disabled group has aria-disabled and checkboxes are blocked
    Then the disabled checkbox group should be visible
    And the disabled checkbox group should have attribute "aria-disabled" with value "true"
    And the first checkbox in the disabled group should not change state on click

  # ── Validation ──────────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Validation group shows error message
    Then the validation checkbox group should be visible
    And the error message "Please select at least one option" should be visible

  # ── Accessibility ────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: CheckboxGroup page has no accessibility violations
    Then the checkbox group cities section should have no accessibility violations

  @regression @a11y
  Scenario Outline: The error message of a checkbox group is readable in the <theme> theme
    Given I use the <theme> theme
    Then the error message of the validation group should be readable

    Examples:
      | theme |
      | light |
      | dark  |
