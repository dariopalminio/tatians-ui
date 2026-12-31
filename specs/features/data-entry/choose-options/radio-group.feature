@data-entry @choose-options @radio-group
Feature: RadioGroup Component
  As a developer using the UI library
  I want to verify the RadioGroup component renders and interacts correctly
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the RadioGroup demo page

  # ── Playground ──────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Playground renders with 3 radio options
    Then the radio group playground should be visible
    And the monthly option should be visible
    And the annual option should be visible
    And the lifetime option should be visible

  @smoke @happy
  Scenario: Selecting a plan updates the description text
    When I select the annual radio option
    Then the annual radio option should be checked
    And the monthly radio option should not be checked
    And the text "annual" should be visible

  # ── Orientation variants ────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: Vertical orientation group renders with radio inputs
    Then the vertical radio group should be visible
    And the vertical radio group should have at least one radio input

  @sanity @variation @ui
  Scenario: Horizontal orientation group renders with radio inputs
    Then the horizontal radio group should be visible
    And the horizontal radio group should have at least one radio input

  # ── Disabled state ──────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Disabled group radio inputs are disabled
    Then the disabled radio group should be visible
    And the first radio in the disabled group should be disabled

  # ── Readonly state ──────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Readonly group shows a selected state
    Then the readonly radio group should be visible
    And at least one radio in the readonly group should be checked

  # ── Invalid state ───────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Invalid group shows error message
    Then the invalid radio group should be visible
    And the text "Campo requerido" should be visible

  # ── Render prop ─────────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Render-prop group renders without errors
    Then the render-prop radio group should be visible
    And the render-prop group should have at least one radio input

  # ── Accessibility ────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: RadioGroup page has no accessibility violations
    Then the radio group demo section should have no accessibility violations
