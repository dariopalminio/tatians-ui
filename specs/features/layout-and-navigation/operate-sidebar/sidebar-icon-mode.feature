@layout-and-navigation @operate-sidebar @sidebar-icon-mode
Feature: Sidebar Icon Mode
  As a developer using the UI library
  I want to verify the sidebar behaves correctly in icon mode
  So that I can trust the compact navigation UX works as expected

  Background:
    Given I navigate to the Layout demo page in icon mode

  # ── Effective mode ───────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Effective mode badge shows icon in icon mode
    Then the effective mode should show "icon"

  # ── Navigation behavior ──────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Active navigation item has correct href and title in icon mode
    Then the layout menu item "layout" should have href "/layout-page"
    And the layout menu item "layout" should have title "Layout"

  @sanity @regression
  Scenario: Disabled menu item cannot be navigated to in icon mode
    When I click the utilities toggle menu
    Then the disabled roadmap menu item should have aria-disabled "true"
    And clicking the disabled roadmap item should not change the URL

  # ── Open trigger visibility ──────────────────────────────────────────────────

  @sanity @happy
  Scenario: Sidebar open trigger is visible exactly once in icon mode
    Then the sidebar open button should be visible
    And the sidebar open button should appear exactly once
    And the sidebar floating detector should be hidden
    And the left sidebar should be visible

  # ── Hover expansion ──────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Menu labels hide in compact view and reappear on hover
    Then the layout menu item label should be hidden
    When I hover over the sidebar rail
    Then the layout menu item label should be visible
    When I move the mouse away from the sidebar
    Then the layout menu item label should be hidden

  @regression @ui
  Scenario: Sidebar width increases on hover and close button stays hidden on mouse leave
    When I record the sidebar compact width
    And I hover over the sidebar rail
    Then the sidebar width should be greater than the compact width
    When I move the mouse away from the sidebar
    Then the sidebar close button should be hidden

  # ── Pin and collapse ─────────────────────────────────────────────────────────

  @regression @ui
  Scenario: Pinning the sidebar keeps it expanded and Enter on close button collapses it back
    When I hover over the sidebar rail
    And I click the sidebar icon open button
    Then the sidebar close button should be visible
    When I press the Enter key on the sidebar close button
    Then the sidebar should have CSS class "ui-sidebar--icon"
    And the sidebar open button should be visible

  # ── Responsive remapping ─────────────────────────────────────────────────────

  @regression @ui
  Scenario: Viewport resize from desktop to tablet switches effective mode to overlay
    When I set the viewport to 900 by 900
    Then the effective mode should show "overlay"
