# Spec Delta

## Purpose

Ofrece las acciones de overflow de una navbar, una tabla o un listado en un menú contextual que un trigger abre y cierra. Cubre los ítems deshabilitados y destructivos, el manejo completo por teclado, la gestión del foco y la posición del panel; la selección persistente, las secciones y el posicionamiento con colisión quedan fuera.

## ADDED Requirements

### Requirement: Apertura desde el trigger
El menú MUST estar cerrado al inicio. El trigger MUST abrirlo con un clic, Enter o Espacio, y MUST cerrarlo con un clic cuando ya está abierto. Un trigger deshabilitado MUST NOT abrirlo.

#### Scenario: Clicking the trigger opens the menu
- **GIVEN** un Dropdown cerrado con el trigger "Acciones" y los ítems "Editar", "Duplicar" y "Eliminar"
- **WHEN** el usuario hace clic en el trigger
- **THEN** el menú se despliega con los tres ítems

#### Scenario: Enter and Space open the menu from the trigger
- **GIVEN** un Dropdown cerrado cuyo trigger tiene el foco
- **WHEN** el usuario pulsa Enter o Espacio
- **THEN** el menú se despliega

#### Scenario: Clicking the trigger of an open menu closes it
- **GIVEN** un Dropdown con el menú abierto
- **WHEN** el usuario hace clic en el trigger
- **THEN** el menú se cierra sin invocar ninguna acción
- **AND** el foco queda en el trigger

#### Scenario: A disabled trigger does not open the menu
- **GIVEN** un Dropdown cuyo trigger es un botón deshabilitado
- **WHEN** el usuario hace clic en el trigger
- **THEN** el menú sigue cerrado

### Requirement: Foco al abrir
Al abrirse el menú, el foco MUST pasar a su primer ítem accionable. Si no hay ninguno, MUST pasar al panel.

#### Scenario: Opening the menu focuses its first item
- **GIVEN** un Dropdown cerrado con los ítems accionables "Editar" y "Eliminar"
- **WHEN** el usuario abre el menú
- **THEN** el ítem "Editar" tiene el foco

#### Scenario: Opening the menu skips a disabled first item
- **GIVEN** un Dropdown cerrado cuyo primer ítem, "Editar", está deshabilitado y cuyo segundo ítem, "Duplicar", es accionable
- **WHEN** el usuario abre el menú
- **THEN** el ítem "Duplicar" tiene el foco

#### Scenario: A menu without available items takes the focus itself
- **GIVEN** un Dropdown cerrado con todos sus ítems deshabilitados
- **WHEN** el usuario abre el menú
- **THEN** el panel tiene el foco
- **AND** Escape lo cierra

### Requirement: Activación de un ítem
Al activar un ítem con un clic, Enter o Espacio, el Dropdown MUST invocar su acción una sola vez y cerrar el menú. El foco MUST volver al trigger, salvo que la acción lo haya llevado a otro elemento.

#### Scenario: Clicking an item runs its action and closes the menu
- **GIVEN** un Dropdown con el menú abierto y el ítem accionable "Editar"
- **WHEN** el usuario hace clic en "Editar"
- **THEN** se invoca una vez la acción de "Editar" y ninguna otra
- **AND** el menú se cierra y el foco vuelve al trigger

#### Scenario: Enter and Space run the action of the focused item once
- **GIVEN** un Dropdown con el menú abierto y el foco en el ítem "Editar"
- **WHEN** el usuario pulsa Enter o Espacio
- **THEN** se invoca una vez la acción de "Editar"
- **AND** el menú se cierra y el foco vuelve al trigger

#### Scenario: An action that opens a dialog leaves the focus in it
- **GIVEN** un Dropdown con el menú abierto y un ítem "Eliminar" cuya acción abre un diálogo de confirmación
- **WHEN** el usuario activa "Eliminar"
- **THEN** el menú se cierra y el diálogo se abre
- **AND** el foco queda dentro del diálogo

### Requirement: Ítem deshabilitado
Un ítem con `isDisabled` MUST mostrarse atenuado y exponer `aria-disabled="true"`. Al recibir un clic, Enter o Espacio, MUST NOT invocar su acción ni cerrar el menú.

