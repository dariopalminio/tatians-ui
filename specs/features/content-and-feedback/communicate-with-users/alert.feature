@content-and-feedback @communicate-with-users @alert
Feature: Alert Component
  As a developer using the UI library
  I want to verify the Alert component renders correctly on the demo page
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Alert demo page

  # ── Color variants ──────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: All 6 color variants are visible
    Then all 6 alert color variants should be visible
      | color     |
      | default   |
      | primary   |
      | secondary |
      | success   |
      | warning   |
      | danger    |

  # ── Visual variants ─────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: All 4 visual variants are visible
    Then all alert visual variants should be visible
      | variant  |
      | solid    |
      | bordered |
      | flat     |
      | faded    |

  # ── Border radius ───────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario: All 5 border radius options are visible
    Then all alert border radius options should be visible
      | radius |
      | none   |
      | sm     |
      | md     |
      | lg     |
      | full   |

  # ── Controlled state ────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Dismissing alert-controlled-1 via close button hides the alert
    Then the controlled alert "controlled-1" should be visible
    When I close the controlled alert "controlled-1"
    Then the controlled alert "controlled-1" should be hidden

  @sanity @regression
  Scenario: Restore link brings alert-controlled-1 back
    When I close the controlled alert "controlled-1"
    Then the controlled alert "controlled-1" should be hidden
    When I restore the controlled alert "controlled-1"
    Then the controlled alert "controlled-1" should be visible

  @sanity @regression
  Scenario: Alert without close button has no close button rendered
    Then the alert "no-close" should be visible
    And the alert "no-close" should have no close button

  # ── Accessibility ────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: Alert page has no accessibility violations
    Then the alert page should have no accessibility violations
