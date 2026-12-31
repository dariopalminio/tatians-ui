@content-and-feedback @present-content @code
Feature: Code Component
  As a developer using the UI library
  I want to verify the Code component renders inline code correctly from the library
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Code demo page

  # ── Demo page ─────────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Code demo page renders
    Then the page heading "Code" at level 1 should be visible

  # ── Inline rendering ──────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Inline code element renders with correct tag and text
    Then the code element "demo-install" should be visible
    And the code element "demo-install" should have text "npm install @tatians-react-ui-lib/ui"
    And the code element "demo-install" should render as a "code" element

  @sanity @regression
  Scenario: Code element has base ui-code class
    Then the code element "demo-install" should have the CSS class "ui-code"

  @sanity @regression
  Scenario: Special characters render as literal text
    Then the code element "demo-special-obj" should contain text "{ key: 'value', count: 42 }"
    And the code element "demo-special-jsx" should contain text "<Component"
    And the code element "demo-special-arrow" should contain text "(x) => x * 2"

  @sanity @regression
  Scenario: Empty Code renders without error
    Then the code element "demo-empty" should be visible

  @regression
  Scenario: Multiple inline instances render independently
    Then the code element "demo-multi-1" should have text "Card"
    And the code element "demo-multi-2" should have text "CardHeader"
    And the code element "demo-multi-3" should have text "CardBody"
    And the code element "demo-multi-4" should have text "CardFooter"

  # ── Radius variants ───────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Default radius is md with correct attributes
    Then the code element "demo-install" should have attribute "data-radius" with value "md"
    And the code element "demo-install" should have the CSS class "ui-code--radius-md"

  @regression @variation @ui
  Scenario: All radius variants render with correct data-radius and class
    Then all code radius variants should be visible with correct attributes
      | radius | class              |
      | none   | ui-code--radius-none |
      | sm     | ui-code--radius-sm   |
      | md     | ui-code--radius-md   |
      | lg     | ui-code--radius-lg   |
      | full   | ui-code--radius-full |

  # ── Navigation ────────────────────────────────────────────────────────────────

  @regression
  Scenario: Code page is reachable from sidebar menu
    Given I navigate to the Home page
    When I open the sidebar if collapsed
    And I click the sidebar menu item "ui-menu-item-code"
    Then the page heading "Code" at level 1 should be visible
