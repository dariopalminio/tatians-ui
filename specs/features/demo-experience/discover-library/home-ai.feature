@demo-experience @discover-library @home-ai
Feature: Home AI Section
  As a visitor on the demo site
  I want the AI section to render static mock blocks without making real AI API calls
  So that I can see the AI-friendly design without incurring external dependencies

  @smoke @happy
  Scenario: AI section renders static mock blocks with no real AI API calls
    Given I navigate to the Home page tracking AI requests
    Then the AI section should be visible
    And the AI section should contain the heading "AI-Friendly by Design"
    And the AI prompt mock should be visible
    And the AI generated code mock should be visible
    And no AI API requests should have been made
