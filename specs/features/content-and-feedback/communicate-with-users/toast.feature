# Shared step reuse:
# - "the user prefers reduced motion" is the page-agnostic step owned by
#   number-input.steps.ts, backed by DemoPage.
# The toast steps live in toast.steps.ts, backed by ToastPage.
# Each group names the requirement of the Toast specification it derives from.
# Time is simulated: no scenario waits for the real seconds it mentions.

@toast @content-and-feedback @communicate-with-users
Feature: Toast Component
  As a user who has just completed an action
  I want a temporary message with its result that does not interrupt me
  So that I can keep working and read it at my own pace

  Background:
    Given I navigate to the Toast demo page

  # ── Requirement: Cierre automático ────────────────────────────────────────────

  @smoke @happy
  Scenario: A success toast closes by itself when its time is up
    When I save the changes
    Then the toast "toast-saved" should be visible
    When 2.9 seconds pass
    Then the toast "toast-saved" should still be open
    When 0.1 seconds pass
    Then the toast "toast-saved" should disappear
    And the toast "toast-saved" should have asked to close 1 time

  # ── Requirement: Variantes semánticas ─────────────────────────────────────────

  @sanity @variation
  Scenario: Each variant has its own color
    Then every toast variant should be visible
    And every toast variant should have its own color

  # ── Requirement: Anuncio según la severidad ───────────────────────────────────

  @sanity @variation @a11y
  Scenario: Each variant is announced according to its severity
    Then every toast variant should announce its message
      | variant | role   | politeness | message                      |
      | success | status | polite     | Cambios guardados            |
      | error   | alert  | assertive  | No se pudo guardar           |
      | warning | status | polite     | Tu sesión está por expirar   |
      | info    | status | polite     | Hay una versión nueva        |
      | default | status | polite     | Copiado al portapapeles      |

  # ── Requirement: Ícono personalizado ──────────────────────────────────────────

  @sanity @variation
  Scenario: A custom icon replaces the default one and keeps the error semantics
    Then the toast "toast-custom-icon" should be visible
    And the toast "toast-custom-icon" should show only its own icon
    And the toast "toast-custom-icon" should keep the color and the role of an error

  # ── Requirement: Pausa por interacción ────────────────────────────────────────

  @sanity @state
  Scenario: The countdown pauses under the pointer and resumes with the remaining time
    When I save the changes
    Then the toast "toast-saved" should be visible
    When 1 second passes
    And I place the pointer over the toast "toast-saved"
    And 10 seconds pass
    Then the toast "toast-saved" should still be open
    When I move the pointer away from the toast
    And 1.9 seconds pass
    Then the toast "toast-saved" should still be open
    When 0.1 seconds pass
    Then the toast "toast-saved" should disappear

  @sanity @state @keyboard
  Scenario: The countdown pauses while the focus is inside the toast
    When I save the changes
    Then the toast "toast-saved" should be visible
    When I move the focus to the close button of the toast "toast-saved"
    And 10 seconds pass
    Then the toast "toast-saved" should still be open
    When I move the focus out of the toast
    And 3 seconds pass
    Then the toast "toast-saved" should disappear

  # ── Requirement: Botón de cerrar accesible ────────────────────────────────────

  @sanity @keyboard @a11y
  Scenario Outline: A toast can be closed with the keyboard using <key>
    When I save the changes
    Then the toast "toast-saved" should be visible
    When I move the focus to the close button of the toast "toast-saved"
    Then the close button of the toast "toast-saved" should show that it has the focus
    When I activate the focused close button with "<key>"
    Then the toast "toast-saved" should disappear
    And the toast "toast-saved" should have asked to close 1 time

    Examples:
      | key   |
      | Enter |
      | Space |

  # ── Requirements: Cierre manual, Toast persistente ────────────────────────────

  @sanity @happy
  Scenario: A persistent error toast stays until the user closes it
    Then the toast "ui-toast-error" should be visible
    When 60 seconds pass
    Then the toast "ui-toast-error" should be visible
    When I close the toast "ui-toast-error"
    Then the toast "ui-toast-error" should disappear

  # ── Requirement: Independencia entre Toasts ───────────────────────────────────

  @sanity @state
  Scenario: Closing one of several toasts leaves the others in place
    Then the toast "toast-stack-2" should be visible
    When I close the toast "toast-stack-2"
    Then the toast "toast-stack-2" should disappear
    And the toast "toast-stack-1" should be visible
    And the toast "toast-stack-3" should be visible

  # ── Requirement: Aparición sin interrumpir ────────────────────────────────────

  @regression @a11y
  Scenario: A toast appears without interrupting the user who is typing
    When I add the note "Comprar pan" with the keyboard
    Then the toast "toast-note-saved" should be visible
    And the note field should have the focus
    When I keep typing " y leche"
    Then the note field should contain "Comprar pan y leche"

  # ── Requirement: Movimiento reducido ──────────────────────────────────────────

  @regression @variation
  Scenario: A toast animates its entrance and its exit
    When I save the changes
    Then the toast "toast-saved" should be visible
    When I close the toast "toast-saved"
    Then the toast "toast-saved" should disappear
    And the toast "toast-saved" should have played 2 animations

  @regression @a11y
  Scenario: A toast appears and disappears without animation when the user prefers reduced motion
    Given the user prefers reduced motion
    When I save the changes
    Then the toast "toast-saved" should be visible
    When I close the toast "toast-saved"
    Then the toast "toast-saved" should disappear
    And the toast "toast-saved" should have played 0 animations

  # ── Requirement: Estilo basado en tokens semánticos ───────────────────────────

  @regression @variation
  Scenario: The toasts take the colors of the dark theme when the theme changes
    Given I use the light theme
    Then every toast variant should be visible
    When I switch from the light theme to the dark theme
    Then every toast variant should have changed its colors

  # ── Requirement: Auditoría de accesibilidad sin violaciones ───────────────────

  @regression @a11y
  Scenario Outline: The toast variants have no accessibility violations in the <theme> theme
    Given I use the <theme> theme
    Then every toast variant should be visible
    And the toast variants should have no accessibility violations, contrast included

    Examples:
      | theme |
      | light |
      | dark  |
