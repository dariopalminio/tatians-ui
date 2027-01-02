# Single source of truth of the Tabs: one Rule per requirement, with all its scenarios.
# Scenarios without a level tag run here. @unit and @build are verified by a test with the
# same name (docs/guides/guide-organize-living-spec.md).
#
# Shared step reuse, all of them backed by DemoPage:
# - "I use the <theme> theme" is owned by toast.steps.ts.
# - "the user prefers reduced motion" is owned by number-input.steps.ts.
# - "I press the Tab key" is owned by topbar-sticky-solid.steps.ts.
# The tabs steps live in tabs.steps.ts, backed by TabsPage.

@layout-and-navigation @navigate-between-views @tabs
Feature: Tabs Component
  As a user who reads a page split into sections
  I want to switch between them from a list of tabs
  So that I see one section at a time, without reloading the page or losing what I was doing

  Background:
    Given I navigate to the Tabs demo page

  Rule: Cambio de pestaña
    Al hacer clic en una pestaña, el componente Tabs MUST seleccionarla, mostrar su panel y ocultar
    los demás. MUST NOT haber más de una pestaña seleccionada a la vez. Un clic en la pestaña ya
    seleccionada MUST NOT cambiar nada.

    @smoke @happy
    Scenario: Clicking a tab shows its panel and hides the others
      Then the tabs "tabs-basic" should show the tabs "Resumen, Detalles, Reseñas"
      And only the tab "Resumen" of the tabs "tabs-basic" should be selected, with only its panel visible
      When I click the tab "Detalles" of the tabs "tabs-basic"
      Then only the tab "Detalles" of the tabs "tabs-basic" should be selected, with only its panel visible

    @sanity @state
    Scenario: Clicking the selected tab keeps it selected
      Then only the tab "Resumen" of the tabs "tabs-basic" should be selected, with only its panel visible
      When I click the tab "Resumen" of the tabs "tabs-basic"
      Then only the tab "Resumen" of the tabs "tabs-basic" should be selected, with only its panel visible
      And the tabs "tabs-basic" should have notified no change

  Rule: Selección inicial
    Sin `selectedKey`, el Tabs MUST empezar con la pestaña que indica `defaultSelectedKey`. Si
    tampoco se proporciona, MUST empezar con la primera pestaña no deshabilitada.

    @sanity @variation
    Scenario: The tabs start on the tab chosen by the developer
      Then the tabs "tabs-default" should show the tabs "Resumen, Detalles, Reseñas"
      And only the tab "Detalles" of the tabs "tabs-default" should be selected, with only its panel visible

    @sanity @variation
    Scenario: The tabs start on the first available tab
      Then the tabs "tabs-edges" should show the tabs "Resumen, Detalles, Reseñas, Envíos"
      And only the tabs "Resumen, Envíos" of the tabs "tabs-edges" should be exposed as disabled
      And only the tab "Detalles" of the tabs "tabs-edges" should be selected, with only its panel visible

  Rule: Aviso de cambio de selección
    Cada vez que el usuario elige una pestaña distinta de la seleccionada, con el ratón o con el
    teclado, el Tabs MUST invocar `onSelectionChange` una sola vez con la clave de esa pestaña.

    @sanity @state
    Scenario: Choosing another tab notifies its key once
      Then only the tab "Resumen" of the tabs "tabs-basic" should be selected, with only its panel visible
      When I click the tab "Detalles" of the tabs "tabs-basic"
      And I press "ArrowRight" on the tabs
      Then only the tab "Reseñas" of the tabs "tabs-basic" should be selected, with only its panel visible
      And the tabs "tabs-basic" should have notified only the keys "details, reviews", in that order

  Rule: Selección controlada
    Con `selectedKey`, la pestaña seleccionada y el panel visible MUST ser siempre los de esa clave.
    La elección del usuario MUST notificarse, pero MUST NOT cambiar la selección hasta que cambie
    `selectedKey`. Si la clave no corresponde a ninguna pestaña, MUST NOT haber pestaña seleccionada
    ni panel visible.

    @sanity @state
    Scenario: Controlled tabs follow the key of the consumer
      Then only the tab "Resumen" of the tabs "tabs-controlled" should be selected, with only its panel visible
      When I click the button that takes the tabs "tabs-controlled" to "Reseñas"
      Then only the tab "Reseñas" of the tabs "tabs-controlled" should be selected, with only its panel visible

    @sanity @state
    Scenario: Controlled tabs do not change by themselves
      Then only the tab "Resumen" of the tabs "tabs-fixed" should be selected, with only its panel visible
      When I click the tab "Detalles" of the tabs "tabs-fixed"
      Then the tabs "tabs-fixed" should have notified only the keys "details", in that order
      And only the tab "Resumen" of the tabs "tabs-fixed" should be selected, with only its panel visible

    @regression @state
    Scenario: An unknown key leaves the tabs without a selection
      Then the tabs "tabs-unknown" should show the tabs "Resumen, Detalles, Reseñas"
      And no tab of the tabs "tabs-unknown" should be selected, and no panel visible

  Rule: Conservación del contenido de los paneles
    Al cambiar de pestaña, el contenido de los paneles ocultos MUST conservar su estado.

    @sanity @state
    Scenario: A text typed in a panel is still there after coming back
      Given I click the tab "Detalles" of the tabs "tabs-basic"
      And I type "Hola" in the text field of the tabs "tabs-basic"
      When I click the tab "Resumen" of the tabs "tabs-basic"
      Then only the tab "Resumen" of the tabs "tabs-basic" should be selected, with only its panel visible
      When I click the tab "Detalles" of the tabs "tabs-basic"
      Then the text field of the tabs "tabs-basic" should show "Hola"

  Rule: Pestaña deshabilitada
    Una pestaña con `isDisabled` MUST mostrarse atenuada y exponer `aria-disabled="true"`. Al recibir
    un clic, Enter o Espacio, MUST NOT cambiar la selección ni el panel visible, y MUST NOT
    notificarse ningún cambio.

    @sanity @variation @a11y
    Scenario: A disabled tab looks dimmed and is exposed as disabled
      Then only the tab "Resumen" of the tabs "tabs-disabled" should be selected, with only its panel visible
      And the tab "Reseñas" of the tabs "tabs-disabled" should look dimmed next to "Detalles"
      And only the tabs "Reseñas" of the tabs "tabs-disabled" should be exposed as disabled

    @sanity @state
    Scenario: Clicking a disabled tab changes nothing
      Then only the tabs "Reseñas" of the tabs "tabs-disabled" should be exposed as disabled
      When I click the disabled tab "Reseñas" of the tabs "tabs-disabled"
      Then only the tab "Resumen" of the tabs "tabs-disabled" should be selected, with only its panel visible
      And the tabs "tabs-disabled" should have notified no change

    @unit
    Scenario: A disabled tab ignores Enter and Space
      Given a group of tabs with "Resumen" selected and "Reseñas" disabled
      When "Reseñas" receives Enter or Space
      Then "Resumen" is still selected and its panel is still visible
      And no selection change is notified

  Rule: Navegación con las flechas
    Con el foco en una pestaña, las flechas Derecha e Izquierda en horizontal, y Abajo y Arriba en
    vertical, MUST llevar el foco y la selección a la pestaña siguiente y a la anterior. MUST omitir
    las deshabilitadas y dar la vuelta en los extremos. Las flechas de la otra orientación MUST NOT
    mover el foco ni la selección.

    @smoke @keyboard @a11y
    Scenario: The right arrow selects the next tab
      Given I move the focus to the tab "Resumen" of the tabs "tabs-basic"
      When I press "ArrowRight" on the tabs
      Then the tab "Detalles" of the tabs "tabs-basic" should have the focus
      And only the tab "Detalles" of the tabs "tabs-basic" should be selected, with only its panel visible

    @sanity @keyboard @a11y
    Scenario: The arrow keys skip a disabled tab
      Then only the tabs "Detalles" of the tabs "tabs-skip" should be exposed as disabled
      When I move the focus to the tab "Resumen" of the tabs "tabs-skip"
      And I press "ArrowRight" on the tabs
      Then the tab "Reseñas" of the tabs "tabs-skip" should have the focus
      And only the tab "Reseñas" of the tabs "tabs-skip" should be selected, with only its panel visible
      When I press "ArrowLeft" on the tabs
      Then the tab "Resumen" of the tabs "tabs-skip" should have the focus
      And only the tab "Resumen" of the tabs "tabs-skip" should be selected, with only its panel visible

    @regression @keyboard @a11y
    Scenario: The arrow keys wrap around at both ends of the tab list
      Given I click the tab "Reseñas" of the tabs "tabs-basic"
      Then the tab "Reseñas" of the tabs "tabs-basic" should have the focus
      When I press "ArrowRight" on the tabs
      Then the tab "Resumen" of the tabs "tabs-basic" should have the focus
      And only the tab "Resumen" of the tabs "tabs-basic" should be selected, with only its panel visible
      When I press "ArrowLeft" on the tabs
      Then the tab "Reseñas" of the tabs "tabs-basic" should have the focus
      And only the tab "Reseñas" of the tabs "tabs-basic" should be selected, with only its panel visible

    @sanity @keyboard @a11y
    Scenario: The up and down arrows move along vertical tabs
      Given I move the focus to the tab "Resumen" of the tabs "tabs-vertical"
      When I press "ArrowDown" on the tabs
      Then the tab "Detalles" of the tabs "tabs-vertical" should have the focus
      And only the tab "Detalles" of the tabs "tabs-vertical" should be selected, with only its panel visible
      When I press "ArrowDown" on the tabs
      Then the tab "Reseñas" of the tabs "tabs-vertical" should have the focus
      And only the tab "Reseñas" of the tabs "tabs-vertical" should be selected, with only its panel visible
      When I press "ArrowUp" on the tabs
      Then the tab "Detalles" of the tabs "tabs-vertical" should have the focus
      And only the tab "Detalles" of the tabs "tabs-vertical" should be selected, with only its panel visible

    # Checked after each key: two arrows that did move would end up where they started.
    @regression @keyboard @a11y
    Scenario: The arrow keys of the other orientation do nothing
      Given I move the focus to the tab "Resumen" of the tabs "tabs-basic"
      When I press "ArrowDown" on the tabs
      Then the tab "Resumen" of the tabs "tabs-basic" should have the focus
      And only the tab "Resumen" of the tabs "tabs-basic" should be selected, with only its panel visible
      When I press "ArrowUp" on the tabs
      Then the tab "Resumen" of the tabs "tabs-basic" should have the focus
      And only the tab "Resumen" of the tabs "tabs-basic" should be selected, with only its panel visible
      When I move the focus to the tab "Resumen" of the tabs "tabs-vertical"
      And I press "ArrowRight" on the tabs
      Then the tab "Resumen" of the tabs "tabs-vertical" should have the focus
      And only the tab "Resumen" of the tabs "tabs-vertical" should be selected, with only its panel visible
      When I press "ArrowLeft" on the tabs
      Then the tab "Resumen" of the tabs "tabs-vertical" should have the focus
      And only the tab "Resumen" of the tabs "tabs-vertical" should be selected, with only its panel visible

  Rule: Primera y última pestaña
    Con el foco en una pestaña, Inicio y Fin MUST llevar el foco y la selección a la primera y a la
    última pestaña no deshabilitada, en las dos orientaciones.

    @sanity @keyboard @a11y
    Scenario: End and Home select the last and the first tab
      Given I move the focus to the tab "Resumen" of the tabs "tabs-basic"
      When I press "End" on the tabs
      Then the tab "Reseñas" of the tabs "tabs-basic" should have the focus
      And only the tab "Reseñas" of the tabs "tabs-basic" should be selected, with only its panel visible
      When I press "Home" on the tabs
      Then the tab "Resumen" of the tabs "tabs-basic" should have the focus
      And only the tab "Resumen" of the tabs "tabs-basic" should be selected, with only its panel visible

    @regression @keyboard @a11y
    Scenario: End and Home skip the disabled tabs at the ends
      Then only the tabs "Resumen, Envíos" of the tabs "tabs-edges" should be exposed as disabled
      When I move the focus to the tab "Detalles" of the tabs "tabs-edges"
      And I press "End" on the tabs
      Then the tab "Reseñas" of the tabs "tabs-edges" should have the focus
      And only the tab "Reseñas" of the tabs "tabs-edges" should be selected, with only its panel visible
      When I press "Home" on the tabs
      Then the tab "Detalles" of the tabs "tabs-edges" should have the focus
      And only the tab "Detalles" of the tabs "tabs-edges" should be selected, with only its panel visible

  Rule: Una sola parada de tabulación
    La lista de pestañas MUST ser una sola parada en la navegación con Tab, situada en la pestaña
    seleccionada. Si esta está deshabilitada o no hay ninguna seleccionada, la parada MUST ser la
    primera pestaña no deshabilitada.

    @sanity @keyboard @a11y
    Scenario: The Tab key reaches only the selected tab
      Then only the tab "Detalles" of the tabs "tabs-default" should be selected, with only its panel visible
      When I press Tab from the button before the tabs "tabs-default" to the button after them
      Then only the tab "Detalles" of the tabs "tabs-default" should have received the focus on the way

    @regression @keyboard @a11y
    Scenario: The tab list is reachable when its selected tab is disabled
      Then only the tabs "Resumen" of the tabs "tabs-locked" should be exposed as disabled
      When I reach the tabs "tabs-locked" with the Tab key
      Then the tab "Detalles" of the tabs "tabs-locked" should have the focus
      And only the tab "Resumen" of the tabs "tabs-locked" should be selected, with only its panel visible

    @regression @keyboard @a11y
    Scenario: The tab list is reachable without a selected tab
      Then the tabs "tabs-unknown" should show the tabs "Resumen, Detalles, Reseñas"
      And no tab of the tabs "tabs-unknown" should be selected, and no panel visible
      When I reach the tabs "tabs-unknown" with the Tab key
      Then the tab "Resumen" of the tabs "tabs-unknown" should have the focus

  Rule: Paso de la lista al panel
    Con el foco en la pestaña seleccionada, Tab MUST llevarlo al primer elemento enfocable del panel
    visible. Si el panel no tiene ninguno, MUST llevarlo al propio panel.

    @sanity @keyboard @a11y
    Scenario: The Tab key goes from the tab to the first field of its panel
      Given I click the tab "Detalles" of the tabs "tabs-basic"
      Then the tab "Detalles" of the tabs "tabs-basic" should have the focus
      When I press the Tab key
      Then the text field of the tabs "tabs-basic" should have the focus

    @sanity @keyboard @a11y
    Scenario: The Tab key goes to a panel that has only text
      Given I reach the tabs "tabs-basic" with the Tab key
      Then the tab "Resumen" of the tabs "tabs-basic" should have the focus
      When I press the Tab key
      Then the panel "Resumen" of the tabs "tabs-basic" should have the focus

  Rule: Foco visible en pestañas y paneles
    La pestaña o el panel que recibe el foco con el teclado MUST mostrar un indicador de foco.

    @sanity @keyboard @a11y
    Scenario: The focused tab shows a focus indicator
      Given I reach the tabs "tabs-basic" with the Tab key
      Then only the tab "Resumen" of the tabs "tabs-basic" should show the focus indicator
      When I press "ArrowRight" on the tabs
      Then only the tab "Detalles" of the tabs "tabs-basic" should show the focus indicator

    @sanity @keyboard @a11y
    Scenario: A focused panel shows a focus indicator
      Given I reach the tabs "tabs-basic" with the Tab key
      Then the tab "Resumen" of the tabs "tabs-basic" should have the focus
      When I press the Tab key
      Then the panel "Resumen" of the tabs "tabs-basic" should show the focus indicator

  Rule: Semántica de pestañas
    La lista MUST exponer `role="tablist"` y su orientación; cada pestaña, `role="tab"` y un
    `aria-selected` que indique si está seleccionada; y cada panel, `role="tabpanel"`. Cada pestaña
    MUST referenciar su panel con `aria-controls`, y cada panel su pestaña con `aria-labelledby`. Los
    paneles ocultos MUST NOT estar expuestos a las tecnologías de asistencia.

    @sanity @a11y
    Scenario: The tabs are exposed as a tab list with its panel
      Then a screen reader should get one tab list with the tabs "Resumen, Detalles, Reseñas" from the tabs "tabs-basic", with only "Resumen" selected
      And a screen reader should get only the panel "Resumen" from the tabs "tabs-basic"

    @unit
    Scenario: Each tab is linked to its panel
      Given a group of three tabs with their three panels
      When it is shown
      Then the aria-controls of each tab points to its panel
      And the aria-labelledby of each panel points to its tab

    @regression @a11y
    Scenario: Two groups of tabs with the same keys do not mix
      Then only the tab "Resumen" of the tabs "tabs-disabled" should be selected, with only its panel visible
      When I click the tab "Detalles" of the tabs "tabs-disabled"
      Then only the tab "Detalles" of the tabs "tabs-disabled" should be selected, with only its panel visible
      And each tab of the tabs "tabs-disabled" should point to a panel of its own group
      And only the tab "Resumen" of the tabs "tabs-basic" should be selected, with only its panel visible

    @unit
    Scenario: The tab list exposes its orientation
      Given a group of tabs with orientation="vertical" and another one without orientation
      When they are shown
      Then the list of the first one is exposed as vertical
      And the list of the second one is exposed as horizontal

  Rule: Nombre de la lista de pestañas
    El consumidor MUST poder dar a la lista de pestañas un nombre accesible.

    @sanity @a11y
    Scenario: A screen reader gets the name of the tab list
      Then a screen reader should get the tab list "Información del producto" from the tabs "tabs-basic"

  Rule: Orientación
    El Tabs MUST aceptar `orientation` con los valores `horizontal`, con las pestañas en fila y el
    panel debajo, y `vertical`, con las pestañas en columna y el panel a su lado. El valor por
    defecto MUST ser `horizontal`.

    @sanity @variation
    Scenario: Vertical tabs are stacked next to their panel
      Then the tabs "tabs-vertical" should show the tabs "Resumen, Detalles, Reseñas"
      And each tab of the tabs "tabs-vertical" should be below the previous one
      And the panel of the tabs "tabs-vertical" should be beside the tab list

    @sanity @variation
    Scenario: Tabs without an orientation are shown in a row
      Then the tabs "tabs-basic" should show the tabs "Resumen, Detalles, Reseñas"
      And each tab of the tabs "tabs-basic" should be beside the previous one
      And the panel of the tabs "tabs-basic" should be below the tab list

  Rule: Variantes visuales
    El Tabs MUST aceptar `variant` con los valores `underlined`, `solid`, `bordered` y `light`, y
    MUST presentar cada una con una apariencia distinta. En todas, la pestaña seleccionada MUST
    distinguirse a simple vista de las demás. El valor por defecto MUST ser `underlined`.

    @sanity @variation
    Scenario: Each tabs variant has its own look
      Then all the tabs of the gallery should show the tabs "Resumen, Detalles, Reseñas"
      And every tabs variant should look different from the others of its color

    @sanity @variation
    Scenario: The selected tab stands out in every variant
      Then the tab "Resumen" should stand out from "Detalles" in every tabs variant
      When I select the tab "Detalles" in every tabs variant
      Then in every tabs variant the tab "Detalles" should have taken the look of selected from "Resumen"

    @unit
    Scenario: Tabs without a variant are shown as underlined
      Given a group of tabs without variant
      When it is shown
      Then it has the look of the underlined variant

  Rule: Tamaños
    El Tabs MUST aceptar `size` con los valores `sm`, `md` y `lg`, que MUST mostrar las pestañas de
    menor a mayor. El valor por defecto MUST ser `md`.

    @sanity @variation
    Scenario: The tabs grow with each size
      Then the tabs of "tabs-size-md" should be taller than the ones of "tabs-size-sm"
      And the tabs of "tabs-size-lg" should be taller than the ones of "tabs-size-md"

    @unit
    Scenario: Tabs without a size are shown as medium
      Given a group of tabs without size
      When it is shown
      Then its tabs have the medium size

  Rule: Colores semánticos
    El Tabs MUST aceptar `color` con los valores `default`, `primary`, `secondary`, `success`,
    `warning` y `danger`, y MUST presentar la pestaña seleccionada con un color distinto en cada uno.
    El valor por defecto MUST ser `primary`.

    @sanity @variation
    Scenario: Each tabs color is different from the others
      Then all the tabs of the gallery should show the tabs "Resumen, Detalles, Reseñas"
      And the selected tab of every tabs color should be different from the others of its variant

    @unit
    Scenario: Tabs without a color are shown as primary
      Given a group of tabs without color
      When it is shown
      Then its selected tab has the look of the primary color

  Rule: Pestañas con movimiento reducido
    Con la preferencia `prefers-reduced-motion: reduce`, el cambio de pestaña MUST mostrarse sin
    animaciones ni transiciones.

    @regression @a11y
    Scenario: The tabs change at once with reduced motion
      Given the user prefers reduced motion
      When I click the tab "Detalles" of the tabs "tabs-basic" watching its animations
      Then only the tab "Detalles" of the tabs "tabs-basic" should be selected, with only its panel visible
      And the tabs "tabs-basic" should have played no animation

  Rule: Estilo basado en tokens semánticos
    El Tabs MUST obtener sus colores, tamaños, espaciados, radios e indicadores de tokens semánticos
    `--ui-*`, sin valores visuales fijos, de modo que se adapte al tema claro y al oscuro.

    @regression @variation
    Scenario: The tabs take the colors of the dark theme when the theme changes
      Given I use the light theme
      Then all the tabs of the gallery should show the tabs "Resumen, Detalles, Reseñas"
      When I switch the tabs from the light theme to the dark theme
      Then all the tabs of the gallery should have taken the colors of the dark theme without reloading the page

  Rule: Auditoría de accesibilidad sin violaciones
    El Tabs MUST cumplir WCAG 2.1 AA y pasar una auditoría axe-core sin violaciones en todas las
    combinaciones de `color` y `variant`, en las dos orientaciones, en tema claro y en tema oscuro.

    @regression @a11y
    Scenario Outline: The tabs have no accessibility violations in either theme
      Given I use the <theme> theme
      Then all the tabs of the gallery should show the tabs "Resumen, Detalles, Reseñas"
      And the tabs of the gallery should have no accessibility violations, contrast included

      Examples:
        | theme |
        | light |
        | dark  |

  Rule: Identificadores de testing
    La raíz del Tabs MUST tener `data-testid="ui-tabs"` por defecto, o el valor de `testId` cuando se
    pasa. La lista MUST usar el identificador de la raíz con el sufijo `-list`. Cada pestaña y cada
    panel MUST usarlo con los sufijos `-tab` y `-panel`, salvo que tengan su propio `testId`.

    @unit
    Scenario: The tabs have default identifiers
      Given a group of tabs without testId, with one tab and its panel
      When it is shown
      Then its root has data-testid="ui-tabs"
      And its list has data-testid="ui-tabs-list"
      And its tab has data-testid="ui-tabs-tab"
      And its panel has data-testid="ui-tabs-panel"

    @unit
    Scenario: The tabs use the identifier given by their consumer
      Given a group of tabs with testId="product-info", with one tab and its panel
      When it is shown
      Then its root has data-testid="product-info"
      And its list has data-testid="product-info-list"
      And its tab has data-testid="product-info-tab"
      And its panel has data-testid="product-info-panel"

    @unit
    Scenario: A tab and its panel use their own identifiers
      Given a tab with testId="product-reviews-open" and its panel with testId="product-reviews-content"
      When they are shown
      Then the tab has data-testid="product-reviews-open"
      And the panel has data-testid="product-reviews-content"

  Rule: Valores restringidos por tipos
    Los tipos públicos del Tabs MUST rechazar en compilación, con TypeScript en modo strict,
    cualquier valor de `variant`, `size`, `color` u `orientation` distinto de los admitidos.

    @build
    Scenario: An invalid tabs option does not compile
      Given a project with TypeScript in strict mode that uses the tabs
      When it is compiled with a value that variant, size, color or orientation does not accept
      Then the compilation fails with a type error in that prop

  Rule: Compatibilidad de consumo
    El Tabs y sus tipos MUST exportarse desde el paquete público en formato ESM y CJS, y el
    componente MUST poder usarse como componente cliente en entornos con React Server Components
    (directiva `"use client"`).

    @build
    Scenario: The published package offers the tabs as a client component
      Given an application that depends on the published package
      When it gets Tabs with import or with require
      Then it receives the component, with its tabs and its panels, and can render it
      And the package declares itself as client code
