# Steps: layout-and-navigation/configure-layout/layout-modes.steps.ts (librería de steps compartida del dominio layout).
# Esta feature no define ningún step propio.
@layout-and-navigation @configure-layout @sidebar-none-mode
Feature: Sidebar None Mode
  As a developer using the UI library
  I want to verify the sidebar is removed when mode is none
  So that I can trust the layout works correctly without a sidebar

  Background:
    Given I navigate to the Layout demo page
    And I select the layout mode "none"

  # ── Sidebar removal ──────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Sidebar is not attached to the DOM in none mode
    Then the left sidebar should not be attached to the DOM
    And the sidebar open button should not be visible

  @sanity @happy
  Scenario: Main content fills the full viewport width in none mode
    Then the main content should fill most of the viewport width

  # ── Layout structure ─────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Layout structure is maintained without sidebar in none mode
    Then the layout element should be visible
    And the topbar should be visible
    And the main content area should be visible
    And the footer should be visible
    And the requested mode should show "none"
    And the effective mode should show "none"

  # ── Dynamic switch ───────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Switching from push to none mode removes the sidebar and expands content
    Given I navigate to the Layout demo page
    And I select the layout mode "push"
    And I open the sidebar via the topbar button
    When I select the layout mode "none"
    Then the left sidebar should not be attached to the DOM
    And the sidebar open button should not be visible
    And the main content should fill most of the viewport width
    And there should be no overlay residuals on the page

  # ── Responsive ───────────────────────────────────────────────────────────────

  @regression @ui
  Scenario: None mode keeps no sidebar across mobile, tablet and desktop viewports
    When I set the viewport to 375 by 667
    Then the left sidebar should not be attached to the DOM
    And the sidebar open button should not be visible
    When I set the viewport to 768 by 1024
    Then the left sidebar should not be attached to the DOM
    And the sidebar open button should not be visible
    When I set the viewport to 1440 by 900
    Then the left sidebar should not be attached to the DOM
    And the sidebar open button should not be visible

  # ── ARIA cleanup ─────────────────────────────────────────────────────────────

  @regression @ui
  Scenario: No sidebar navigation elements exist in none mode
    Then there should be no sidebar navigation elements