#### Scenario: A disabled item looks dimmed and is exposed as disabled
- **GIVEN** un Dropdown con el menú abierto, el ítem accionable "Editar" y el ítem "Duplicar" con `isDisabled`
- **WHEN** se comparan los dos ítems
- **THEN** "Duplicar" se ve atenuado respecto a "Editar"
- **AND** solo "Duplicar" expone `aria-disabled="true"`

#### Scenario: Clicking a disabled item does nothing
- **GIVEN** un Dropdown con el menú abierto y el ítem "Duplicar" con `isDisabled`
- **WHEN** el usuario hace clic en "Duplicar"
- **THEN** no se invoca ninguna acción y el menú sigue abierto

#### Scenario: A disabled item ignores Enter and Space
- **GIVEN** un Dropdown con el menú abierto y el ítem "Duplicar" con `isDisabled`
- **WHEN** "Duplicar" recibe la pulsación de Enter o Espacio
- **THEN** no se invoca ninguna acción y el menú sigue abierto

#### Scenario: The keyboard still works after clicking a disabled item
- **GIVEN** un Dropdown con el menú abierto en el que el usuario acaba de hacer clic en un ítem deshabilitado
- **WHEN** el usuario pulsa Escape
- **THEN** el menú se cierra y el foco vuelve al trigger

### Requirement: Cierre con Escape
Con el menú abierto, Escape MUST cerrarlo sin invocar ninguna acción y MUST devolver el foco al trigger. Si el Dropdown está dentro de un diálogo, esa pulsación MUST NOT cerrar el diálogo.

#### Scenario: Escape closes the menu without running any action
- **GIVEN** un Dropdown con el menú abierto y el foco en un ítem
- **WHEN** el usuario pulsa Escape
- **THEN** el menú se cierra sin invocar ninguna acción
- **AND** el foco vuelve al trigger, que expone `aria-expanded="false"`

#### Scenario: Escape closes the menu but not the dialog around it
- **GIVEN** un diálogo abierto que contiene un Dropdown con el menú abierto
- **WHEN** el usuario pulsa Escape
- **THEN** el menú se cierra y el diálogo sigue abierto

### Requirement: Cierre con un clic fuera
Un clic fuera del Dropdown MUST cerrar el menú sin invocar ninguna acción y MUST tener su efecto normal en el elemento pulsado. Si ese elemento recibe el foco, MUST conservarlo; si no, el foco MUST volver al trigger.

#### Scenario: Clicking on an empty area closes the menu
- **GIVEN** un Dropdown con el menú abierto
- **WHEN** el usuario hace clic en una zona vacía de la página
- **THEN** el menú se cierra sin invocar ninguna acción
- **AND** el foco vuelve al trigger

#### Scenario: Clicking on a text field closes the menu and keeps the focus in the field
- **GIVEN** un Dropdown con el menú abierto y un campo de texto fuera de él
- **WHEN** el usuario hace clic en el campo de texto
- **THEN** el menú se cierra
- **AND** el foco queda en el campo de texto

#### Scenario: Opening a second dropdown closes the first one
- **GIVEN** dos Dropdowns en la misma página, el primero con el menú abierto
- **WHEN** el usuario hace clic en el trigger del segundo
- **THEN** el menú del primero se cierra y el del segundo se abre
- **AND** el foco queda en el primer ítem accionable del segundo

### Requirement: Cierre con Tab
Con el menú abierto, Tab MUST cerrarlo sin invocar ninguna acción y MUST llevar el foco al siguiente elemento enfocable después del trigger. Mayús+Tab MUST cerrarlo y devolver el foco al trigger.

#### Scenario: Tab closes the menu and moves on to the next element
- **GIVEN** un Dropdown con el menú abierto, seguido de un campo de texto
- **WHEN** el usuario pulsa Tab
- **THEN** el menú se cierra sin invocar ninguna acción
- **AND** el foco pasa al campo de texto

#### Scenario: Shift and Tab close the menu and go back to the trigger
- **GIVEN** un Dropdown con el menú abierto y el foco en un ítem
- **WHEN** el usuario pulsa Mayús+Tab
- **THEN** el menú se cierra sin invocar ninguna acción
- **AND** el foco vuelve al trigger

