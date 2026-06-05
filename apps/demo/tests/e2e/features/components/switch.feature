@switch
Feature: Switch Component
  As a developer using the UI library
  I want to verify the Switch component renders and interacts correctly
  So that I can trust the component works as expected in a real application

  Background:
    Given I navigate to the Switch demo page

  @smoke @happy
  Scenario: Default switch toggles from off to on on click
    Then the default switch should be visible
    And the default switch should have aria-checked "false"
    When I click the default switch
    Then the default switch should have aria-checked "true"

  @sanity @regression
  Scenario: Default switch toggles from off to on with Space key
    Then the default switch should be visible
    And the default switch should have aria-checked "false"
    When I focus and press Space on the default switch
    Then the default switch should have aria-checked "true"

  @smoke @regression
  Scenario: Disabled switch does not respond to click
    Then the disabled off switch should be visible
    And the disabled off switch should be disabled
    And the disabled off switch should have aria-checked "false"
    When I force-click the disabled off switch
    Then the disabled off switch should have aria-checked "false"

  @sanity @happy
  Scenario: Pre-checked switch has aria-checked true and visible label
    Then the checked switch should have aria-checked "true"
    And the checked switch label "Dark mode" should be visible
