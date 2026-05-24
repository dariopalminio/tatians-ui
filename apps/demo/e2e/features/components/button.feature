@button
Feature: Button Component
  As a developer using the UI library
  I want to verify the Button component renders correctly on the demo page
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Button demo page

  @smoke
  Scenario: Primary button is visible on the page
    Then the primary button should be visible
    And the primary button should have the CSS class "ui-button--primary"

  @smoke
  Scenario: Button renders as a semantic button element
    Then the primary button should render as a "BUTTON" element

  @core
  Scenario: All color variants are visible
    Then the following button variants should be visible
      | variant   |

  @full
  Scenario: All color variants are visible
    Then the following button variants should be visible
      | variant   |
      | default   |
      | primary   |
      | secondary |
      | success   |
      | warning   |
      | danger    |

  @full
  Scenario: Disabled button has correct state
    Then the disabled button should be visible
    And the disabled button should be disabled
    And the disabled button should have the CSS class "ui-button--disabled"
    And the disabled button should have attribute "aria-disabled" with value "true"
