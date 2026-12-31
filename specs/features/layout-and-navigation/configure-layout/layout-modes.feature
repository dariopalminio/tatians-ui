@layout-and-navigation @configure-layout @layout-modes
Feature: Layout Modes
  As a developer using the UI library
  I want to verify the Layout component supports multiple sidebar modes
  So that I can trust the layout system works correctly in a real application

  Background:
    Given I navigate to the Layout demo page

  # ── Base structure ───────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Base layout structure is visible on load
    Then the topbar should be visible
    And the main content area should be visible
    And the footer should be visible

  # ── Mode badge updates ───────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario Outline: Switching to <mode> mode updates the requested and effective mode badges
    When I select the layout mode "<mode>"
    Then the requested mode should show "<mode>"
    And the effective mode should show "<mode>"

    Examples:
      | mode    |
      | push    |
      | overlay |
      | icon    |
      | none    |
