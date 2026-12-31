# Steps: layout-and-navigation/configure-layout/layout-modes.steps.ts (librería de steps compartida del dominio layout).
# Esta feature no define ningún step propio; `I press the Escape key` vive en
# data-entry/choose-options/select.steps.ts por ser un step de teclado page-agnostic.
@layout-and-navigation @operate-sidebar @sidebar-interactions
Feature: Sidebar Interactions
  As a developer using the UI library
  I want to verify the sidebar can be controlled via keyboard interactions
  So that I can trust the sidebar keyboard behavior works correctly

  # ── Keyboard control ─────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Closing overlay sidebar with Escape key collapses it
    Given I set the viewport to 1280 by 900
    And I navigate to the Layout demo page
    When I select the layout mode "overlay"
    Then the layout should have CSS class "ui-app-layout--sidebar-overlay"
    And the layout should have CSS class "ui-app-layout--sidebar-closed"
    And the requested mode should show "overlay"
    And the effective mode should show "overlay"
    When I open the sidebar via the topbar button
    Then the layout should have CSS class "ui-app-layout--sidebar-open"
    When I press the Escape key
    Then the layout should have CSS class "ui-app-layout--sidebar-closed"
