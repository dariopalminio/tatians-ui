@layout-and-navigation @keep-topbar-visible @topbar-sticky-solid
Feature: Topbar Sticky Transparent-to-Solid
  As a developer using the UI library
  I want to verify the topbar transitions correctly between transparent and solid states on scroll
  So that I can trust the sticky topbar behavior works as expected

  Background:
    Given I navigate to the Layout page for topbar testing
    And I select the topbar mode "transparent"

  # ── US1: Surface mode transparent ↔ solid ───────────────────────────────────

  @smoke @happy
  Scenario: Topbar shows transparent state at scroll top
    When I scroll to the top
    Then the topbar should have data-surface attribute "transparent"
    And the topbar should have CSS class "ui-topbar--transparent"
    And the topbar should not have CSS class "ui-topbar--solid"

  @sanity @happy
  Scenario: Topbar transitions to solid after scrolling past threshold
    When I scroll down by 120 pixels
    Then the topbar should have data-surface attribute "solid"
    And the topbar should have CSS class "ui-topbar--solid"
    And the topbar should not have CSS class "ui-topbar--transparent"

  @sanity @happy
  Scenario: Topbar returns to transparent when scrolled back to top
    When I scroll down by 120 pixels
    And the topbar should have data-surface attribute "solid"
    When I scroll to the top
    Then the topbar should have data-surface attribute "transparent"
    And the topbar should have CSS class "ui-topbar--transparent"

  @sanity @happy
  Scenario: Topbar has scroll-driven class when transparent mode is active
    Then the topbar should have CSS class "ui-topbar--scroll-driven"

  @regression @ui
  Scenario: Topbar remains visible in gradient mode without data-surface attribute
    When I select the topbar mode "gradient"
    Then the topbar should be visible
    And the topbar should not have the data-surface attribute
    And the topbar should have CSS class "ui-topbar--gradient"

  # ── US2: Sticky visibility ───────────────────────────────────────────────────

  @sanity @happy
  Scenario: Topbar remains visible throughout scroll
    When I scroll down by 200 pixels
    Then the topbar should be visible
    When I scroll down by 200 pixels
    Then the topbar should be visible

  @sanity @happy
  Scenario: Topbar is visible at top and after extensive scroll
    Then the topbar should be visible
    When I scroll down by 300 pixels
    Then the topbar should be visible
    When I scroll to the top
    Then the topbar should be visible

  # ── US3: Transition stability ────────────────────────────────────────────────

  @sanity @happy
  Scenario: No CSS class collision between transparent and solid states
    When I scroll to the top
    Then the topbar CSS classes should include "ui-topbar--transparent" but not "ui-topbar--solid"
    When I scroll down by 120 pixels
    Then the topbar CSS classes should include "ui-topbar--solid" but not "ui-topbar--transparent"

  @regression @ui
  Scenario: Topbar height and vertical position remain stable during scroll transition
    Then the topbar should remain stable in height and position during scroll transition

  @regression @ui
  Scenario: Topbar alternates states stably across 10 scroll cycles
    Then the topbar should remain stable across 10 scroll cycles

  @regression @ui
  Scenario: Topbar vertical position does not shift during transparent-to-solid transition
    Then the topbar vertical position should not shift during scroll transition

  # ── Accessibility ────────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Topbar has correct landmark role in transparent state
    When I scroll to the top
    Then the topbar should have role "banner"

  @sanity @happy
  Scenario: Topbar has correct landmark role in solid state
    When I scroll down by 120 pixels
    Then the topbar should have role "banner"

  @sanity @happy
  Scenario: Topbar is keyboard navigable in transparent state
    When I scroll to the top
    And I press the Tab key
    Then a focusable element should be active

  @sanity @happy
  Scenario: Topbar is keyboard navigable in solid state
    When I scroll down by 120 pixels
    And I press the Tab key
    Then a focusable element should be active

  # ── data-testid contract ─────────────────────────────────────────────────────

  @regression @ui
  Scenario: Topbar data-testid remains stable through state transitions
    Then the topbar should have attribute "data-testid" with value "main-topbar"
    When I scroll down by 120 pixels
    Then the topbar should have attribute "data-testid" with value "main-topbar"
    When I scroll to the top
    Then the topbar should have attribute "data-testid" with value "main-topbar"
