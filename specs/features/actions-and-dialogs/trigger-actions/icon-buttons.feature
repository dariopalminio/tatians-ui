@actions-and-dialogs @trigger-actions @icon-buttons
Feature: Icon Button Components Integration
  As a developer using the UI library
  I want to verify icon-only buttons, button groups, and MenuBarIcon work together
  So that I can trust the integrated icon button functionality works correctly

  Background:
    Given I navigate to the Icon Buttons demo page

  # ── Button isIconOnly - keyboard accessibility ───────────────────────────────

  @smoke @a11y
  Scenario: Icon-only button is keyboard accessible via Enter and Space keys
    Then the icon-only button should be visible
    When I focus the icon-only button
    Then the icon-only button should be focused
    And the icon-only button should be activatable via Enter key
    And the icon-only button should be activatable via Space key

  @sanity @a11y
  Scenario: Icon-only button meets WCAG 2.5.5 minimum touch target (44x44px)
    Then the icon-only button should be visible
    And the icon-only button should have the CSS class "ui-button--icon-only"
    And the icon-only button should have a minimum width of 44 pixels
    And the icon-only button should have a minimum height of 44 pixels

  # ── ButtonGroup keyboard navigation ─────────────────────────────────────────

  @regression @a11y
  Scenario: ButtonGroup toolbar navigation works with multiple icon buttons
    Then the button group toolbar should be visible
    And the button group toolbar should have more than 1 button
    When I focus the first button in the toolbar
    Then the first button in the toolbar should be focused

  # ── ButtonGroup disabled state ───────────────────────────────────────────────

  @sanity @regression
  Scenario: ButtonGroup disabled state prevents button clicks
    Then the disabled button group button should be visible
    And the disabled button group button should be disabled
    And the disabled button group button should have the CSS class "ui-button--disabled"

  # ── Icon-only accessible labels ──────────────────────────────────────────────

  @sanity @a11y
  Scenario: Icon-only buttons have accessible labels
    Then the icon-only button should be visible
    And the icon-only button should have an accessible name

  # ── MenuBarIcon in Button ────────────────────────────────────────────────────

  @sanity @happy
  Scenario: MenuBarIcon in Button renders and is clickable
    When I navigate to the Icons page
    Then the primary MenuBarIcon button should be visible
    And the primary MenuBarIcon button should contain a visible SVG icon
    And the SVG icon should have the CSS class "ui-menu-bar-icon"
    And the primary MenuBarIcon button should be clickable

  # ── Complete integration workflow ────────────────────────────────────────────

  @regression @happy
  Scenario: ButtonGroup with MenuBarIcon buttons forms a valid toolbar
    Then the button group toolbar should be visible
    And the button group toolbar should have the CSS class "ui-button-group"
    And all buttons in the toolbar should have icon-only styling
    And all buttons in the toolbar should contain visible SVG icons
    And all buttons in the toolbar should meet 44x44px touch target requirement

  # ── Accessibility edge cases ─────────────────────────────────────────────────

  @regression @a11y
  Scenario: Disabled MenuBarIcon button is not keyboard accessible
    When I navigate to the Icons page
    Then the disabled MenuBarIcon button should be disabled
    And the disabled MenuBarIcon button should not be in the tab order