### Requirement: Navegación entre ítems
Las flechas Abajo y Arriba MUST llevar el foco al ítem accionable siguiente y al anterior, omitiendo los deshabilitados y dando la vuelta en los extremos. Inicio y Fin MUST llevarlo al primer y al último ítem accionable.

#### Scenario: A destructive item after a disabled one is reached and run from the keyboard
- **GIVEN** un Dropdown con el menú abierto, el foco en "Editar", el ítem "Duplicar" deshabilitado y a continuación el ítem "Eliminar" con color="danger"
- **WHEN** el usuario pulsa la flecha Abajo y después Enter
- **THEN** se invoca la acción de "Eliminar" y ninguna otra
- **AND** el menú se cierra

#### Scenario: The up arrow goes back over a disabled item
- **GIVEN** un Dropdown con el menú abierto, los ítems "Editar", "Duplicar" deshabilitado y "Eliminar", y el foco en "Eliminar"
- **WHEN** el usuario pulsa la flecha Arriba
- **THEN** el foco pasa a "Editar"

#### Scenario: The arrow keys wrap around at both ends of the menu
- **GIVEN** un Dropdown con el menú abierto y el foco en el último ítem accionable
- **WHEN** el usuario pulsa la flecha Abajo y después la flecha Arriba
- **THEN** el foco pasa al primer ítem accionable y después vuelve al último

#### Scenario: Home and End reach the first and the last available item
- **GIVEN** un Dropdown con el menú abierto, cuatro ítems de los que el primero y el último están deshabilitados, y el foco en el segundo
- **WHEN** el usuario pulsa Fin y después Inicio
- **THEN** el foco pasa al tercer ítem y después vuelve al segundo

### Requirement: Búsqueda por la primera letra
Al teclear una letra con el menú abierto, el foco MUST pasar al siguiente ítem accionable cuya etiqueta empiece por ella, dando la vuelta al final y sin distinguir mayúsculas de minúsculas. Si ningún ítem coincide, el foco MUST NOT moverse.

#### Scenario: Repeating a letter goes through the items that start with it
- **GIVEN** un Dropdown con el menú abierto, los ítems "Editar", "Duplicar", "Eliminar" y "Exportar", y el foco en "Editar"
- **WHEN** el usuario teclea "e" tres veces seguidas
- **THEN** el foco pasa a "Eliminar", después a "Exportar" y después vuelve a "Editar"

#### Scenario: Typing a letter skips the disabled items
- **GIVEN** un Dropdown con el menú abierto, los ítems "Editar", "Duplicar" deshabilitado y "Descargar", y el foco en "Editar"
- **WHEN** el usuario teclea "d"
- **THEN** el foco pasa a "Descargar"

#### Scenario: Typing a letter without matches leaves the focus where it was
- **GIVEN** un Dropdown con el menú abierto, los ítems "Editar" y "Eliminar", y el foco en "Editar"
- **WHEN** el usuario teclea "z"
- **THEN** el foco sigue en "Editar"

### Requirement: Búsqueda por varias letras
Las letras tecleadas con menos de un segundo entre una y otra MUST buscarse como un solo texto inicial, salvo que sean siempre la misma. Pasado ese tiempo, la siguiente letra MUST empezar una búsqueda nueva.

#### Scenario: Typing several letters finds the item that starts with them
- **GIVEN** un Dropdown con el menú abierto, los ítems "Duplicar", "Editar", "Eliminar" y "Exportar", y el foco en "Duplicar"
- **WHEN** el usuario teclea "ex" sin pausa
- **THEN** el foco queda en "Exportar"

#### Scenario: A pause while typing starts a new search
- **GIVEN** un Dropdown con el menú abierto, los ítems "Editar", "Duplicar" y "Eliminar", y el foco en "Editar"
- **WHEN** el usuario teclea "e", espera más de un segundo y teclea "d"
- **THEN** el foco queda en "Duplicar"

### Requirement: Contenido del ítem
Cada ítem MUST mostrar su etiqueta y, cuando se proporciona, el ícono `startIcon` delante de ella. El nombre accesible del ítem MUST ser su etiqueta, sin el ícono.

