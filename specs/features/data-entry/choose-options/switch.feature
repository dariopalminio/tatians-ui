@data-entry @choose-options @switch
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

  # ── FEAT-027: Tamaños y posición de etiqueta ───────────────────────────────

  @feat027 @sanity
  Scenario: Switch size small renders correct dimensions
    Then the small switch should be visible
    And the small switch root should have BEM class "ui-switch--small"
    And the small switch root should not have BEM class "ui-switch--large"

  @feat027 @sanity
  Scenario: Switch size medium renders default dimensions
    Then the medium switch should be visible
    And the medium switch root should not have BEM class "ui-switch--small"
    And the medium switch root should not have BEM class "ui-switch--large"

  @feat027 @sanity
  Scenario: Switch size large renders correct dimensions
    Then the large switch should be visible
    And the large switch root should have BEM class "ui-switch--large"
    And the large switch root should not have BEM class "ui-switch--small"

  @feat027 @sanity
  Scenario: Switch with label placement left positions label on the left
    Then the label-left switch should be visible
    And the label-left switch root should have BEM class "ui-switch--label-left"
    And the label-left switch label "WiFi" should be visible

  @feat027 @sanity
  Scenario: Switch without label uses aria-label for accessibility
    Then the no-label switch control should have aria-label "Activar notificaciones"
    And the no-label switch should not contain a visible label element

  # ── FEAT-028: Modo controlado y descripción accesible ─────────────────────
  # RED phase: props isSelected, onChange, description not yet implemented in Switch.

  @feat028 @sanity
  Scenario: Controlled switch reflects isSelected prop and invokes onChange on click
    Then the controlled switch should have aria-checked "false"
    When I click the controlled switch
    Then the controlled value display should show "true"

  @feat028 @sanity
  Scenario: Uncontrolled switch with defaultSelected toggles internal state on click
    Then the uncontrolled28 switch should have aria-checked "true"
    When I click the uncontrolled28 switch
    Then the uncontrolled28 switch should have aria-checked "false"

  @feat028 @sanity
  Scenario: Switch with description shows visible description text and aria-describedby
    Then the description switch description text should be visible
    And the description switch control should have an aria-describedby attribute

  # ── FEAT-029: Icono en thumb y orientación de grupo ───────────────────────────
  # RED phase: thumbIcon prop, SwitchGroup component and demo examples not yet implemented.

  @feat029 @sanity
  Scenario: Switch con thumbIcon muestra icono dentro del thumb con aria-hidden
    When el componente switch-demo-thumb-icon-switch se renderiza
    Then el thumb del switch contiene un elemento span.ui-switch__thumb-icon visible
    And ese elemento tiene aria-hidden="true"

  @feat029 @sanity
  Scenario: Grupo de switches con orientacion horizontal dispone switches en fila
    When el grupo switch-demo-group-horizontal se renderiza
    Then el grupo tiene la clase CSS ui-switch-group--horizontal
    And el grupo contiene dos o mas switches visibles

  @feat029 @sanity
  Scenario: Grupo de switches sin orientation dispone switches en columna por defecto
    When el grupo switch-demo-group-vertical se renderiza
    Then el grupo tiene la clase CSS ui-switch-group
    And el grupo no tiene la clase CSS ui-switch-group--horizontal
    And el grupo contiene dos o mas switches visibles
