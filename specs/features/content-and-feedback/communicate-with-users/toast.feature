# Single source of truth of the Toast: one Rule per requirement, with all its scenarios.
# Scenarios without a level tag run here. @unit and @build are verified by a test with the
# same name, and @manual by a person (docs/guides/guide-organize-living-spec.md).
#
# Shared step reuse:
# - "the user prefers reduced motion" is the page-agnostic step owned by
#   number-input.steps.ts, backed by DemoPage.
# The toast steps live in toast.steps.ts, backed by ToastPage.
# Time is simulated: no scenario waits for the real seconds it mentions.

@content-and-feedback @communicate-with-users @toast
Feature: Toast Component
  As a user who has just completed an action
  I want a temporary message with its result that does not interrupt me
  So that I can keep working and read it at my own pace

  Background:
    Given I navigate to the Toast demo page

  Rule: Variantes semánticas
    El Toast MUST aceptar `variant` con los valores `success`, `error`, `warning`, `info` y
    `default`, y MUST aplicar a cada una su propio color. El valor por defecto MUST ser `default`.

    @sanity @variation
    Scenario: Each variant has its own color
      Then every toast variant should be visible
      And every toast variant should have its own color

    @unit
    Scenario: A toast without a variant is shown as default
      Given a toast without a variant
      When it is shown
      Then it has the look of the default variant

  Rule: Ícono por variante
    El Toast MUST mostrar un ícono por defecto distinto para cada variante, de modo que la
    severidad no dependa solo del color. El ícono por defecto MUST quedar oculto para las
    tecnologías de asistencia.

    @sanity @variation @a11y
    Scenario: Each variant has its own decorative icon
      Then every toast variant should be visible
      And every toast variant should have its own decorative icon

  Rule: Ícono personalizado
    Cuando el consumidor proporciona un ícono, el Toast MUST mostrarlo en lugar del ícono por
    defecto de la variante, sin alterar el color ni la semántica de esta.

    @sanity @variation
    Scenario: A custom icon replaces the default one and keeps the error semantics
      Then the toast "toast-custom-icon" should be visible
      And the toast "toast-custom-icon" should show only its own icon
      And the toast "toast-custom-icon" should keep the color and the role of an error

  Rule: Título y descripción opcionales
    El Toast MUST mostrar `title` y `description` cuando se proporcionan. Cuando falta alguno,
    MUST NOT dejar en su lugar un elemento vacío.

    @sanity @happy
    Scenario: A toast shows its title and its description
      When I save the changes
      Then the toast "toast-saved" should show "Cambios guardados"
      And the toast "toast-saved" should show "Tu perfil está actualizado."

    @unit
    Scenario: A toast without a title leaves no empty title
      Given a toast with a description and no title
      When it is shown
      Then the description is visible
      And there is no empty title element

  Rule: Visibilidad controlada
    El Toast MUST mostrarse solo mientras `isVisible` es `true`, que es su valor por defecto.
    Cuando pasa a `false`, MUST retirarse del DOM, a más tardar al terminar la animación de
    salida. El Toast MUST NOT ocultarse por sí mismo: solicita el cierre con `onClose` y el
    consumidor decide.

    @unit
    Scenario: A toast that starts hidden is not on the page
      Given a toast with isVisible=false
      When the component is mounted
      Then the toast is not in the DOM

    @unit
    Scenario: A hidden toast leaves the page when its exit animation ends
      Given a visible toast
      When isVisible becomes false and the exit animation ends
      Then the toast is no longer in the DOM

    @unit
    Scenario: A toast stays open when its consumer ignores the close request
      Given a visible toast whose consumer does not change isVisible
      When the user activates the close button
      Then onClose is called
      And the toast is still visible

  Rule: Cierre automático
    Cuando `timeout` es mayor que 0, el Toast MUST emitir `onClose` una sola vez al acumular ese
    tiempo visible, en milisegundos y sin contar las pausas. El valor por defecto MUST ser 5000
    para todas las variantes.

    @smoke @happy
    Scenario: A success toast closes by itself when its time is up
      When I save the changes
      Then the toast "toast-saved" should be visible
      When 2.9 seconds pass
      Then the toast "toast-saved" should still be open
      When 0.1 seconds pass
      Then the toast "toast-saved" should disappear
      And the toast "toast-saved" should have asked to close 1 time

    @unit
    Scenario: A toast without a time limit of its own closes after 5 seconds
      Given a visible toast of any variant without timeout
      When 5000 ms pass without interaction
      Then onClose is called

  Rule: Toast persistente
    Cuando `timeout` es 0, negativo o no finito, el Toast MUST NOT cerrarse automáticamente y
    MUST permanecer visible hasta que el consumidor lo oculte.

    @unit
    Scenario: A persistent toast never asks to close by itself
      Given an error toast with timeout=0
      When one minute passes without interaction
      Then onClose is not called
      And the toast is still visible

  Rule: Ciclo de vida de la cuenta
    La cuenta del cierre automático MUST empezar completa cada vez que el Toast se muestra y MUST
    cancelarse cuando se oculta o se desmonta. Una actualización que no cambie `timeout` ni
    `isVisible` MUST NOT reiniciarla. Un cambio de `timeout` con el Toast visible MUST reiniciarla
    con el nuevo valor.

    @sanity @state
    Scenario: A toast counts from the start each time it is shown
      When I save the changes
      Then the toast "toast-saved" should be visible
      When 2 seconds pass
      And I close the toast "toast-saved"
      Then the toast "toast-saved" should disappear
      When I save the changes
      Then the toast "toast-saved" should be visible
      When 2.9 seconds pass
      Then the toast "toast-saved" should have asked to close 1 time
      When 0.1 seconds pass
      Then the toast "toast-saved" should disappear
      And the toast "toast-saved" should have asked to close 2 times

    @unit
    Scenario: A toast closed by the user does not ask to close again
      Given a toast with timeout=3000 that the user closed after 1000 ms
      When another 3000 ms pass
      Then onClose is not called again

    @unit
    Scenario: Updating the message does not restart the countdown
      Given a visible toast with timeout=3000
      When its description changes after 2000 ms
      Then onClose is called 3000 ms after the toast was shown

    @unit
    Scenario: Changing the time limit restarts the countdown
      Given a visible toast with timeout=3000
      When timeout changes to 5000 after 2000 ms
      Then onClose is called 5000 ms after the change

  Rule: Pausa por interacción
    La cuenta del cierre automático MUST pausarse mientras el puntero está sobre el Toast o el foco
    está dentro de él. Cuando no queda ninguna de las dos condiciones, MUST continuar con el tiempo
    restante.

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

    @unit
    Scenario: The countdown stays paused while the pointer or the focus remains
      Given a toast paused with the pointer over it and the focus inside
      When the pointer leaves and the focus stays inside
      Then the countdown is still paused

  Rule: Cierre manual
    El Toast MUST mostrar un botón de cerrar que emite `onClose` al activarse, con independencia de
    que el cierre automático esté activo.

    @sanity @happy
    Scenario: A persistent error toast stays until the user closes it
      Then the toast "ui-toast-error" should be visible
      When 60 seconds pass
      Then the toast "ui-toast-error" should be visible
      When I close the toast "ui-toast-error"
      Then the toast "ui-toast-error" should disappear

  Rule: Botón de cerrar accesible
    El botón de cerrar MUST ser un botón nativo con `aria-label="Close"`, alcanzable con Tab,
    activable con Enter y Espacio, y con un indicador de foco visible.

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

    @unit
    Scenario: The close button is a native button named Close
      Given a visible toast
      When its close button is looked up by its accessible name
      Then a native button named "Close" is found

  Rule: Independencia entre Toasts
    Cuando hay varios Toasts en pantalla, cada uno MUST gestionar su cuenta, su pausa y su cierre
    sin afectar a los demás.

    @sanity @state
    Scenario: Closing one of several toasts leaves the others in place
      Then the toast "toast-stack-2" should be visible
      When I close the toast "toast-stack-2"
      Then the toast "toast-stack-2" should disappear
      And the toast "toast-stack-1" should be visible
      And the toast "toast-stack-3" should be visible

    @sanity @state
    Scenario: Pausing one of two toasts does not pause the other
      When I export the two reports
      Then the toast "toast-export-1" should be visible
      And the toast "toast-export-2" should be visible
      When I place the pointer over the toast "toast-export-1"
      And 5 seconds pass
      Then the toast "toast-export-2" should disappear
      And the toast "toast-export-1" should still be open

  Rule: Anuncio según la severidad
    La variante `error` MUST exponer `role="alert"` y `aria-live="assertive"`. Las demás variantes
    MUST exponer `role="status"` y `aria-live="polite"`. Al aparecer el Toast, su título y su
    descripción MUST ser anunciados por los lectores de pantalla.

    @sanity @variation @a11y
    Scenario: Each variant is announced according to its severity
      Then every toast variant should announce its message
        | variant | role   | politeness | message                      |
        | success | status | polite     | Cambios guardados            |
        | error   | alert  | assertive  | No se pudo guardar           |
        | warning | status | polite     | Tu sesión está por expirar   |
        | info    | status | polite     | Hay una versión nueva        |
        | default | status | polite     | Copiado al portapapeles      |

    @regression @manual @a11y
    Scenario: A screen reader reads the title and the description when a toast appears
      Given a screen reader is active
      When a success toast appears, and later an error toast
      Then the screen reader reads the title and the description of each one
      And it does not read the close button
      And only the error toast interrupts the current reading

  Rule: Aparición sin interrumpir
    El Toast MUST NOT tomar el foco al aparecer ni bloquear la interacción con el resto de la
    página.

    @regression @a11y
    Scenario: A toast appears without interrupting the user who is typing
      When I add the note "Comprar pan" with the keyboard
      Then the toast "toast-note-saved" should be visible
      And the note field should have the focus
      When I keep typing " y leche"
      Then the note field should contain "Comprar pan y leche"

  Rule: Movimiento reducido
    El Toast MUST animar su entrada y su salida, salvo cuando el usuario tiene activada la
    preferencia `prefers-reduced-motion: reduce`; en ese caso MUST aparecer y desaparecer sin
    animación.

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

  Rule: Estilo basado en tokens semánticos
    El Toast MUST obtener sus colores, espaciados, radios y sombras de tokens semánticos `--ui-*`,
    sin valores visuales fijos, de modo que se adapte al tema claro y al oscuro.

    @regression @variation
    Scenario: The toasts take the colors of the dark theme when the theme changes
      Given I use the light theme
      Then every toast variant should be visible
      When I switch from the light theme to the dark theme
      Then every toast variant should have changed its colors

  Rule: Auditoría de accesibilidad sin violaciones
    El Toast MUST cumplir WCAG 2.1 AA y pasar una auditoría axe-core sin violaciones en todas sus
    variantes, en tema claro y en tema oscuro.

    @regression @a11y
    Scenario Outline: The toast variants have no accessibility violations in the <theme> theme
      Given I use the <theme> theme
      Then every toast variant should be visible
      And the toast variants should have no accessibility violations, contrast included

      Examples:
        | theme |
        | light |
        | dark  |

  Rule: Identificadores de testing
    El elemento raíz del Toast MUST tener `data-testid="ui-toast-{variant}"` por defecto. Cuando se
    pasa `testId`, MUST usar ese valor en su lugar.

    @unit
    Scenario: A toast is identified by its variant by default
      Given a toast of any variant without testId
      When it is shown
      Then its root has data-testid="ui-toast-{variant}"

    @unit
    Scenario: A toast uses the identifier given by its consumer
      Given a toast with testId="profile-toast-saved"
      When it is shown
      Then its root has data-testid="profile-toast-saved"

  Rule: Compatibilidad de consumo
    El Toast y sus tipos MUST exportarse desde el paquete público en formato ESM y CJS, y el
    componente MUST poder usarse como componente cliente en entornos con React Server Components
    (directiva `"use client"`).

    @build
    Scenario: The published package offers the toast as a client component
      Given an application that depends on the published package
      When it gets Toast with import or with require
      Then it receives the component and can render it
      And the package declares itself as client code
