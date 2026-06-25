@select
Feature: Select Component
  As a developer using the UI library
  I want to verify the Select component supports single/multiple selection and accessibility
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Select demo page

  # ── Page render ──────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Select demo page renders
    Then the page heading "Select" at level 1 should be visible

  # ── Single selection ─────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Dropdown opens on trigger click
    When I click the simple select trigger
    Then the first listbox should be visible

  @smoke @happy
  Scenario: Selecting an option shows it in the trigger
    When I click the simple select trigger
    And I click the option "Mexico"
    Then the simple select trigger should have text "Mexico"

  @smoke @happy
  Scenario: Dropdown closes after selecting in single mode
    When I click the simple select trigger
    And I click the option "Canada"
    Then no listbox should be visible

  # ── Multiple selection ───────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Dropdown stays open after selecting in multiple mode
    When I click the multiple select trigger
    And I click the listbox option "TypeScript"
    Then the listbox should still be visible

  @sanity @regression
  Scenario: Multiple selected values show in trigger
    When I click the multiple select trigger
    And I click the listbox option "TypeScript"
    And I click the listbox option "Go"
    Then the multiple select trigger should contain "TypeScript"
    And the multiple select trigger should contain "Go"

  # ── Sections ─────────────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Dropdown renders section headings
    When I click the sections select trigger
    Then the section heading "Frontend" should be visible
    And the section heading "Backend" should be visible
    And the section heading "Databases" should be visible

  @sanity @regression
  Scenario: Can select item from a section
    When I click the sections select trigger
    And I click the option "React"
    Then the sections select trigger should have text "React"

  # ── Dynamic options ──────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Dynamic select renders 3 options by default
    When I click the dynamic select trigger
    Then the dynamic listbox should have 3 options
    When I close the dynamic listbox with Escape
    And I click the "5 options" button
    And I click the dynamic select trigger
    Then the dynamic listbox should have 5 options

  @sanity @regression
  Scenario: Dynamic select shows empty state when no options
    When I click the "Empty" button
    And I click the dynamic select trigger
    Then the text "No options available" should be visible

  # ── Controlled value ─────────────────────────────────────────────────────────

  @sanity @regression
  Scenario: Externally set value reflects in the trigger
    When I click the control button "active"
    Then the controlled select trigger should have text "Active"

  @sanity @regression
  Scenario: Trigger updates when external control changes value
    When I click the control button "active"
    Then the controlled select trigger should have text "Active"
    When I click the control button "inactive"
    Then the controlled select trigger should have text "Inactive"

  # ── Controlled open state ────────────────────────────────────────────────────

  @regression @regression
  Scenario: External button opens the dropdown in controlled mode
    When I click the external open toggle
    Then the controlled-open listbox should be visible

  @regression @regression
  Scenario: External button closes the dropdown in controlled mode
    When I click the external open toggle
    Then the controlled-open listbox should be visible
    When I click the external open toggle
    Then the controlled-open listbox should not be visible

  # ── Accessibility ─────────────────────────────────────────────────────────────

  @sanity @a11y
  Scenario: Trigger has role=combobox and aria-haspopup=listbox
    Then the simple select trigger should have attribute "aria-haspopup" with value "listbox"

  @sanity @a11y
  Scenario: aria-expanded reflects open state
    Then the simple select trigger should have attribute "aria-expanded" with value "false"
    When I click the simple select trigger
    Then the simple select trigger should have attribute "aria-expanded" with value "true"

  @sanity @a11y
  Scenario: Listbox options have role=option
    When I click the simple select trigger
    Then at least one option with role "option" should be visible

  @sanity @a11y
  Scenario: Dropdown opens with ArrowDown key
    When I focus the simple select trigger
    And I press the ArrowDown key
    Then the first listbox should be visible

  @sanity @a11y
  Scenario: Escape key closes the listbox
    When I click the simple select trigger
    Then the first listbox should be visible
    When I press the Escape key
    Then the first listbox should not be visible

  # ── Navigation ────────────────────────────────────────────────────────────────

  @regression @regression
  Scenario: Select page is reachable from sidebar
    Given I navigate to the Home page
    When I open the sidebar if collapsed
    And I click the sidebar menu item "ui-menu-item-select"
    Then the page heading "Select" at level 1 should be visible
