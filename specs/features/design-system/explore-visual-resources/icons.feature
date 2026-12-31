@design-system @explore-visual-resources @icons
Feature: Icons Component
  As a developer using the UI library
  I want to verify the Icons demo page renders icon variants correctly
  So that I can trust the icon components work as expected in a real application

  Background:
    Given I navigate to the Icons demo page

  # ── Library grid ─────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Icon library grid renders
    Then the icon library grid should be visible

  @smoke @happy
  Scenario: MenuBarIcon standalone section renders
    Then the menubar standalone section should be visible

  # ── Variants ─────────────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: Outline and filled variants both render
    Then the outline icon should be visible
    And the filled icon should be visible

  # ── Size variants ────────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: All 4 size variants are visible (16/24/32/48)
    Then the 16px MenuBarIcon should be visible
    And the 24px MenuBarIcon should be visible
    And the 32px MenuBarIcon should be visible
    And the 48px MenuBarIcon should be visible

  # ── Color swatches ───────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: All 5 color swatches render
    Then the black MenuBarIcon should be visible
    And the blue MenuBarIcon should be visible
    And the red MenuBarIcon should be visible
    And the green MenuBarIcon should be visible
    And the yellow MenuBarIcon should be visible

  # ── Button variants ──────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: MenuBarIcon button variants are all visible
    Then the primary MenuBarIcon button should be visible
    And the secondary MenuBarIcon button should be visible
    And the danger MenuBarIcon button should be visible
    And the success MenuBarIcon button should be visible

  # ── Disabled state ──────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Disabled button+icon pair has aria-disabled
    Then the disabled MenuBarIcon button should be disabled
    And the disabled MenuBarIcon button should have attribute "aria-disabled" with value "true"

  # ── Accessibility ────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: Icons demo section has no accessibility violations
    Then the menubar icon button demo section should have no accessibility violations
