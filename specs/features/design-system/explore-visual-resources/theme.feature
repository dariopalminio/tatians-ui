@design-system @explore-visual-resources @theme
Feature: Theme Component
  As a developer using the UI library
  I want to verify the Theme demo page renders and copy buttons work correctly
  So that I can trust the theming system works as expected in a real application

  Background:
    Given I navigate to the Theme demo page

  # ── Palette demo ─────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Theme palette demo section is visible
    Then the palette demo section should be visible

  # ── Copy token button ────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Copy token button for bg-surface is visible and clickable
    Then the copy token button for "bg-surface" should be visible
    And the copy token button for "bg-surface" should be enabled
    When I click the copy token button for "bg-surface"

  @sanity @regression
  Scenario: Copy color button for action-primary is visible
    Then the copy color button for "action-primary" should be visible

  @sanity @regression
  Scenario: At least one copy-color button is enabled
    Then at least one copy-color button should be enabled

  # ── Accessibility ────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: Theme page has no accessibility violations
    Then the theme page should have no accessibility violations
