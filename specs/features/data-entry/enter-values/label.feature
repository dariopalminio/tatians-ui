# Shared step reuse: every "the element {string} should be visible / should have the
# CSS class {string} / should have text {string} / should have attribute {string} with
# value {string}" assertion below is the generic element step owned by link.steps.ts.
# The steps that reach the required indicator (.ui-label__required) and the computed
# colour of a label live in label.steps.ts, backed by LabelPage.

@data-entry @enter-values @label
Feature: Label Component
  As a developer using the UI library
  I want to verify the Label component communicates the required, disabled and invalid
  states of its associated control
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Label demo page

  # ── E2E-001 — Required label shows the asterisk indicator (AC-1) ─────────────

  @smoke @happy
  Scenario: Required label shows an accessible asterisk next to its text
    Then the element "label-required" should be visible
    And the element "label-required" should have attribute "for" with value "label-required-input"
    And the element "label-required" should have the CSS class "ui-label--required"
    And the required indicator of the label "label-required" should be visible
    And the required indicator of the label "label-required" should have attribute "aria-label" with value "required"

  # ── E2E-002 — Invalid label is styled with the danger colour (AC-2) ──────────

  @sanity @happy
  Scenario: Invalid label stays legible and is rendered in the danger colour
    Then the element "label-invalid" should be visible
    And the element "label-invalid" should have the CSS class "ui-label--invalid"
    And the element "label-invalid" should have text "Password"
    And the label "label-invalid" should render in a different colour than the label "label-default"

  # ── E2E-003 / E2E-004 / E2E-005 — State classes (AC-3) ──────────────────────

  @sanity @variation
  Scenario Outline: Label with state "<state>" is visible with the matching class
    Then the element "label-<state>" should be visible
    And the element "label-<state>" should have the CSS class "ui-label--<state>"

    Examples:
      | state    |
      | required |
      | disabled |
      | invalid  |

  # ── E2E-006 — Required indicator suppressed by hideRequiredIndicator ────────

  @regression @behaviour
  Scenario: Required label with the indicator hidden keeps its state class but shows no asterisk
    Then the element "label-required-hidden-indicator" should be visible
    And the element "label-required-hidden-indicator" should have the CSS class "ui-label--required"
    And the label "label-required-hidden-indicator" should render no required indicator
