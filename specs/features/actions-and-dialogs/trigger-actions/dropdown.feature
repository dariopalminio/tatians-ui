# Single source of truth of the Dropdown: one Rule per requirement, with all its scenarios.
# Scenarios without a level tag run here. @unit and @build are verified by a test with the
# same name (docs/guides/guide-organize-living-spec.md).
#
# Shared step reuse, all of them backed by DemoPage:
# - "I use the <theme> theme" is owned by toast.steps.ts.
# - "the user prefers reduced motion" is owned by number-input.steps.ts.
# - "I press the Tab key" is owned by topbar-sticky-solid.steps.ts.
# - "I press the Escape key" and "I press the ArrowDown key" are owned by select.steps.ts.
# The dropdown steps live in dropdown.steps.ts, backed by DropdownPage.

@actions-and-dialogs @trigger-actions @dropdown
Feature: Dropdown Component
  As a user who works with navbars, tables and lists
  I want to open a menu with the actions that do not fit on the screen
  So that I can run any of them with the mouse or the keyboard, without a screen full of buttons

  Background:
    Given I navigate to the Dropdown demo page

  Rule: Apertura desde el trigger
    El menú MUST estar cerrado al inicio. El trigger MUST abrirlo con un clic, Enter o Espacio, y
    MUST cerrarlo con un clic cuando ya está abierto. Un trigger deshabilitado MUST NOT abrirlo.

    @smoke @happy
    Scenario: Clicking the trigger opens the menu
      Then the dropdown "dropdown-basic" should be closed
      When I click the trigger of the dropdown "dropdown-basic"
      Then the dropdown "dropdown-basic" should be open
      And the menu of the dropdown "dropdown-basic" should show the items "Editar, Duplicar, Eliminar"

    @sanity @keyboard @a11y
    Scenario Outline: Enter and Space open the menu from the trigger
      Then the dropdown "dropdown-basic" should be closed
      When I move the focus to the trigger of the dropdown "dropdown-basic"
      And I press "<key>" on the dropdown
      Then the dropdown "dropdown-basic" should be open

      Examples:
        | key   |
        | Enter |
        | Space |

    @sanity @state
    Scenario: Clicking the trigger of an open menu closes it
      Given I open the menu of the dropdown "dropdown-basic"
      When I click the trigger of the dropdown "dropdown-basic"
      Then the dropdown "dropdown-basic" should be closed
      And the trigger of the dropdown "dropdown-basic" should have the focus
      And the dropdown "dropdown-basic" should have run no action

    @regression @state
    Scenario: A disabled trigger does not open the menu
      When I click the disabled trigger of the dropdown "dropdown-disabled"
      Then the dropdown "dropdown-disabled" should be closed

  Rule: Foco al abrir
    Al abrirse el menú, el foco MUST pasar a su primer ítem accionable. Si no hay ninguno, MUST
    pasar al panel.

    @sanity @a11y
    Scenario: Opening the menu focuses its first item
      When I open the menu of the dropdown "dropdown-basic"
      Then the item "Editar" of the dropdown "dropdown-basic" should have the focus

    @regression @a11y
    Scenario: Opening the menu skips a disabled first item
      When I open the menu of the dropdown "dropdown-edges"
      Then the menu of the dropdown "dropdown-edges" should show the items "Editar, Duplicar, Mover, Eliminar"
      And only the items "Editar, Eliminar" of the dropdown "dropdown-edges" should be exposed as disabled
      And the item "Duplicar" of the dropdown "dropdown-edges" should have the focus

    @regression @a11y
    Scenario: A menu without available items takes the focus itself
      When I open the menu of the dropdown "dropdown-unavailable"
      Then only the items "Editar, Eliminar" of the dropdown "dropdown-unavailable" should be exposed as disabled
      And the panel of the dropdown "dropdown-unavailable" should have the focus
      When I press the Escape key
      Then the dropdown "dropdown-unavailable" should be closed

  Rule: Activación de un ítem
    Al activar un ítem con un clic, Enter o Espacio, el Dropdown MUST invocar su acción una sola
    vez y cerrar el menú. El foco MUST volver al trigger, salvo que la acción lo haya llevado a
    otro elemento.

    @smoke @happy
    Scenario: Clicking an item runs its action and closes the menu
      Given I open the menu of the dropdown "dropdown-basic"
      When I click the item "Editar" of the dropdown "dropdown-basic"
      Then the dropdown "dropdown-basic" should be closed
      And the trigger of the dropdown "dropdown-basic" should have the focus
      And the dropdown "dropdown-basic" should have run only the action "Editar", once

    @sanity @keyboard @a11y
    Scenario Outline: Enter and Space run the action of the focused item once
      Given I open the menu of the dropdown "dropdown-basic"
      Then the item "Editar" of the dropdown "dropdown-basic" should have the focus
      When I press "<key>" on the dropdown
      Then the dropdown "dropdown-basic" should be closed
      And the trigger of the dropdown "dropdown-basic" should have the focus
      And the dropdown "dropdown-basic" should have run only the action "Editar", once

      Examples:
        | key   |
        | Enter |
        | Space |

    @sanity @state @a11y
    Scenario: An action that opens a dialog leaves the focus in it
      Given I open the menu of the dropdown "dropdown-confirm"
      When I click the item "Eliminar" of the dropdown "dropdown-confirm"
      Then the dropdown "dropdown-confirm" should be closed
      And the dialog of the dropdown "dropdown-confirm" should be open
      And the focus should be inside the dialog of the dropdown "dropdown-confirm"

  Rule: Ítem deshabilitado
    Un ítem con `isDisabled` MUST mostrarse atenuado y exponer `aria-disabled="true"`. Al recibir
    un clic, Enter o Espacio, MUST NOT invocar su acción ni cerrar el menú.

    @sanity @variation @a11y
    Scenario: A disabled item looks dimmed and is exposed as disabled
      When I open the menu of the dropdown "dropdown-basic"
      Then the item "Duplicar" of the dropdown "dropdown-basic" should look dimmed next to "Editar"
      And only the items "Duplicar" of the dropdown "dropdown-basic" should be exposed as disabled

    @sanity @state
    Scenario: Clicking a disabled item does nothing
      Given I open the menu of the dropdown "dropdown-basic"
      When I click the disabled item "Duplicar" of the dropdown "dropdown-basic"
      Then the dropdown "dropdown-basic" should be open
      And the dropdown "dropdown-basic" should have run no action

    @unit
    Scenario: A disabled item ignores Enter and Space
      Given an open dropdown with the item "Duplicar" disabled
      When "Duplicar" receives Enter or Space
      Then no action runs and the menu is still open

    @sanity @keyboard @a11y
    Scenario: The keyboard still works after clicking a disabled item
      Given I open the menu of the dropdown "dropdown-basic"
      When I click the disabled item "Duplicar" of the dropdown "dropdown-basic"
      Then the dropdown "dropdown-basic" should be open
      When I press the Escape key
      Then the dropdown "dropdown-basic" should be closed
      And the trigger of the dropdown "dropdown-basic" should have the focus

  Rule: Cierre con Escape
    Con el menú abierto, Escape MUST cerrarlo sin invocar ninguna acción y MUST devolver el foco al
    trigger. Si el Dropdown está dentro de un diálogo, esa pulsación MUST NOT cerrar el diálogo.

    @sanity @keyboard @a11y
    Scenario: Escape closes the menu without running any action
      Given I open the menu of the dropdown "dropdown-basic"
      Then the item "Editar" of the dropdown "dropdown-basic" should have the focus
      When I press the Escape key
      Then the dropdown "dropdown-basic" should be closed
      And the trigger of the dropdown "dropdown-basic" should have the focus
      And the dropdown "dropdown-basic" should have run no action

    @sanity @keyboard @a11y
    Scenario: Escape closes the menu but not the dialog around it
      Given I open the dialog that contains the dropdown "dropdown-in-dialog"
      And I open the menu of the dropdown "dropdown-in-dialog"
      When I press the Escape key
      Then the dropdown "dropdown-in-dialog" should be closed
      And the dialog of the dropdown "dropdown-in-dialog" should be open

  Rule: Cierre con un clic fuera
    Un clic fuera del Dropdown MUST cerrar el menú sin invocar ninguna acción y MUST tener su
    efecto normal en el elemento pulsado. Si ese elemento recibe el foco, MUST conservarlo; si no,
    el foco MUST volver al trigger.

    @sanity @state
    Scenario: Clicking on an empty area closes the menu
      Given I open the menu of the dropdown "dropdown-basic"
      When I click on an empty area outside the dropdown
      Then the dropdown "dropdown-basic" should be closed
      And the trigger of the dropdown "dropdown-basic" should have the focus
      And the dropdown "dropdown-basic" should have run no action

    @sanity @state @a11y
    Scenario: Clicking on a text field closes the menu and keeps the focus in the field
      Given I open the menu of the dropdown "dropdown-basic"
      When I click on the text field next to the dropdown
      Then the dropdown "dropdown-basic" should be closed
      And the text field next to the dropdown should have the focus

    @sanity @state
    Scenario: Opening a second dropdown closes the first one
      Given I open the menu of the dropdown "dropdown-basic"
      When I click the trigger of the dropdown "dropdown-more"
      Then the dropdown "dropdown-basic" should be closed
      And the dropdown "dropdown-more" should be open
      And the item "Editar" of the dropdown "dropdown-more" should have the focus

  Rule: Cierre con Tab
    Con el menú abierto, Tab MUST cerrarlo sin invocar ninguna acción y MUST llevar el foco al
    siguiente elemento enfocable después del trigger. Mayús+Tab MUST cerrarlo y devolver el foco al
    trigger.

    @sanity @keyboard @a11y
    Scenario: Tab closes the menu and moves on to the next element
      Given I open the menu of the dropdown "dropdown-basic"
      When I press the Tab key
      Then the dropdown "dropdown-basic" should be closed
      And the text field next to the dropdown should have the focus
      And the dropdown "dropdown-basic" should have run no action

    @sanity @keyboard @a11y
    Scenario: Shift and Tab close the menu and go back to the trigger
      Given I open the menu of the dropdown "dropdown-basic"
      Then the item "Editar" of the dropdown "dropdown-basic" should have the focus
      When I press "Shift+Tab" on the dropdown
      Then the dropdown "dropdown-basic" should be closed
      And the trigger of the dropdown "dropdown-basic" should have the focus
      And the dropdown "dropdown-basic" should have run no action

  Rule: Navegación entre ítems
    Las flechas Abajo y Arriba MUST llevar el foco al ítem accionable siguiente y al anterior,
    omitiendo los deshabilitados y dando la vuelta en los extremos. Inicio y Fin MUST llevarlo al
    primer y al último ítem accionable.

    @smoke @keyboard @a11y
    Scenario: A destructive item after a disabled one is reached and run from the keyboard
      Given I open the menu of the dropdown "dropdown-basic"
      Then only the items "Duplicar" of the dropdown "dropdown-basic" should be exposed as disabled
      And the item "Editar" of the dropdown "dropdown-basic" should have the focus
      When I press the ArrowDown key
      And I press "Enter" on the dropdown
      Then the dropdown "dropdown-basic" should be closed
      And the dropdown "dropdown-basic" should have run only the action "Eliminar", once

    @regression @keyboard @a11y
    Scenario: The up arrow goes back over a disabled item
      Given I open the menu of the dropdown "dropdown-basic"
      And I move the focus to the item "Eliminar" of the dropdown "dropdown-basic"
      When I press "ArrowUp" on the dropdown
      Then the item "Editar" of the dropdown "dropdown-basic" should have the focus

    @regression @keyboard @a11y
    Scenario: The arrow keys wrap around at both ends of the menu
      Given I open the menu of the dropdown "dropdown-basic"
      And I move the focus to the item "Eliminar" of the dropdown "dropdown-basic"
      When I press the ArrowDown key
      Then the item "Editar" of the dropdown "dropdown-basic" should have the focus
      When I press "ArrowUp" on the dropdown
      Then the item "Eliminar" of the dropdown "dropdown-basic" should have the focus

    @regression @keyboard @a11y
    Scenario: Home and End reach the first and the last available item
      Given I open the menu of the dropdown "dropdown-edges"
      Then only the items "Editar, Eliminar" of the dropdown "dropdown-edges" should be exposed as disabled
      And the item "Duplicar" of the dropdown "dropdown-edges" should have the focus
      When I press "End" on the dropdown
      Then the item "Mover" of the dropdown "dropdown-edges" should have the focus
      When I press "Home" on the dropdown
      Then the item "Duplicar" of the dropdown "dropdown-edges" should have the focus

  Rule: Búsqueda por la primera letra
    Al teclear una letra con el menú abierto, el foco MUST pasar al siguiente ítem accionable cuya
    etiqueta empiece por ella, dando la vuelta al final y sin distinguir mayúsculas de minúsculas.
    Si ningún ítem coincide, el foco MUST NOT moverse.

    @sanity @keyboard @a11y
    Scenario: Repeating a letter goes through the items that start with it
      Given I open the menu of the dropdown "dropdown-typeahead"
      Then the menu of the dropdown "dropdown-typeahead" should show the items "Editar, Duplicar, Eliminar, Exportar"
      And the item "Editar" of the dropdown "dropdown-typeahead" should have the focus
      When I type "e" on the dropdown
      Then the item "Eliminar" of the dropdown "dropdown-typeahead" should have the focus
      When I type "e" on the dropdown
      Then the item "Exportar" of the dropdown "dropdown-typeahead" should have the focus
      When I type "e" on the dropdown
      Then the item "Editar" of the dropdown "dropdown-typeahead" should have the focus

    @regression @keyboard @a11y
    Scenario: Typing a letter skips the disabled items
      Given I open the menu of the dropdown "dropdown-more"
      Then the menu of the dropdown "dropdown-more" should show the items "Editar, Duplicar, Descargar"
      And only the items "Duplicar" of the dropdown "dropdown-more" should be exposed as disabled
      And the item "Editar" of the dropdown "dropdown-more" should have the focus
      When I type "d" on the dropdown
      Then the item "Descargar" of the dropdown "dropdown-more" should have the focus

    @regression @keyboard @a11y
    Scenario: Typing a letter without matches leaves the focus where it was
      Given I open the menu of the dropdown "dropdown-basic"
      Then the item "Editar" of the dropdown "dropdown-basic" should have the focus
      When I type "z" on the dropdown
      Then the item "Editar" of the dropdown "dropdown-basic" should have the focus

  Rule: Búsqueda por varias letras
    Las letras tecleadas con menos de un segundo entre una y otra MUST buscarse como un solo texto
    inicial, salvo que sean siempre la misma. Pasado ese tiempo, la siguiente letra MUST empezar
    una búsqueda nueva.

    @sanity @keyboard @a11y
    Scenario: Typing several letters finds the item that starts with them
      Given I open the menu of the dropdown "dropdown-typeahead"
      And I move the focus to the item "Duplicar" of the dropdown "dropdown-typeahead"
      When I type "ex" on the dropdown
      Then the item "Exportar" of the dropdown "dropdown-typeahead" should have the focus

    @unit
    Scenario: A pause while typing starts a new search
      Given an open dropdown with the items "Editar", "Duplicar" and "Eliminar" and the focus on "Editar"
      When the user types "e", waits for more than one second and types "d"
      Then "Duplicar" has the focus

  Rule: Contenido del ítem
    Cada ítem MUST mostrar su etiqueta y, cuando se proporciona, el ícono `startIcon` delante de
    ella. El nombre accesible del ítem MUST ser su etiqueta, sin el ícono.

    @sanity @variation
    Scenario: An item shows its icon before its label
      When I open the menu of the dropdown "dropdown-icons"
      Then the item "Editar" of the dropdown "dropdown-icons" should show its icon before its label
      And the item "Duplicar" of the dropdown "dropdown-icons" should show only its label

    @sanity @a11y
    Scenario: The icon of an item is not part of its name
      When I open the menu of the dropdown "dropdown-icons"
      Then the item "Editar" of the dropdown "dropdown-icons" should show its icon before its label
      And a screen reader should get the items "Editar, Duplicar, Archivar, Eliminar" from the dropdown "dropdown-icons"

  Rule: Ítem destructivo
    El ítem MUST aceptar `color` con los valores `default` y `danger`. Un ítem `danger` MUST
    distinguirse de los demás por el color de su etiqueta, también cuando tiene el foco. El valor
    por defecto MUST ser `default`.

    @sanity @variation
    Scenario: A destructive item has its own color
      When I open the menu of the dropdown "dropdown-basic"
      Then the item "Editar" of the dropdown "dropdown-basic" should have the focus
      And the labels "Editar" and "Eliminar" of the dropdown "dropdown-basic" should have different colors
      When I move the focus to the item "Eliminar" of the dropdown "dropdown-basic"
      Then the labels "Editar" and "Eliminar" of the dropdown "dropdown-basic" should have different colors

    @unit
    Scenario: An item without a color is shown as default
      Given an open dropdown with an item without color
      When it is shown
      Then the item has the look of the default color

  Rule: Foco visible
    El ítem que tiene el foco MUST distinguirse a simple vista de los demás.

    @sanity @keyboard @a11y
    Scenario: The focused item stands out from the rest
      Given I open the menu of the dropdown "dropdown-basic"
      Then only the item "Editar" of the dropdown "dropdown-basic" should show the focus indicator
      When I press the ArrowDown key
      Then only the item "Eliminar" of the dropdown "dropdown-basic" should show the focus indicator

  Rule: Posición del panel
    El panel MUST abrirse junto al trigger según `placement`: debajo con `bottom-start` y
    `bottom-end`, y encima con `top-start` y `top-end`. Las opciones `start` MUST alinear los bordes
    izquierdos del panel y del trigger, y las opciones `end`, los derechos. El valor por defecto
    MUST ser `bottom-start`.

    @sanity @variation
    Scenario Outline: The panel opens on the requested side of the trigger
      When I open the menu of the dropdown "dropdown-placement-<placement>"
      Then the panel of the dropdown "dropdown-placement-<placement>" should be <side> the trigger, aligned with its <edge> edge

      Examples:
        | placement    | side  | edge  |
        | bottom-start | below | left  |
        | bottom-end   | below | right |
        | top-start    | above | left  |
        | top-end      | above | right |

    @regression @variation
    Scenario: A dropdown without a placement opens below its trigger
      When I open the menu of the dropdown "dropdown-basic"
      Then the panel of the dropdown "dropdown-basic" should be below the trigger, aligned with its left edge

  Rule: Panel superpuesto
    El panel MUST mostrarse por encima del contenido de la página, sin desplazarlo.

    @sanity @state
    Scenario: Opening the menu does not move the content below it
      When I open the menu of the dropdown "dropdown-basic" over the text below it
      Then the panel of the dropdown "dropdown-basic" should cover the text below it
      And the text below the dropdown should be where it was before opening the menu

  Rule: Semántica de menú
    El trigger MUST exponer `aria-haspopup="menu"` y un `aria-expanded` que indique si el menú está
    abierto. El panel MUST exponer `role="menu"` con el nombre accesible del trigger, y cada ítem,
    `role="menuitem"`. Un menú cerrado MUST NOT estar expuesto a las tecnologías de asistencia.

    @sanity @a11y
    Scenario: An open dropdown is exposed as a menu
      When I open the menu of the dropdown "dropdown-basic"
      Then the trigger of the dropdown "dropdown-basic" should be exposed as an expanded menu button
      And a screen reader should get the menu "Acciones" from the dropdown "dropdown-basic"
      And a screen reader should get the items "Editar, Duplicar, Eliminar" from the dropdown "dropdown-basic"

    @sanity @a11y
    Scenario: A closed dropdown exposes only its trigger
      Then the trigger of the dropdown "dropdown-basic" should be exposed as a collapsed menu button
      And a screen reader should get only the button "Acciones" from the dropdown "dropdown-basic"

  Rule: Menú con movimiento reducido
    Con la preferencia `prefers-reduced-motion: reduce`, el panel MUST abrirse y cerrarse sin
    animación.

    @regression @a11y
    Scenario: The menu opens and closes at once with reduced motion
      Given the user prefers reduced motion
      When I open the menu of the dropdown "dropdown-basic" watching its animations
      And I press the Escape key
      Then the dropdown "dropdown-basic" should be closed
      And the panel of the dropdown "dropdown-basic" should have played no animation

  Rule: Estilo basado en tokens semánticos
    El Dropdown MUST obtener sus colores, espaciados, radios y sombras de tokens semánticos
    `--ui-*`, sin valores visuales fijos, de modo que se adapte al tema claro y al oscuro.

    @regression @variation
    Scenario: The menu takes the colors of the dark theme when the theme changes
      Given I open the menu of the dropdown "dropdown-icons"
      When the system changes from the light theme to the dark theme with the dropdown "dropdown-icons" open
      Then the dropdown "dropdown-icons" should be open
      And the dropdown "dropdown-icons" should have taken the colors of the dark theme

  Rule: Auditoría de accesibilidad sin violaciones
    El Dropdown MUST cumplir WCAG 2.1 AA y pasar una auditoría axe-core sin violaciones con el menú
    cerrado y con el menú abierto, en tema claro y en tema oscuro.

    @regression @a11y
    Scenario Outline: The dropdown has no accessibility violations in either theme
      Given I use the <theme> theme
      Then the closed dropdown "dropdown-icons" should have no accessibility violations
      When I open the menu of the dropdown "dropdown-icons" with the keyboard
      Then the open dropdown "dropdown-icons" should have no accessibility violations, contrast included
      When I move the focus to the item "Eliminar" of the dropdown "dropdown-icons"
      Then the open dropdown "dropdown-icons" should have no accessibility violations, contrast included

      Examples:
        | theme |
        | light |
        | dark  |

  Rule: Identificadores de testing
    La raíz del Dropdown MUST tener `data-testid="ui-dropdown"` por defecto, o el valor de `testId`
    cuando se pasa. El panel MUST usar el identificador de la raíz con el sufijo `-menu`, y cada
    ítem con el sufijo `-item`, salvo que el ítem tenga su propio `testId`.

    @unit
    Scenario: A dropdown has default identifiers
      Given a dropdown without testId, with one item
      When it is shown with the menu open
      Then its root has data-testid="ui-dropdown"
      And its panel has data-testid="ui-dropdown-menu"
      And its item has data-testid="ui-dropdown-item"

    @unit
    Scenario: A dropdown uses the identifier given by its consumer
      Given a dropdown with testId="users-row-actions", with one item
      When it is shown with the menu open
      Then its root has data-testid="users-row-actions"
      And its panel has data-testid="users-row-actions-menu"
      And its item has data-testid="users-row-actions-item"

    @unit
    Scenario: A dropdown item uses its own identifier
      Given a dropdown with an item with testId="users-row-delete"
      When it is shown with the menu open
      Then the item has data-testid="users-row-delete"

  Rule: Valores restringidos por tipos
    Los tipos públicos del Dropdown MUST rechazar en compilación, con TypeScript en modo strict,
    cualquier valor de `placement` o del `color` de un ítem distinto de los admitidos.

    @build
    Scenario: An invalid dropdown option does not compile
      Given a project with TypeScript in strict mode that uses the dropdown
      When it is compiled with a value that placement or the color of an item does not accept
      Then the compilation fails with a type error in that prop

  Rule: Compatibilidad de consumo
    El Dropdown y sus tipos MUST exportarse desde el paquete público en formato ESM y CJS, y el
    componente MUST poder usarse como componente cliente en entornos con React Server Components
    (directiva `"use client"`).

    @build
    Scenario: The published package offers the dropdown as a client component
      Given an application that depends on the published package
      When it gets Dropdown with import or with require
      Then it receives the component, with its trigger, its menu and its items, and can render it
      And the package declares itself as client code