#### Scenario: An item shows its icon before its label
- **GIVEN** un Dropdown con el ítem "Editar" con `startIcon` y el ítem "Duplicar" sin él
- **WHEN** el usuario abre el menú
- **THEN** "Editar" muestra su ícono delante de la etiqueta
- **AND** "Duplicar" muestra solo su etiqueta

#### Scenario: The icon of an item is not part of its name
- **GIVEN** un Dropdown con el menú abierto y el ítem "Editar" con `startIcon`
- **WHEN** se consulta lo que recibe un lector de pantalla
- **THEN** el nombre del ítem es "Editar"

### Requirement: Ítem destructivo
El ítem MUST aceptar `color` con los valores `default` y `danger`. Un ítem `danger` MUST distinguirse de los demás por el color de su etiqueta, también cuando tiene el foco. El valor por defecto MUST ser `default`.

#### Scenario: A destructive item has its own color
- **GIVEN** un Dropdown con el menú abierto, el ítem "Editar" con color="default" y el ítem "Eliminar" con color="danger"
- **WHEN** se comparan los dos ítems, primero sin el foco y después con él
- **THEN** la etiqueta de "Eliminar" tiene en ambos casos un color distinto de la de "Editar"

#### Scenario: An item without a color is shown as default
- **GIVEN** un Dropdown con el menú abierto y un ítem sin `color`
- **WHEN** se muestra
- **THEN** el ítem tiene la apariencia del color `default`

### Requirement: Foco visible
El ítem que tiene el foco MUST distinguirse a simple vista de los demás.

#### Scenario: The focused item stands out from the rest
- **GIVEN** un Dropdown con el menú abierto y el foco en el primero de dos ítems accionables
- **WHEN** el usuario pulsa la flecha Abajo
- **THEN** el segundo ítem muestra el indicador de foco
- **AND** el primero deja de mostrarlo

### Requirement: Posición del panel
El panel MUST abrirse junto al trigger según `placement`: debajo con `bottom-start` y `bottom-end`, y encima con `top-start` y `top-end`. Las opciones `start` MUST alinear los bordes izquierdos del panel y del trigger, y las opciones `end`, los derechos. El valor por defecto MUST ser `bottom-start`.

#### Scenario: The panel opens on the requested side of the trigger
- **GIVEN** cuatro Dropdowns con espacio libre alrededor, uno por cada valor de `placement`
- **WHEN** el usuario abre el menú de cada uno
- **THEN** cada panel aparece en el lado del trigger y con la alineación que indica su `placement`

#### Scenario: A dropdown without a placement opens below its trigger
- **GIVEN** un Dropdown sin `placement`
- **WHEN** el usuario abre el menú
- **THEN** el panel aparece debajo del trigger, con los bordes izquierdos alineados

### Requirement: Panel superpuesto
El panel MUST mostrarse por encima del contenido de la página, sin desplazarlo.

#### Scenario: Opening the menu does not move the content below it
- **GIVEN** un Dropdown cerrado con un texto justo debajo
- **WHEN** el usuario abre el menú
- **THEN** el panel tapa el texto y el texto sigue en la misma posición

### Requirement: Semántica de menú
El trigger MUST exponer `aria-haspopup="menu"` y un `aria-expanded` que indique si el menú está abierto. El panel MUST exponer `role="menu"` con el nombre accesible del trigger, y cada ítem, `role="menuitem"`. Un menú cerrado MUST NOT estar expuesto a las tecnologías de asistencia.

#### Scenario: An open dropdown is exposed as a menu
- **GIVEN** un Dropdown con el trigger "Acciones" y tres ítems
- **WHEN** el usuario abre el menú
- **THEN** el trigger expone `aria-haspopup="menu"` y `aria-expanded="true"`
- **AND** el panel expone `role="menu"` con el nombre "Acciones" y tres elementos con `role="menuitem"`

#### Scenario: A closed dropdown exposes only its trigger
- **GIVEN** un Dropdown con el trigger "Acciones" y tres ítems
- **WHEN** se muestra con el menú cerrado
- **THEN** el trigger expone `aria-haspopup="menu"` y `aria-expanded="false"`
- **AND** un lector de pantalla no encuentra el menú ni sus ítems

