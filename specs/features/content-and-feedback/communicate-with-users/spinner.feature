# Shared step reuse: this feature drives only "I navigate to the Spinner demo page"
# from spinner.steps.ts. Every Then assertion reuses the generic element steps
# owned by link.steps.ts ("the element {string} should be visible", "... should
# have the CSS class {string}", "... should have attribute {string} with value {string}").

@content-and-feedback @communicate-with-users @spinner
Feature: Spinner Component
  As a developer using the UI library
  I want to verify the Spinner component shows a loading indicator with size and color variants
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Spinner demo page

  # ── Default render ───────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Spinner renders with default props
    Then the element "spinner-default" should be visible
    And the element "spinner-default" should have attribute "role" with value "status"
    And the element "spinner-default" should have attribute "aria-label" with value "Cargando"
    And the element "spinner-default" should have the CSS class "ui-spinner--md"

  # ── Custom className ─────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Spinner with a custom className keeps its base styling
    Then the element "spinner-custom-class" should be visible
    And the element "spinner-custom-class" should have the CSS class "ui-spinner"
    And the element "spinner-custom-class" should have the CSS class "custom-loader"

  # ── Size variants ────────────────────────────────────────────────────────────

  @sanity @variation
  Scenario Outline: Spinner with size "<size>" is visible with the matching class
    Then the element "spinner-size-<size>" should be visible
    And the element "spinner-size-<size>" should have the CSS class "ui-spinner--<size>"

    Examples:
      | size |
      | sm   |
      | md   |
      | lg   |

  # ── Color variants ───────────────────────────────────────────────────────────

  @sanity @variation
  Scenario Outline: Spinner with color "<color>" is visible with the matching class
    Then the element "spinner-color-<color>" should be visible
    And the element "spinner-color-<color>" should have the CSS class "ui-spinner--<color>"

    Examples:
      | color     |
      | default   |
      | primary   |
      | secondary |
      | warning   |
      | danger    |
      | success   |
