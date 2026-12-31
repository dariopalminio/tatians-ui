@content-and-feedback @present-content @divider
Feature: Divider Component
  As a developer using the UI library
  I want to verify the Divider component renders correctly on the demo page
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Divider demo page

  # ── Orientation variants ────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Horizontal divider renders with correct CSS class
    Then the horizontal divider should be visible
    And the horizontal divider should have the CSS class "ui-divider"

  @sanity @variation @ui
  Scenario: Vertical divider renders
    Then the vertical divider should be visible

  # ── Semantic element rendering ──────────────────────────────────────────────

  @sanity @regression
  Scenario: Divider rendered as hr element
    Then the "divider-demo-as-hr" divider should be visible
    And the "divider-demo-as-hr" divider should render as a "HR" element

  @sanity @regression
  Scenario: Divider rendered as div element
    Then the "divider-demo-as-div" divider should be visible
    And the "divider-demo-as-div" divider should render as a "DIV" element

  # ── Accessibility ────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: Divider page has no accessibility violations
    Then the divider page should have no accessibility violations
