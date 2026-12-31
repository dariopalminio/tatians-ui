# Shared step reuse: every "the element {string} should be visible / should have the
# CSS class {string} / should have attribute {string} with value {string}" assertion
# below is the generic element step owned by link.steps.ts. The steps that reach the
# compound sub-parts (Track, Fill, Output) and the interactive control live in
# progress-bar.steps.ts, backed by ProgressBarPage.

@content-and-feedback @communicate-with-users @progress-bar
Feature: ProgressBar Component
  As a developer using the UI library
  I want to verify the ProgressBar component reports determinate progress with its
  composed anatomy, size variants and color variants
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the ProgressBar demo page

  # ── E2E-001 — Full anatomy with a value (AC-1) ───────────────────────────────

  @smoke @happy
  Scenario: ProgressBar renders its full anatomy for a determinate value
    Then the element "progress-bar-anatomy" should be visible
    And the element "progress-bar-anatomy" should have attribute "role" with value "progressbar"
    And the element "progress-bar-anatomy" should have attribute "aria-valuenow" with value "60"
    And the element "progress-bar-anatomy" should have attribute "aria-valuemin" with value "0"
    And the element "progress-bar-anatomy" should have attribute "aria-valuemax" with value "100"
    And the element "progress-bar-anatomy" should have the CSS class "ui-progress-bar--md"
    And the element "progress-bar-anatomy" should have the CSS class "ui-progress-bar--primary"
    And the progress bar "progress-bar-anatomy" should expose the custom property "--ui-progress-bar-value" with value "60%"
    And the output of the progress bar "progress-bar-anatomy" should show "60%"
    And the fill of the progress bar "progress-bar-anatomy" should occupy about 60 percent of its track

  # ── E2E-002 — No visible label, accessible name via aria-label (AC-2) ────────

  @sanity @happy
  Scenario: ProgressBar without a visible label is still announced by its aria-label
    Then the element "progress-bar-aria-label" should be visible
    And the element "progress-bar-aria-label" should have attribute "role" with value "progressbar"
    And the element "progress-bar-aria-label" should have attribute "aria-label" with value "Descarga en progreso"
    And the element "progress-bar-aria-label" should have attribute "aria-valuenow" with value "40"
    And the progress bar "progress-bar-aria-label" should show no visible text
    And the fill of the progress bar "progress-bar-aria-label" should occupy about 40 percent of its track

  # ── E2E-003 / E2E-004 / E2E-005 — Size variants (AC-3) ──────────────────────

  @sanity @variation
  Scenario Outline: ProgressBar with size "<size>" is visible with the matching class
    Then the element "progress-bar-size-<size>" should be visible
    And the element "progress-bar-size-<size>" should have the CSS class "ui-progress-bar--<size>"

    Examples:
      | size |
      | sm   |
      | md   |
      | lg   |

  # ── E2E-006 — Primary color variant (AC-1) ──────────────────────────────────

  @sanity @variation
  Scenario: ProgressBar with color primary is visible with the matching class
    Then the element "progress-bar-color-primary" should be visible
    And the element "progress-bar-color-primary" should have attribute "role" with value "progressbar"
    And the element "progress-bar-color-primary" should have the CSS class "ui-progress-bar--primary"

  # ── E2E-007 — Value changes are animated by a CSS transition ────────────────

  @regression @behaviour
  Scenario: Increasing the value moves the fill through a CSS transition
    When I increase the interactive progress bar value
    Then the element "progress-bar-interactive" should have attribute "aria-valuenow" with value "40"
    And the progress bar "progress-bar-interactive" should expose the custom property "--ui-progress-bar-value" with value "40%"
    And the fill of the progress bar "progress-bar-interactive" should animate its width with a CSS transition
