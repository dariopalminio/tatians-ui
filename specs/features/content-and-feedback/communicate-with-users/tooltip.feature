@content-and-feedback @communicate-with-users @tooltip
Feature: Tooltip Component
  As a developer using the UI library
  I want to verify the Tooltip component shows and hides correctly on hover
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Tooltip demo page

  # ── Page render ───────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Tooltip page renders without errors
    Then the heading matching "tooltip component" should be visible

  # ── Hover activation ─────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Tooltip shows on hover over trigger with delay=0
    When I hover over the first tooltip trigger
    Then the first tooltip should be visible

  @sanity @happy
  Scenario: Tooltip hides when mouse leaves trigger
    When I hover over the first tooltip trigger
    Then the first tooltip should be visible
    When I move the mouse away from the trigger
    Then the first tooltip should not be visible

  # ── Placement ─────────────────────────────────────────────────────────────────

  @regression @variation @ui
  Scenario: Top placement tooltip has correct CSS class
    When I hover over the first tooltip trigger
    Then the first tooltip should be visible
    And the first tooltip should have the CSS class "ui-tooltip__content--top"

  # ── data-testid ──────────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Tooltip content renders with data-testid attribute
    When I hover over the first tooltip trigger
    Then a tooltip content element with testId ending in "-content" should be visible

  # ── isDisabled ───────────────────────────────────────────────────────────────

  @regression
  Scenario: Disabled tooltip does not appear on hover
    When I hover over the trigger in the disabled section
    Then no tooltip should be visible

  # ── ARIA ──────────────────────────────────────────────────────────────────────

  @sanity @a11y
  Scenario: Visible tooltip has role='tooltip'
    When I hover over the first tooltip trigger
    Then the first tooltip should be visible
    And the first tooltip should have attribute "role" with value "tooltip"

  @regression @a11y
  Scenario: Visible tooltip content has an id attribute
    When I hover over the first tooltip trigger
    Then the first tooltip should be visible
    And the first tooltip should have a non-empty id attribute

  # ── Escape key ───────────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Pressing Escape closes the tooltip
    When I hover over the first tooltip trigger
    Then the first tooltip should be visible
    When I press the Escape key
    Then the first tooltip should not be visible
