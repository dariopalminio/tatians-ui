@layout-and-navigation @operate-sidebar @sidebar-overlay-mode
Feature: Sidebar Overlay Mode
  As a developer using the UI library
  I want to verify the sidebar behaves correctly in overlay mode
  So that I can trust the overlay sidebar UX works as expected

  Background:
    Given I navigate to the Layout demo page in overlay mode

  # ── Opening ──────────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Sidebar opens on button click and backdrop becomes visible
    When I click the sidebar toggle button
    Then the sidebar toggle button aria-label should be "Close sidebar"
    And the sidebar backdrop should be visible
    And the layout should have CSS class "ui-app-layout--sidebar-open"

  # ── Closing mechanisms ───────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Sidebar closes when toggle button is clicked again
    When I click the sidebar toggle button
    And I click the sidebar toggle button
    Then the sidebar toggle button aria-label should be "Open sidebar"
    And the layout should have CSS class "ui-app-layout--sidebar-closed"

  @sanity @happy
  Scenario: Sidebar closes with Escape key in overlay mode
    When I click the sidebar toggle button
    Then the sidebar toggle button aria-label should be "Close sidebar"
    When I press the Escape key
    Then the sidebar toggle button aria-label should be "Open sidebar"
    And the layout should have CSS class "ui-app-layout--sidebar-closed"

  @sanity @happy
  Scenario: Sidebar closes on backdrop click
    When I click the sidebar toggle button
    And the sidebar backdrop should be visible
    When I click the sidebar backdrop
    Then the sidebar toggle button aria-label should be "Open sidebar"
    And the layout should have CSS class "ui-app-layout--sidebar-closed"
