@actions-and-dialogs @trigger-actions @button
Feature: Button Component
  As a developer using the UI library
  I want to verify the Button component renders correctly on the demo page
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Button demo page

  # ── Color variants ──────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Primary button is visible on the page
    Then the primary button should be visible
    And the primary button should have the CSS class "ui-button--primary"

  @regression @variation @ui
  Scenario: Secondary color variant is visible with correct class
    Then the "secondary" color variant button should be visible
    And the "secondary" color variant button should have the CSS class "ui-button--secondary"

  @regression @variation @ui
  Scenario: Danger color variant is visible with correct class
    Then the "danger" color variant button should be visible
    And the "danger" color variant button should have the CSS class "ui-button--danger"

  @regression @variation @ui
  Scenario: All 6 semantic color variants are visible with correct classes
    Then the following button variants should be visible
      | variant   |
      | default   |
      | primary   |
      | secondary |
      | success   |
      | warning   |
      | danger    |

  @regression @variation @ui
  Scenario: All color variants are visible
    Then the following button variants should be visible
      | variant   |
      | default   |
      | primary   |
      | secondary |
      | success   |
      | warning   |
      | danger    |

  @regression @ui
  Scenario: All color variants have distinct visual styles
    Then all 6 color variant buttons should have distinct background colors
    And none of the variant background colors should be transparent or white

  # ── Size variants ───────────────────────────────────────────────────────────

  @smoke @variation @ui
  Scenario: Small size button is visible with correct size class
    Then the "sm" size button should be visible
    And the "sm" size button should have the CSS class "ui-button--sm"

  @smoke @variation @ui
  Scenario: Medium size button is visible with correct size class
    Then the "md" size button should be visible
    And the "md" size button should have the CSS class "ui-button--md"

  @regression @variation @ui
  Scenario: Large size button is visible with correct size class
    Then the "lg" size button should be visible
    And the "lg" size button should have the CSS class "ui-button--lg"

  # ── Disabled state ──────────────────────────────────────────────────────────

  @regression @variation @a11y
  Scenario: Disabled button has correct state
    Then the disabled button should be visible
    And the disabled button should be disabled
    And the disabled button should have the CSS class "ui-button--disabled"
    And the disabled button should have attribute "aria-disabled" with value "true"

  # ── Custom testId ────────────────────────────────────────────────────────────

  @regression @variation
  Scenario: Button supports custom testId prop
    Then the primary button should be visible

  # ── Accessibility ────────────────────────────────────────────────────────────

  @smoke @a11y
  Scenario: Button renders as a semantic button element
    Then the primary button should render as a "BUTTON" element