### Requirement: Menú con movimiento reducido
Con la preferencia `prefers-reduced-motion: reduce`, el panel MUST abrirse y cerrarse sin animación.

#### Scenario: The menu opens and closes at once with reduced motion
- **GIVEN** un usuario con la preferencia de movimiento reducido activada
- **WHEN** abre el menú de un Dropdown y después lo cierra
- **THEN** el panel aparece y desaparece de inmediato, sin animación

### Requirement: Estilo basado en tokens semánticos
El Dropdown MUST obtener sus colores, espaciados, radios y sombras de tokens semánticos `--ui-*`, sin valores visuales fijos, de modo que se adapte al tema claro y al oscuro.

#### Scenario: The menu takes the colors of the dark theme when the theme changes
- **GIVEN** un Dropdown dentro de `ThemeProvider` con tema claro y el menú abierto con un ítem normal, uno destructivo y uno deshabilitado
- **WHEN** el tema cambia a oscuro
- **THEN** el panel y sus ítems presentan los colores definidos para el tema oscuro sin recargar la página

### Requirement: Auditoría de accesibilidad sin violaciones
El Dropdown MUST cumplir WCAG 2.1 AA y pasar una auditoría axe-core sin violaciones con el menú cerrado y con el menú abierto, en tema claro y en tema oscuro.

#### Scenario: The dropdown has no accessibility violations in either theme
- **GIVEN** un Dropdown con un ítem normal, uno con ícono, uno deshabilitado y uno destructivo
- **WHEN** se ejecuta la auditoría axe-core en tema claro y en tema oscuro, con el menú cerrado, con el menú abierto y con el foco en el ítem destructivo
- **THEN** no se reportan violaciones, incluidas las de contraste

### Requirement: Identificadores de testing
La raíz del Dropdown MUST tener `data-testid="ui-dropdown"` por defecto, o el valor de `testId` cuando se pasa. El panel MUST usar el identificador de la raíz con el sufijo `-menu`, y cada ítem con el sufijo `-item`, salvo que el ítem tenga su propio `testId`.

#### Scenario: A dropdown has default identifiers
- **GIVEN** un Dropdown sin `testId`, con un ítem
- **WHEN** se muestra con el menú abierto
- **THEN** la raíz tiene `data-testid="ui-dropdown"`, el panel `ui-dropdown-menu` y el ítem `ui-dropdown-item`

#### Scenario: A dropdown uses the identifier given by its consumer
- **GIVEN** un Dropdown con testId="users-row-actions", con un ítem
- **WHEN** se muestra con el menú abierto
- **THEN** la raíz tiene `data-testid="users-row-actions"`, el panel `users-row-actions-menu` y el ítem `users-row-actions-item`

#### Scenario: A dropdown item uses its own identifier
- **GIVEN** un Dropdown con un ítem con testId="users-row-delete"
- **WHEN** se muestra con el menú abierto
- **THEN** el ítem tiene `data-testid="users-row-delete"`

### Requirement: Valores restringidos por tipos
Los tipos públicos del Dropdown MUST rechazar en compilación, con TypeScript en modo strict, cualquier valor de `placement` o del `color` de un ítem distinto de los admitidos.

#### Scenario: An invalid dropdown option does not compile
- **GIVEN** un proyecto con TypeScript en modo strict que usa el Dropdown
- **WHEN** se compila con un valor no admitido en `placement` o en el `color` de un ítem
- **THEN** la compilación falla con un error de tipos en esa prop

### Requirement: Compatibilidad de consumo
El Dropdown y sus tipos MUST exportarse desde el paquete público en formato ESM y CJS, y el componente MUST poder usarse como componente cliente en entornos con React Server Components (directiva `"use client"`).

#### Scenario: The published package offers the dropdown as a client component
- **GIVEN** una aplicación que depende de `@tatians-react-ui-lib/ui`
- **WHEN** obtiene `Dropdown` mediante `import` (ESM) o `require` (CJS)
- **THEN** recibe el componente, con su trigger, su menú y sus ítems, y lo puede renderizar
- **AND** el paquete se declara como código cliente
