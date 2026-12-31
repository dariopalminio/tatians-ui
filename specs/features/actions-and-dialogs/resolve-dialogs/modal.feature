@actions-and-dialogs @resolve-dialogs @modal
Feature: Modal Component
  As a developer using the UI library
  I want to verify the Modal component opens, closes and behaves correctly
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Modal demo page

  # ── Basic open/close ─────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Clicking open button shows the modal
    When I open the basic modal
    Then the basic modal should be visible

  @smoke @happy
  Scenario: Clicking confirm closes the basic modal
    When I open the basic modal
    And I click the confirm button
    Then the basic modal should be hidden

  @smoke @happy
  Scenario: Clicking cancel closes the basic modal
    When I open the basic modal
    And I click the cancel button
    Then the basic modal should be hidden

  # ── Keyboard interaction ─────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Escape key closes the basic modal
    When I open the basic modal
    And I press Escape
    Then the basic modal should be hidden

  @sanity @regression
  Scenario: Clicking outside modal content closes the basic modal
    When I open the basic modal
    And I click outside the modal content
    Then the basic modal should be hidden

  # ── Size variants ────────────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario Outline: Each size variant opens and closes with Escape
    When I open the "<size>" size modal
    Then the "<size>" size modal should be visible
    When I press Escape
    Then the "<size>" size modal should be hidden

    Examples:
      | size |
      | xs   |
      | sm   |
      | md   |
      | lg   |
      | xl   |
      | 2xl  |
      | full |

  # ── Placement variants ───────────────────────────────────────────────────────

  @sanity @variation @ui
  Scenario Outline: Each placement variant opens and closes with Escape
    When I open the "<placement>" placement modal
    Then the "<placement>" placement modal should be visible
    When I press Escape
    Then the "<placement>" placement modal should be hidden

    Examples:
      | placement    |
      | auto         |
      | top          |
      | bottom       |
      | center       |
      | top-center   |
      | bottom-center|

  # ── Non-dismissable modal ────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Non-dismissable modal does not close on Escape
    When I open the non-dismissable modal
    Then the non-dismissable modal should be visible
    When I press Escape
    Then the non-dismissable modal should still be visible
    And I close the non-dismissable modal via confirm button

  @sanity @regression
  Scenario: Non-dismissable modal does not close when clicking outside
    When I open the non-dismissable modal
    Then the non-dismissable modal should be visible
    When I click outside the non-dismissable modal content
    Then the non-dismissable modal should still be visible
    And I close the non-dismissable modal via confirm button

  @sanity @happy
  Scenario: Non-dismissable modal closes via confirm button
    When I open the non-dismissable modal
    Then the non-dismissable modal should be visible
    And I close the non-dismissable modal via confirm button
    Then the non-dismissable modal should be hidden

  # ── Focus trap ───────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: Focus is trapped inside modal when open
    When I open the basic modal
    And I tab through the modal 6 times
    Then the focused element should be inside the basic modal
    And I close the basic modal via cancel button

  # ── Accessibility ────────────────────────────────────────────────────────────

  @regression @a11y
  Scenario: Modal has no accessibility violations when open
    When I open the basic modal
    Then the basic modal should have no accessibility violations
