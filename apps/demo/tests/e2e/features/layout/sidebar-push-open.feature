@sidebar-push-open
Feature: Sidebar Push Mode - Opening
  As a developer using the UI library
  I want to verify the sidebar opens correctly in push mode
  So that I can trust the push sidebar behavior works as expected

  Background:
    Given I set the viewport to 1280 by 900
    And I navigate to the Layout demo page
    And I select the layout mode "push"
    And I ensure the push sidebar is closed

  # ── Basic open ───────────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Opening push sidebar via topbar shows open state and close button
    When I open the sidebar via the topbar button
    Then the layout should have CSS class "ui-app-layout--sidebar-open"
    And the sidebar should have CSS class "ui-sidebar--open"
    And the sidebar close button should be visible
    And the sidebar open button count should be 0

  # ── Content shift ────────────────────────────────────────────────────────────

  @regression @ui
  Scenario: Sidebar reaches configured push width when opened
    When I configure the sidebar width to 280 pixels
    And I open the sidebar via the topbar button
    Then the left sidebar width should reach at least 278 pixels

  # ── Scroll preservation ──────────────────────────────────────────────────────

  @regression @ui
  Scenario: Scroll position is preserved when opening push sidebar
    When I add content and scroll the main content area down
    And I record the current scroll position
    And I open the sidebar via the topbar button
    Then the scroll position should not have changed significantly

  # ── Idempotency ──────────────────────────────────────────────────────────────

  @regression @ui
  Scenario: Clicking open when sidebar is already open keeps state unchanged
    When I open the sidebar via the topbar button
    And I record the layout class and content position
    And I click the demo open sidebar button
    Then the layout class and content position should be unchanged

  # ── Responsive fallback ──────────────────────────────────────────────────────

  @regression @ui
  Scenario: Push mode falls back to overlay on tablet viewport
    When I set the viewport to 768 by 900
    Then the layout should have CSS class "ui-app-layout--sidebar-overlay"
    When I click the sidebar toggle button
    Then the layout should have CSS class "ui-app-layout--sidebar-open"
