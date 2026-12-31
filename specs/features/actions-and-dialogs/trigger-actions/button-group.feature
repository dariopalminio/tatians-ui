@actions-and-dialogs @trigger-actions @button-group
Feature: ButtonGroup Component
  As a developer using the UI library
  I want to verify the ButtonGroup component renders correctly on the demo page
  So that I can trust grouped button interactions work as expected in a real application

  Background:
    Given I navigate to the ButtonGroup demo page

  # ── Text group ──────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Text button group renders with Save, Cancel and Delete buttons
    Then the text button group container should be visible
    And the "Save" button in the text group should be visible
    And the "Cancel" button in the text group should be visible
    And the "Delete" button in the text group should be visible

  # ── Icon toolbar ────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Icon-only toolbar renders with bold, italic and underline buttons
    Then the icon toolbar group should be visible
    And the "bold" toolbar button should be visible
    And the "italic" toolbar button should be visible
    And the "underline" toolbar button should be visible

  # ── Clickability ─────────────────────────────────────────────────────────────

  @regression @happy
  Scenario: Text group buttons are individually clickable
    When the user clicks the "Save" button in the text group
    And the user clicks the "Cancel" button in the text group
    And the user clicks the "Delete" button in the text group
    Then the text button group container should be visible

  # ── Alignment toolbar ────────────────────────────────────────────────────────

  @regression @variation @ui
  Scenario: Alignment toolbar renders left, center and right buttons
    Then the "left" alignment button should be visible
    And the "center" alignment button should be visible
    And the "right" alignment button should be visible

  # ── Disabled state ──────────────────────────────────────────────────────────

  @regression @variation @a11y
  Scenario: Disabled button group has aria-disabled attribute
    Then the disabled button group container should be visible
    And the disabled bold button should be disabled
    And the disabled bold button should have attribute "aria-disabled" with value "true"

  # ── Size variants ────────────────────────────────────────────────────────────

  @regression @variation @ui
  Scenario: Size variants sm, md and lg all render in the group
    Then the "small" grouped button should be visible
    And the "medium" grouped button should be visible
    And the "large" grouped button should be visible

  # ── Color variants ───────────────────────────────────────────────────────────

  @regression @variation @ui
  Scenario: Color variants have correct CSS classes
    Then the "primary" color grouped button should be visible
    And the "primary" color grouped button should have the CSS class "ui-button--primary"
    And the "secondary" color grouped button should be visible
    And the "secondary" color grouped button should have the CSS class "ui-button--secondary"
    And the "danger" color grouped button should be visible
    And the "danger" color grouped button should have the CSS class "ui-button--danger"

  # ── Accessibility ─────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: ButtonGroup text section has no accessibility violations
    Then the button group text section should have no accessibility violations
