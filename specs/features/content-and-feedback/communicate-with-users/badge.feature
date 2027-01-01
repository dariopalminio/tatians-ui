# Single source of truth of the Badge: one Rule per requirement, with all its scenarios.
# Scenarios without a level tag run here. @unit and @build are verified by a test with the
# same name (docs/guides/guide-organize-living-spec.md).
#
# Shared step reuse:
# - "I use the <theme> theme" is the page-agnostic step owned by toast.steps.ts, backed by
#   DemoPage.
# - "I press the Tab key" is the page-agnostic step owned by topbar-sticky-solid.steps.ts,
#   backed by DemoPage.
# The badge steps live in badge.steps.ts, backed by BadgePage.

@content-and-feedback @communicate-with-users @badge
Feature: Badge Component
  As a user who scans a page full of icons, avatars and buttons
  I want to see on top of each one how many items are pending or whether it is active
  So that I know where to look without opening anything

  Background:
    Given I navigate to the Badge demo page

  Rule: Indicador superpuesto al hijo
    El Badge MUST mostrar a su hijo con el indicador superpuesto en la esquina que indica
    `placement`: `top-right`, `top-left`, `bottom-right` o `bottom-left`. El valor por defecto
    MUST ser `top-right`.

    @smoke @happy
    Scenario: A counter sits on the top right corner of its icon by default
      Then the child of the badge "badge-icon" should be visible
      And the badge "badge-icon" should show "5"
      And the indicator of the badge "badge-icon" should be on the "top-right" corner of its child
      And the indicator of the badge "badge-icon" should have the "danger" color

    @sanity @variation
    Scenario Outline: The indicator shows its color on the requested corner
      Then the badge "badge-corner-<placement>" should show "3"
      And the indicator of the badge "badge-corner-<placement>" should be on the "<placement>" corner of its child
      And the indicator of the badge "badge-corner-<placement>" should have the "<color>" color

      Examples:
        | color   | placement    |
        | primary | top-right    |
        | success | bottom-right |
        | warning | top-left     |
        | danger  | bottom-left  |

  Rule: Contenido del indicador
    El indicador MUST mostrar `content`, que puede ser un número, incluido el cero, o un texto
    corto. Sin `content` ni `isDot`, el Badge MUST mostrar solo a su hijo, sin indicador.

    @sanity @variation
    Scenario: A badge shows a short text as it is
      Then the badge "badge-text" should show "Nuevo"

    @sanity @variation
    Scenario: A badge shows a count of zero
      Then the badge "badge-zero" should show "0"

    @sanity @variation
    Scenario: A badge with nothing to show leaves only its child
      Then the child of the badge "badge-empty" should be visible
      And the badge "badge-empty" should show no indicator

  Rule: Tope de conteo
    Cuando `content` es un número, o un texto formado solo por dígitos, y supera `maxCount`, el
    indicador MUST mostrar el valor de `maxCount` seguido de `+`. El valor por defecto de
    `maxCount` MUST ser 99. Los demás textos MUST NOT verse afectados por el tope.

    @sanity @variation
    Scenario: A count above the limit is shown with a plus sign
      Then the badge "badge-max-count" should show "99+"

    @unit
    Scenario: A count equal to the limit is shown in full
      Given a badge with content=50 and maxCount=50
      When it is shown
      Then its indicator shows "50"

    @unit
    Scenario: A badge without a limit of its own counts up to 99
      Given a badge with content=100 and without maxCount
      When it is shown
      Then its indicator shows "99+"

    @unit
    Scenario: The count limit does not change a badge text
      Given a badge with content="Nuevo" and maxCount=9
      When it is shown
      Then its indicator shows "Nuevo"

  Rule: Modo punto
    Con `isDot`, el indicador MUST mostrarse como un punto redondo sin texto, aunque también se
    proporcione `content`.

    @sanity @variation
    Scenario: A dot badge shows no number
      Then the badge "badge-dot" should show a dot without text
      And the indicator of the badge "badge-dot" should be on the "top-right" corner of its child

    @unit
    Scenario: A dot badge ignores its content
      Given a badge with isDot and content="5"
      When it is shown
      Then its indicator is a dot
      And it does not show "5"

  Rule: Colores semánticos
    El Badge MUST aceptar `color` con los valores `default`, `primary`, `secondary`, `success`,
    `warning` y `danger`, y MUST presentar cada uno con un color distinto de los demás. El valor
    por defecto MUST ser `default`.

    @sanity @variation
    Scenario: Each badge color is different from the others
      Then every badge of the gallery should show "12"
      And every badge color should be different from the others

    @unit
    Scenario: A badge without a color is shown as default
      Given a badge with content="3" and without color
      When it is shown
      Then its indicator has the look of the default color

  Rule: Variantes visuales
    El Badge MUST aceptar `variant` con los valores `solid`, `flat` y `faded`, y MUST presentar
    cada una con una apariencia distinta dentro del mismo color. El valor por defecto MUST ser
    `solid`.

    @sanity @variation
    Scenario: Each badge variant has its own look
      Then every badge of the gallery should show "12"
      And every badge variant should look different from the others of its color

    @unit
    Scenario: A badge without a variant is shown as solid
      Given a badge with content="3" and without variant
      When it is shown
      Then its indicator has the look of the solid variant

  Rule: Forma del indicador
    El Badge MUST aceptar `shape` con los valores `circle`, de extremos completamente redondeados,
    y `rectangle`, de esquinas menos redondeadas. El valor por defecto MUST ser `circle`. `shape`
    MUST NOT alterar el modo punto.

    @sanity @variation
    Scenario: Each badge shape has its own corners
      Then the badge "badge-circle" should show "12"
      And the badge "badge-rectangle" should show "12"
      And the indicator of the badge "badge-circle" should have fully rounded ends
      And the indicator of the badge "badge-rectangle" should be less rounded than the one of "badge-circle"

    @unit
    Scenario: A badge without a shape is shown as a circle
      Given a badge with content="3" and without shape
      When it is shown
      Then its indicator has the circle shape

    @regression @variation
    Scenario: A dot badge stays round with a rectangle shape
      Then the badge "badge-dot-rectangle" should show a dot without text

  Rule: Indicador oculto
    Con `isInvisible`, el indicador MUST NOT ser visible ni estar expuesto a las tecnologías de
    asistencia. Al activarlo o desactivarlo, el hijo MUST seguir montado y conservar su estado.

    @sanity @state
    Scenario: Hiding the indicator keeps the child as it was
      Then the badge "badge-inbox" should show "5"
      When I mark the inbox of the badge as read with the keyboard
      Then the badge "badge-inbox" should show no indicator
      And the child of the badge "badge-inbox" should be visible
      And the child of the badge "badge-inbox" should have the focus

    @regression @state @a11y
    Scenario: A hidden indicator is not exposed to assistive technologies
      Then a screen reader should get "5 notificaciones" from the badge "badge-inbox"
      When I mark the inbox of the badge as read with the keyboard
      Then a screen reader should not get "5" from the badge "badge-inbox"
      And a screen reader should not get "5 notificaciones" from the badge "badge-inbox"

  Rule: Badge independiente
    Sin hijo, el Badge MUST mostrar su indicador en el flujo normal del contenido, sin
    superponerlo a otros elementos. En ese caso `placement` MUST NOT tener efecto.

    @sanity @variation
    Scenario: A badge without a child stands on its own
      Then the badge "badge-standalone" should show "8"
      And the badge "badge-standalone" should not cover the text next to it

  Rule: Descripción accesible del contador
    El consumidor MUST poder dar al indicador una descripción accesible, que las tecnologías de
    asistencia reciben en lugar del texto visible. Sin descripción, MUST recibir el texto visible
    del indicador. El conteo MUST NOT comunicarse solo por color.

    @sanity @a11y
    Scenario: A screen reader gets the description instead of the number
      Then the badge "badge-inbox" should show "5"
      And a screen reader should get "5 notificaciones" only once from the badge "badge-inbox", without a separate "5"

    @regression @a11y
    Scenario: A counter without a description is read as it is shown
      Then the badge "badge-max-count" should show "99+"
      And a screen reader should get "99+" from the badge "badge-max-count"

  Rule: Descripción accesible del punto
    Cuando el punto comunica un estado, el consumidor MUST poder describirlo para las tecnologías
    de asistencia. Sin descripción, el punto MUST tratarse como decorativo y quedar oculto para
    ellas.

    @sanity @a11y
    Scenario: A screen reader gets the status of a dot
      Then a screen reader should get "En línea" from the badge "badge-status"

    @regression @a11y
    Scenario: A dot without a description is decorative
      Then the badge "badge-dot" should show a dot without text
      And a screen reader should get only the child from the badge "badge-dot"

  Rule: Indicador sin interacción propia
    El indicador MUST NOT recibir el foco ni impedir el uso del hijo. Un clic sobre el indicador
    MUST tener el mismo efecto que un clic sobre la parte del hijo que tapa.

    @sanity @state
    Scenario: Clicking on the indicator activates the button under it
      Then the badge "badge-button" should show "5"
      When I click on the part of the indicator that covers the button of the badge "badge-button"
      Then the button of the badge "badge-button" should have been activated 1 time

    @sanity @keyboard @a11y
    Scenario: The badge adds no stop to the keyboard navigation
      Then the badge "badge-button" should show "5"
      When I move the focus to the button of the badge "badge-button"
      And I press the Tab key
      Then the button after the badge "badge-button" should have the focus

  Rule: Estilo basado en tokens semánticos
    El Badge MUST obtener sus colores, tamaños, radios y desplazamientos de tokens semánticos
    `--ui-*`, sin valores visuales fijos, de modo que se adapte al tema claro y al oscuro.

    @regression @variation
    Scenario: The badges take the colors of the dark theme when the theme changes
      Given I use the light theme
      Then every badge of the gallery should show "12"
      When I switch the badges from the light theme to the dark theme
      Then every badge of the gallery should have taken the colors of the dark theme without reloading the page

  Rule: Auditoría de accesibilidad sin violaciones
    El Badge MUST cumplir WCAG 2.1 AA y pasar una auditoría axe-core sin violaciones en todas las
    combinaciones de `color` y `variant`, en tema claro y en tema oscuro.

    @regression @a11y
    Scenario Outline: The badges have no accessibility violations in either theme
      Given I use the <theme> theme
      Then every badge of the gallery should show "12"
      And a screen reader should get "En línea" from the badge "badge-status"
      And the badges of the gallery should have no accessibility violations, contrast included

      Examples:
        | theme |
        | light |
        | dark  |

  Rule: Identificadores de testing
    El elemento raíz del Badge MUST tener `data-testid="ui-badge"` por defecto, con hijo o sin él.
    Cuando se pasa `testId`, MUST usar ese valor en su lugar.

    @unit
    Scenario: A badge has a default identifier
      Given a badge without testId
      When it is shown
      Then its root has data-testid="ui-badge"

    @unit
    Scenario: A badge uses the identifier given by its consumer
      Given a badge with testId="inbox-badge-unread"
      When it is shown
      Then its root has data-testid="inbox-badge-unread"

  Rule: Valores restringidos por tipos
    Los tipos públicos del Badge MUST rechazar en compilación, con TypeScript en modo strict,
    cualquier valor de `color`, `variant`, `placement` o `shape` distinto de los admitidos.

    @build
    Scenario: An invalid badge option does not compile
      Given a project with TypeScript in strict mode that uses the badge
      When it is compiled with a value that color, variant, placement or shape does not accept
      Then the compilation fails with a type error in that prop

  Rule: Compatibilidad de consumo
    El Badge y sus tipos MUST exportarse desde el paquete público en formato ESM y CJS, y el
    componente MUST poder usarse como componente cliente en entornos con React Server Components
    (directiva `"use client"`).

    @build
    Scenario: The published package offers the badge as a client component
      Given an application that depends on the published package
      When it gets Badge with import or with require
      Then it receives the component and can render it
      And the package declares itself as client code
