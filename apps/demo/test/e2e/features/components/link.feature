@link
Feature: Link Component
  As a developer using the UI library
  I want to verify the Link component renders correctly with all variants and states
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Link demo page

  # ── Demo page ─────────────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Link demo page renders
    Then the page heading "Link" at level 1 should be visible

  # ── Semantic rendering ────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Link renders as anchor element by default
    Then the element "demo-basic-internal" should be visible
    And the element "demo-basic-internal" should render as a "a" element

  @sanity @regression
  Scenario: Link has base ui-link class
    Then the element "demo-basic-internal" should have the CSS class "ui-link"

  @sanity @regression
  Scenario: Link renders children text
    Then the element "demo-basic-internal" should have text "documentación"

  @sanity @regression
  Scenario: Link has correct href attribute
    Then the element "demo-basic-internal" should have attribute "href" with value "/docs"

  # ── Color variants ────────────────────────────────────────────────────────────

  @regression @variation @ui
  Scenario: All color variants render with correct classes
    Then all link color variants should be visible with correct classes
      | color     | class                          |
      | foreground| ui-link--color-foreground      |
      | primary   | ui-link--color-primary         |
      | secondary | ui-link--color-secondary       |
      | success   | ui-link--color-success         |
      | warning   | ui-link--color-warning         |
      | danger    | ui-link--color-danger          |

  # ── Size variants ─────────────────────────────────────────────────────────────

  @regression @variation @ui
  Scenario: All size variants render with correct classes
    Then all link size variants should be visible with correct classes
      | size | class             |
      | sm   | ui-link--size-sm  |
      | md   | ui-link--size-md  |
      | lg   | ui-link--size-lg  |

  # ── Underline modes ───────────────────────────────────────────────────────────

  @regression @variation @ui
  Scenario: All underline mode variants render with correct classes
    Then all link underline variants should be visible with correct classes
      | mode   | class                     |
      | none   | ui-link--underline-none   |
      | hover  | ui-link--underline-hover  |
      | always | ui-link--underline-always |
      | active | ui-link--underline-active |
      | focus  | ui-link--underline-focus  |

  # ── isExternal ───────────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: External link has target=_blank and rel=noopener noreferrer
    Then the element "demo-external-valid" should have attribute "target" with value "_blank"
    And the element "demo-external-valid" should have attribute "rel" with value "noopener noreferrer"

  @regression @regression
  Scenario: External link without href does not have target=_blank
    Then the element "demo-external-no-href" should not have attribute "target" with value "_blank"

  # ── isDisabled ────────────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Disabled link has aria-disabled and no href
    Then the element "demo-disabled" should have attribute "aria-disabled" with value "true"
    And the element "demo-disabled" should not have the "href" attribute

  @sanity @regression
  Scenario: Disabled link has ui-link--disabled class
    Then the element "demo-disabled" should have the CSS class "ui-link--disabled"

  @regression @regression
  Scenario: Disabled external link does not open new tab
    Then the element "demo-ext-disabled" should not have attribute "target" with value "_blank"
    And the element "demo-ext-disabled" should have attribute "aria-disabled" with value "true"

  # ── isBlock ───────────────────────────────────────────────────────────────────

  @regression @regression
  Scenario: Block link has ui-link--block class
    Then the element "demo-block-1" should have the CSS class "ui-link--block"

  # ── Polymorphic as prop ───────────────────────────────────────────────────────

  @regression @regression
  Scenario: as='span' renders a span element
    Then the element "demo-as-span" should render as a "span" element
    And the element "demo-as-span" should have the CSS class "ui-link"

  @regression @regression
  Scenario: as='button' renders a button element
    Then the element "demo-as-button" should render as a "button" element
    And the element "demo-as-button" should have the CSS class "ui-link"

  # ── Navigation ────────────────────────────────────────────────────────────────

  @regression @regression
  Scenario: Link page is reachable from sidebar menu
    Given I navigate to the Home page
    When I open the sidebar if collapsed
    And I click the sidebar menu item "ui-menu-item-link"
    Then the page heading "Link" at level 1 should be visible
