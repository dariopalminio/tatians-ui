@demo-experience @discover-library @home-footer
Feature: Home Footer Section
  As a visitor on the demo site
  I want the footer to render with all main groups, logo, and links
  So that I can navigate to product, community, and legal information

  @smoke @happy
  Scenario: Footer renders with logo, section headings, and GitHub link
    Given I navigate to the Home page
    Then the main footer should be visible
    And the footer should show the "Tatians Logo"
    And the footer should have the section heading "Product"
    And the footer should have the section heading "Community"
    And the footer should have the section heading "Legal"
    And the footer should have a link named "GitHub"
