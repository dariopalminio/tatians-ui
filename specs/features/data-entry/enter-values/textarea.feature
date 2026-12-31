# INCOMPLETE SPEC: the requirements of this component are not migrated to Rule: blocks yet.
# This file only has its E2E scenarios. The 21 requirements and their 36 scenarios are in
#   changes/archive/2026-11-22-add-textarea/specs/textarea/spec.md
# Read them before changing this component, check that they still match the code, and migrate
# the ones you touch (docs/guides/guide-organize-living-spec.md). Remove this note when done.
#
# Shared step reuse:
# - "the element {string} should have attribute {string} with value {string}" is the
#   generic element step owned by link.steps.ts.
# - "I navigate to the Home page", "I open the sidebar if collapsed",
#   "I click the sidebar menu item {string}" and "the page heading {string} at level {int}
#   should be visible" are the sidebar navigation steps owned by code.steps.ts
#   ("I navigate to the Home page" by card.steps.ts).
# The textarea steps live in textarea.steps.ts, backed by TextareaPage.
# Multi-line texts are written with a literal "\n" between lines.

@data-entry @enter-values @textarea
Feature: Textarea Component
  As a user filling in a form with long text
  I want a multi-line field with a label, help and inline validation
  So that I can write and correct my comments before submitting them

  Background:
    Given I navigate to the Textarea demo page

  # ── E2E-001 — Controlled multi-line comment with label and help ───────────────

  @smoke @happy
  Scenario: User writes a multi-line comment in a labelled field with help
    When I write "Línea 1\nLínea 2" in the textarea "textarea-comment"
    Then the textarea "textarea-comment" should contain "Línea 1\nLínea 2"
    And the last text emitted by the textarea "textarea-comment" should be "Línea 1\nLínea 2"
    And the textarea "textarea-comment" should be named "Comentarios"
    And the textarea "textarea-comment" should be described by "Máximo 500 caracteres"

  # ── E2E-002 — Required and invalid ────────────────────────────────────────────

  @sanity @error
  Scenario: An empty required message reports a linked error instead of the help
    Then the element "textarea-message-input" should have attribute "aria-invalid" with value "true"
    And the element "textarea-message-input" should have attribute "aria-required" with value "true"
    And the label of the textarea "textarea-message" should show the required indicator
    And the textarea "textarea-message" should report the error "El mensaje es obligatorio"
    And the textarea "textarea-message" should not show the help "Cuéntanos en qué podemos ayudarte"

  @sanity @error
  Scenario: Writing a message clears the error and restores the help
    When I write "Necesito ayuda" in the textarea "textarea-message"
    Then the element "textarea-message-input" should not have the "aria-invalid" attribute
    And the textarea "textarea-message" should be described by "Cuéntanos en qué podemos ayudarte"

  # ── E2E-003 — Disabled and read-only ──────────────────────────────────────────

  @sanity @state
  Scenario Outline: A <state> textarea does not accept changes
    When I try to write "x" in the textarea "<testId>"
    Then the textarea "<testId>" should contain "texto"
    And the element "<testId>-input" should have attribute "<attribute>" with value ""

    Examples:
      | state     | testId                  | attribute |
      | disabled  | textarea-notes-disabled | disabled  |
      | read-only | textarea-notes-readonly | readonly  |

  # ── E2E-004 — Auto-resize between minRows and maxRows ─────────────────────────

  @regression @variation
  Scenario: The textarea starts at its minimum rows
    Then the textarea "textarea-autosize" should be 3 lines tall

  @regression @variation
  Scenario: The textarea grows with its content
    When I write 5 lines in the textarea "textarea-autosize"
    Then the textarea "textarea-autosize" should be 5 lines tall
    And the textarea "textarea-autosize" should not be scrollable

  @regression @variation
  Scenario: The textarea stops growing at its maximum rows and scrolls
    When I write 10 lines in the textarea "textarea-autosize"
    Then the textarea "textarea-autosize" should be 6 lines tall
    And the textarea "textarea-autosize" should be scrollable

  # ── E2E-005 — Navigation ──────────────────────────────────────────────────────

  @regression
  Scenario: Textarea page is reachable from sidebar menu
    Given I navigate to the Home page
    When I open the sidebar if collapsed
    And I click the sidebar menu item "ui-menu-item-textarea"
    Then the page heading "Textarea" at level 1 should be visible
