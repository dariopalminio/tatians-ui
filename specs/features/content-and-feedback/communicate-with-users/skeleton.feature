@content-and-feedback @communicate-with-users @skeleton
Feature: Skeleton Component
  As a developer using the UI library
  I want to verify the Skeleton component shows loading state and reveals content correctly
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Skeleton demo page

  # ── Demo page render ─────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Skeleton demo page renders
    Then the page heading "Skeleton" at level 1 should be visible

  # ── Loading state ─────────────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Skeleton placeholder is visible while loading
    Then the skeleton "sk-title-loading" should be visible
    And the skeleton "sk-title-loading" should have attribute "data-loaded" with value "false"
    And the skeleton "sk-title-loading" should have the CSS class "ui-skeleton--loading"

  @sanity @regression
  Scenario: Skeleton without children shows placeholder
    Then the skeleton "sk-no-children-rect" should be visible
    And the skeleton "sk-no-children-rect" should have attribute "data-loaded" with value "false"

  @sanity @happy
  Scenario: Loaded skeleton reveals content and removes loading class
    Then the skeleton "sk-title-loaded" should have attribute "data-loaded" with value "true"
    And the skeleton "sk-title-loaded" should not have the CSS class "ui-skeleton--loading"
    And the skeleton "sk-title-loaded" should contain text "Tatians UI Library"

  # ── Toggle loading state ──────────────────────────────────────────────────────

  @sanity @happy
  Scenario: Clicking toggle button transitions loading state
    Then the skeleton "sk-avatar" should have attribute "data-loaded" with value "false"
    When I click the toggle button "btn-toggle-1"
    Then the skeleton "sk-avatar" should have attribute "data-loaded" with value "true"
    And the skeleton "sk-avatar" should not have the CSS class "ui-skeleton--loading"
    When I click the toggle button "btn-toggle-1"
    Then the skeleton "sk-avatar" should have attribute "data-loaded" with value "false"
    And the skeleton "sk-avatar" should have the CSS class "ui-skeleton--loading"

  # ── Multiple independent instances ───────────────────────────────────────────

  @regression
  Scenario: Multiple skeleton instances operate independently
    Then the skeleton "sk-multi-1" should have attribute "data-loaded" with value "false"
    And the skeleton "sk-multi-2" should have attribute "data-loaded" with value "false"
    And the skeleton "sk-multi-3" should have attribute "data-loaded" with value "false"
    When I click the toggle button "btn-toggle-col1"
    Then the skeleton "sk-multi-1" should have attribute "data-loaded" with value "true"
    And the skeleton "sk-multi-2" should have attribute "data-loaded" with value "false"
    And the skeleton "sk-multi-3" should have attribute "data-loaded" with value "false"
    When I click the toggle button "btn-toggle-col2"
    Then the skeleton "sk-multi-1" should have attribute "data-loaded" with value "true"
    And the skeleton "sk-multi-2" should have attribute "data-loaded" with value "true"
    And the skeleton "sk-multi-3" should have attribute "data-loaded" with value "false"

  # ── Hero section integration ─────────────────────────────────────────────────

  @regression
  Scenario: Hero section uses Skeleton from library
    Given I navigate to the Home page
    Then at least one skeleton element with data-loaded attribute should be visible

  @regression
  Scenario: Hero skeleton auto-reveals content after delay
    Given I navigate to the Home page
    When I wait 2500 milliseconds
    Then at least one loaded skeleton element should be visible
