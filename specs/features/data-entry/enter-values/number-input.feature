# INCOMPLETE SPEC: the requirements of this component are not migrated to Rule: blocks yet.
# This file only has its E2E scenarios. The 28 requirements and their 52 scenarios are in
#   changes/archive/2026-11-20-add-number-input/specs/number-input/spec.md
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
# The quantity steps live in number-input.steps.ts, backed by NumberInputPage.

@data-entry @enter-values @number-input
Feature: NumberInput Component
  As a shopper adjusting the quantity of a product in the cart
  I want a numeric field with increase and decrease buttons that respects the stock limits
  So that I can quickly select a valid quantity within the available stock

  Background:
    Given I navigate to the NumberInput demo page

  # ── E2E-001 — Increase and decrease with the stepper (AC-1) ──────────────────

  @smoke @happy
  Scenario: Shopper increases and decreases the cart quantity with the stepper
    When I increase the quantity "number-input-cart" 2 times
    Then the quantity "number-input-cart" should show "3"
    And the last change emitted by "number-input-cart" should be "3"
    When I decrease the quantity "number-input-cart" 1 time
    Then the quantity "number-input-cart" should show "2"
    And the last change emitted by "number-input-cart" should be "2"

  # ── E2E-002 — Quantity above the stock limit is clamped (AC-2) ───────────────

  @sanity @error
  Scenario: A typed quantity above the stock limit is clamped and the limit is reported
    When I type "15" into the quantity "number-input-cart-full" and leave the field
    Then the quantity "number-input-cart-full" should show "10"
    And the increase button of "number-input-cart-full" should be disabled
    And the error message of "number-input-cart-full" should be "Cantidad máxima: 10"

  # ── E2E-003 — Spinbutton semantics ───────────────────────────────────────────

  @sanity @a11y
  Scenario: The quantity field exposes its value and limits to assistive technology
    Then the element "number-input-cart-input" should have attribute "role" with value "spinbutton"
    And the element "number-input-cart-input" should have attribute "aria-valuemin" with value "1"
    And the element "number-input-cart-input" should have attribute "aria-valuemax" with value "10"
    And the element "number-input-cart-input" should have attribute "aria-valuenow" with value "1"

  # ── E2E-004 / E2E-005 — Keyboard ─────────────────────────────────────────────

  @regression @keyboard
  Scenario: The quantity changes with the arrow keys
    When I press "ArrowUp" in the quantity "number-input-default"
    Then the quantity "number-input-default" should show "2"
    When I press "ArrowDown" in the quantity "number-input-default"
    Then the quantity "number-input-default" should show "1"

  @regression @keyboard
  Scenario: PageUp applies the configured large step
    When I press "PageUp" in the quantity "number-input-large-step"
    Then the quantity "number-input-large-step" should show "20"

  # ── E2E-006 — Mouse wheel ────────────────────────────────────────────────────

  @regression @variation
  Scenario: The mouse wheel changes the focused quantity
    When I scroll the mouse wheel up over the focused quantity "number-input-default"
    Then the quantity "number-input-default" should show "2"

  # ── E2E-007 — Same heights as Input ──────────────────────────────────────────

  @regression @variation
  Scenario Outline: A "<size>" quantity field is as tall as an Input of the same size
    Then the quantity "number-input-size-<size>" should be as tall as the input "input-size-<size>"

    Examples:
      | size |
      | sm   |
      | md   |
      | lg   |

  # ── E2E-008 — Reduced motion ─────────────────────────────────────────────────

  @regression @a11y
  Scenario: The quantity field does not animate when the user prefers reduced motion
    Given the user prefers reduced motion
    Then the quantity "number-input-default" should have no transitions

  # ── E2E-009 — Navigation ─────────────────────────────────────────────────────

  @regression
  Scenario: NumberInput page is reachable from sidebar menu
    Given I navigate to the Home page
    When I open the sidebar if collapsed
    And I click the sidebar menu item "ui-menu-item-number-input"
    Then the page heading "NumberInput" at level 1 should be visible
