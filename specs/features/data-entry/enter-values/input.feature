@data-entry @enter-values @input
Feature: Input Component
  As a developer using the UI library
  I want to verify the Input component renders and behaves correctly on the demo page
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Input demo page

  # ── Variants ────────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Outline variant renders with correct class
    Then the outline input should be visible
    And the outline input should have the CSS class "ui-input--outline"

  @sanity @variation @ui
  Scenario: Filled variant renders with correct class
    Then the filled input should be visible
    And the filled input should have the CSS class "ui-input--filled"

  @sanity @variation @ui
  Scenario: Flushed variant renders with correct class
    Then the flushed input should be visible
    And the flushed input should have the CSS class "ui-input--flushed"

  @sanity @variation @ui
  Scenario: Unstyled variant renders with correct class
    Then the unstyled input should be visible
    And the unstyled input should have the CSS class "ui-input--unstyled"

  # ── Sizes ───────────────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: Small size input has correct class and height
    Then the "sm" size input should be visible
    And the "sm" size input should have the CSS class "ui-input--sm"
    And the "sm" size input should have a computed height of "32px"

  @smoke @variation @ui
  Scenario: Medium size input has correct class and height
    Then the "md" size input should be visible
    And the "md" size input should have the CSS class "ui-input--md"
    And the "md" size input should have a computed height of "40px"

  @sanity @variation @ui
  Scenario: Large size input has correct class and height
    Then the "lg" size input should be visible
    And the "lg" size input should have the CSS class "ui-input--lg"
    And the "lg" size input should have a computed height of "48px"

  # ── States ──────────────────────────────────────────────────────────────────

  @smoke @regression
  Scenario: Invalid input has error styling and aria-invalid attribute
    Then the invalid input should be visible
    And the invalid input should have the CSS class "ui-input--invalid"
    And the invalid input field should have attribute "aria-invalid" with value "true"

  @smoke @regression
  Scenario: Disabled input is not interactive
    Then the disabled input should be visible
    And the disabled input should have the CSS class "ui-input--disabled"
    And the disabled input field should be disabled

  @sanity @regression
  Scenario: Readonly input is not editable
    Then the readonly input should be visible
    And the readonly input field should be readonly

  # ── Password toggle ─────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Password toggle switches between password and text types
    Then the password input field should have type "password"
    When I click the password visibility toggle
    Then the password input field should have type "text"
    When I click the password visibility toggle
    Then the password input field should have type "password"

  # ── Icons ───────────────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: Left icon renders
    Then the left-icon input should be visible
    And the left icon element should be visible

  @sanity @variation @ui
  Scenario: Right icon renders
    Then the right-icon input should be visible
    And the right icon element should be visible

  # ── Keyboard navigation ─────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Input can receive keyboard focus
    When I focus the outline input field
    Then the outline input field should be focused

  @smoke @happy
  Scenario: Input accepts typed text
    When I type "Hello World" into the outline input
    Then the outline input should have value "Hello World"

  # ── Label association ───────────────────────────────────────────────────────

  @sanity @a11y
  Scenario: Clicking email label focuses the email input
    Then the email label should be visible
    When I click the email label
    Then the email input should be focused

  @sanity @a11y
  Scenario: Clicking username label focuses the username input
    Then the username label should be visible
    When I click the username label
    Then the username input should be focused

  # ── Helper text & errors ────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Helper text is visible with correct class
    Then the helper text should be visible
    And the helper text should have the CSS class "ui-helper-text"

  @sanity @regression
  Scenario: Error message is visible with error class
    Then the error text should be visible
    And the error text should have the CSS class "ui-helper-text--error"

  # ── Loading state ───────────────────────────────────────────────────────────

  @sanity @variation
  Scenario: Loading input shows spinner
    Then the loading input should be visible
    And the loading spinner should be visible

  # ── Border radius variants ──────────────────────────────────────────────────

  @regression @variation @ui
  Scenario: All radius variants render with correct classes
    Then all input radius variants should be visible and have correct classes
      | radius | class                   |
      | none   | ui-input--radius-none   |
      | sm     | ui-input--radius-sm     |
      | md     | ui-input--radius-md     |
      | lg     | ui-input--radius-lg     |
      | full   | ui-input--radius-full   |

  # ── ARIA attributes ─────────────────────────────────────────────────────────

  @sanity @a11y
  Scenario: Invalid input has aria-invalid attribute
    Then the invalid input field should have attribute "aria-invalid" with value "true"

  @sanity @a11y
  Scenario: Required input has required attribute
    Then the required input field should have the "required" attribute

  # ── Accessibility ────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: Input demo section has no accessibility violations
    Then the input demo section should have no accessibility violations

  @regression @a11y
  Scenario Outline: The error message of an input is readable in the <theme> theme
    Given I use the <theme> theme
    Then the error message of the invalid input should be readable

    Examples:
      | theme |
      | light |
      | dark  |
