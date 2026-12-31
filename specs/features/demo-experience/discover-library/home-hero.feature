@demo-experience @discover-library @home-hero
Feature: Home Hero Section
  As a visitor on the demo site
  I want the hero section to render with a heading and CTA buttons that navigate correctly
  So that I can discover and explore the UI library

  Background:
    Given I navigate to the Home page
    And the hero section is visible

  # ── Render ────────────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Hero renders with title and CTA actions
    Then the main heading at level 1 should be visible
    And the element "landing-hero-get-started" should be visible
    And the element "landing-hero-view-components" should be visible

  # ── Navigation ────────────────────────────────────────────────────────────────

  @smoke @happy
  Scenario: Get Started button navigates to the button page
    When I click the CTA button "landing-hero-get-started"
    Then the URL should match "/button"

  @sanity @regression
  Scenario: View Components button scrolls to components section
    When I click the CTA button "landing-hero-view-components"
    Then the URL should match "/#components"
    And the components section should be visible
