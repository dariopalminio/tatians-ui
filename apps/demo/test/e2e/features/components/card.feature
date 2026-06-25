@card
Feature: Card Component
  As a developer using the UI library
  I want to verify the Card component and its slots render correctly from the library
  So that I can trust the component works as expected in a real application

  # ── ComponentShowcase — Card slots ───────────────────────────────────────────

  @sanity @happy
  Scenario: Card renders in the showcase section
    Given I navigate to the Home page
    Then the components section should be visible
    And the card image preview should be visible

  @sanity @regression
  Scenario: Card uses BEM base class from library
    Given I navigate to the Home page
    Then the first card in the components section should have the CSS class "ui-card"

  @sanity @regression
  Scenario: Card header slot renders text content
    Given I navigate to the Home page
    Then the components section should contain the text "Tatians UI"

  @sanity @regression
  Scenario: Card body slot renders description text
    Given I navigate to the Home page
    Then the components section should contain the text "Make beautiful websites regardless of your design experience."

  @sanity @regression
  Scenario: Card footer slot renders link
    Given I navigate to the Home page
    Then the components section should contain a link matching "Visit source code on GitHub"

  # ── PrinciplesSection — Card grid ────────────────────────────────────────────

  @regression @regression
  Scenario: Principle cards render from library
    Given I navigate to the Home page
    Then the principles section should be visible
    And the principles section should have at least one card with the CSS class "ui-card"

  @regression @regression
  Scenario: Principle card header and body slots render content
    Given I navigate to the Home page
    Then the principles section should contain the text "Accessibility First"

  # ── AISection — dark card ─────────────────────────────────────────────────────

  @regression @regression
  Scenario: AI card renders from library in AI section
    Given I navigate to the Home page
    Then the AI section should be visible
    And the first card in the AI section should have the CSS class "ui-card"

  @regression @regression
  Scenario: AI card renders assistant header and code mock content
    Given I navigate to the Home page
    Then the AI section should contain the text "AI Assistant"
