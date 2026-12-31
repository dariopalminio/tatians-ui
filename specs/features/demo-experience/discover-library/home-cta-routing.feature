@demo-experience @discover-library @home-cta-routing
Feature: Home CTA Routing
  As a visitor on the demo site
  I want the CTA buttons to navigate correctly to internal and external resources
  So that I can get started with the library and read the documentation

  @smoke @happy
  Scenario: Get Started Now routes to the internal button page
    Given I navigate to the Home page
    When I click the CTA button "landing-cta-get-started-now"
    Then the URL should match "/button"

  @sanity @regression
  Scenario: Read Documentation opens external documentation in a new tab
    Given I navigate to the Home page with open window tracking
    When I click the CTA button "landing-cta-read-documentation"
    Then a new window should have been opened with a GitHub URL containing "tatians-ui"
    And the window should have been opened with target "_blank"
    And the window should have been opened with "noopener" features
