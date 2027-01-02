# Spec Delta

## Purpose

Permite alternar entre secciones relacionadas de una misma página mediante una lista de pestañas, cada una con su panel, sin recargar ni perder el contenido. Cubre la selección controlada y no controlada, las pestañas deshabilitadas, el manejo por teclado, la orientación y la apariencia; las colecciones dinámicas, el scroll de la lista y las pestañas cerrables quedan fuera.

## ADDED Requirements

### Requirement: Cambio de pestaña
Al hacer clic en una pestaña, el componente Tabs MUST seleccionarla, mostrar su panel y ocultar los demás. MUST NOT haber más de una pestaña seleccionada a la vez. Un clic en la pestaña ya seleccionada MUST NOT cambiar nada.

#### Scenario: Clicking a tab shows its panel and hides the others
- **GIVEN** un Tabs con las pestañas "Resumen", "Detalles" y "Reseñas", con "Resumen" seleccionada
- **WHEN** el usuario hace clic en "Detalles"
- **THEN** "Detalles" es la única pestaña con `aria-selected="true"`
- **AND** su panel es visible y los otros dos están ocultos

#### Scenario: Clicking the selected tab keeps it selected
- **GIVEN** un Tabs con "Resumen" seleccionada
- **WHEN** el usuario hace clic en "Resumen"
- **THEN** "Resumen" sigue seleccionada y su panel sigue visible
- **AND** no se notifica ningún cambio de selección

### Requirement: Selección inicial
Sin `selectedKey`, el Tabs MUST empezar con la pestaña que indica `defaultSelectedKey`. Si tampoco se proporciona, MUST empezar con la primera pestaña no deshabilitada.

#### Scenario: The tabs start on the tab chosen by the developer
- **GIVEN** un Tabs con las pestañas "Resumen", "Detalles" y "Reseñas", y `defaultSelectedKey` con la clave de "Detalles"
- **WHEN** se muestra
- **THEN** "Detalles" está seleccionada y solo su panel es visible

#### Scenario: The tabs start on the first available tab
- **GIVEN** un Tabs sin `defaultSelectedKey` ni `selectedKey`, cuya primera pestaña, "Resumen", está deshabilitada y cuya segunda pestaña es "Detalles"
- **WHEN** se muestra
- **THEN** "Detalles" está seleccionada y solo su panel es visible

### Requirement: Aviso de cambio de selección
Cada vez que el usuario elige una pestaña distinta de la seleccionada, con el ratón o con el teclado, el Tabs MUST invocar `onSelectionChange` una sola vez con la clave de esa pestaña.

#### Scenario: Choosing another tab notifies its key once
- **GIVEN** un Tabs con `onSelectionChange` y "Resumen" seleccionada
- **WHEN** el usuario hace clic en "Detalles" y después pulsa la flecha que lleva a "Reseñas"
- **THEN** `onSelectionChange` se invoca dos veces: con la clave de "Detalles" y con la de "Reseñas"

### Requirement: Selección controlada
Con `selectedKey`, la pestaña seleccionada y el panel visible MUST ser siempre los de esa clave. La elección del usuario MUST notificarse, pero MUST NOT cambiar la selección hasta que cambie `selectedKey`. Si la clave no corresponde a ninguna pestaña, MUST NOT haber pestaña seleccionada ni panel visible.

#### Scenario: Controlled tabs follow the key of the consumer
- **GIVEN** un Tabs con `selectedKey` en la clave de "Resumen" y un botón ajeno al componente que la cambia por la de "Reseñas"
- **WHEN** el usuario pulsa ese botón
- **THEN** "Reseñas" queda seleccionada y solo su panel es visible

#### Scenario: Controlled tabs do not change by themselves
- **GIVEN** un Tabs con `selectedKey` fija en la clave de "Resumen"
- **WHEN** el usuario hace clic en "Detalles"
- **THEN** se notifica la clave de "Detalles"
- **AND** "Resumen" sigue seleccionada y su panel sigue visible

#### Scenario: An unknown key leaves the tabs without a selection
- **GIVEN** un Tabs con una `selectedKey` que no corresponde a ninguna de sus pestañas
- **WHEN** se muestra
- **THEN** ninguna pestaña está seleccionada y ningún panel es visible

### Requirement: Conservación del contenido de los paneles
Al cambiar de pestaña, el contenido de los paneles ocultos MUST conservar su estado.

#### Scenario: A text typed in a panel is still there after coming back
- **GIVEN** un Tabs con "Detalles" seleccionada, cuyo panel tiene un campo en el que el usuario ha escrito "Hola"
- **WHEN** el usuario pasa a "Resumen" y vuelve a "Detalles"
- **THEN** el campo sigue mostrando "Hola"

### Requirement: Pestaña deshabilitada
Una pestaña con `isDisabled` MUST mostrarse atenuada y exponer `aria-disabled="true"`. Al recibir un clic, Enter o Espacio, MUST NOT cambiar la selección ni el panel visible, y MUST NOT notificarse ningún cambio.

#### Scenario: A disabled tab looks dimmed and is exposed as disabled
- **GIVEN** un Tabs con "Resumen" seleccionada, "Detalles" disponible y "Reseñas" con `isDisabled`
- **WHEN** se comparan "Detalles" y "Reseñas"
- **THEN** "Reseñas" se ve atenuada respecto a "Detalles"
- **AND** solo "Reseñas" expone `aria-disabled="true"`

#### Scenario: Clicking a disabled tab changes nothing
- **GIVEN** un Tabs con "Resumen" seleccionada y "Reseñas" con `isDisabled`
- **WHEN** el usuario hace clic en "Reseñas"
- **THEN** "Resumen" sigue seleccionada y su panel sigue visible
- **AND** no se notifica ningún cambio de selección

#### Scenario: A disabled tab ignores Enter and Space
- **GIVEN** un Tabs con "Resumen" seleccionada y "Reseñas" con `isDisabled`
- **WHEN** "Reseñas" recibe la pulsación de Enter o Espacio
- **THEN** "Resumen" sigue seleccionada y su panel sigue visible
- **AND** no se notifica ningún cambio de selección

### Requirement: Navegación con las flechas
Con el foco en una pestaña, las flechas Derecha e Izquierda en horizontal, y Abajo y Arriba en vertical, MUST llevar el foco y la selección a la pestaña siguiente y a la anterior. MUST omitir las deshabilitadas y dar la vuelta en los extremos. Las flechas de la otra orientación MUST NOT mover el foco ni la selección.

#### Scenario: The right arrow selects the next tab
- **GIVEN** un Tabs horizontal con las pestañas "Resumen", "Detalles" y "Reseñas", y el foco en "Resumen", que está seleccionada
- **WHEN** el usuario pulsa la flecha Derecha
- **THEN** "Detalles" tiene el foco y está seleccionada
- **AND** su panel es visible

#### Scenario: The arrow keys skip a disabled tab
- **GIVEN** un Tabs horizontal con las pestañas "Resumen", "Detalles" deshabilitada y "Reseñas", y el foco en "Resumen"
- **WHEN** el usuario pulsa la flecha Derecha y después la flecha Izquierda
- **THEN** el foco y la selección pasan a "Reseñas" y después vuelven a "Resumen"

#### Scenario: The arrow keys wrap around at both ends of the tab list
- **GIVEN** un Tabs horizontal con tres pestañas disponibles y el foco en la última
- **WHEN** el usuario pulsa la flecha Derecha y después la flecha Izquierda
- **THEN** el foco y la selección pasan a la primera pestaña y después vuelven a la última

#### Scenario: The up and down arrows move along vertical tabs
- **GIVEN** un Tabs vertical con las pestañas "Resumen", "Detalles" y "Reseñas", y el foco en "Resumen"
- **WHEN** el usuario pulsa la flecha Abajo dos veces y después la flecha Arriba
- **THEN** el foco y la selección pasan a "Detalles", después a "Reseñas" y después vuelven a "Detalles"

#### Scenario: The arrow keys of the other orientation do nothing
- **GIVEN** un Tabs horizontal y otro vertical, cada uno con el foco en su primera pestaña
- **WHEN** el usuario pulsa Abajo y Arriba en el horizontal, y Derecha e Izquierda en el vertical
- **THEN** en los dos casos la primera pestaña conserva el foco y la selección

### Requirement: Primera y última pestaña
Con el foco en una pestaña, Inicio y Fin MUST llevar el foco y la selección a la primera y a la última pestaña no deshabilitada, en las dos orientaciones.

#### Scenario: End and Home select the last and the first tab
- **GIVEN** un Tabs con las pestañas "Resumen", "Detalles" y "Reseñas", y el foco en "Resumen", que está seleccionada
- **WHEN** el usuario pulsa Fin y después Inicio
- **THEN** el foco y la selección pasan a "Reseñas" y después vuelven a "Resumen"

#### Scenario: End and Home skip the disabled tabs at the ends
- **GIVEN** un Tabs con cuatro pestañas de las que la primera y la última están deshabilitadas, y el foco en la segunda
- **WHEN** el usuario pulsa Fin y después Inicio
- **THEN** el foco y la selección pasan a la tercera pestaña y después vuelven a la segunda

### Requirement: Una sola parada de tabulación
La lista de pestañas MUST ser una sola parada en la navegación con Tab, situada en la pestaña seleccionada. Si esta está deshabilitada o no hay ninguna seleccionada, la parada MUST ser la primera pestaña no deshabilitada.

#### Scenario: The Tab key reaches only the selected tab
- **GIVEN** un Tabs con tres pestañas y la segunda seleccionada, situado entre dos botones, y el foco en el botón anterior
- **WHEN** el usuario pulsa Tab hasta llegar al botón posterior
- **THEN** la segunda pestaña recibe el foco y las otras dos no lo reciben en ningún momento

#### Scenario: The tab list is reachable when its selected tab is disabled
- **GIVEN** un Tabs cuya pestaña seleccionada por código, "Resumen", está deshabilitada y cuya pestaña "Detalles" está disponible
- **WHEN** el usuario llega a la lista con Tab
- **THEN** "Detalles" recibe el foco
- **AND** "Resumen" sigue seleccionada

#### Scenario: The tab list is reachable without a selected tab
- **GIVEN** un Tabs sin ninguna pestaña seleccionada porque su `selectedKey` no corresponde a ninguna
- **WHEN** el usuario llega a la lista con Tab
- **THEN** la primera pestaña no deshabilitada recibe el foco

### Requirement: Paso de la lista al panel
Con el foco en la pestaña seleccionada, Tab MUST llevarlo al primer elemento enfocable del panel visible. Si el panel no tiene ninguno, MUST llevarlo al propio panel.

#### Scenario: The Tab key goes from the tab to the first field of its panel
- **GIVEN** un Tabs con el foco en la pestaña seleccionada, cuyo panel contiene un campo de texto
- **WHEN** el usuario pulsa Tab
- **THEN** el campo de texto recibe el foco

#### Scenario: The Tab key goes to a panel that has only text
- **GIVEN** un Tabs con el foco en la pestaña seleccionada, cuyo panel contiene solo texto
- **WHEN** el usuario pulsa Tab
- **THEN** el panel recibe el foco

### Requirement: Foco visible en pestañas y paneles
La pestaña o el panel que recibe el foco con el teclado MUST mostrar un indicador de foco.

#### Scenario: The focused tab shows a focus indicator
- **GIVEN** un Tabs al que el usuario ha llegado con el teclado, con el foco en la primera pestaña
- **WHEN** el usuario pulsa la flecha Derecha
- **THEN** la segunda pestaña muestra el indicador de foco
- **AND** la primera deja de mostrarlo

#### Scenario: A focused panel shows a focus indicator
- **GIVEN** un Tabs con el foco en la pestaña seleccionada, cuyo panel contiene solo texto
- **WHEN** el usuario pulsa Tab
- **THEN** el panel muestra el indicador de foco

### Requirement: Semántica de pestañas
La lista MUST exponer `role="tablist"` y su orientación; cada pestaña, `role="tab"` y un `aria-selected` que indique si está seleccionada; y cada panel, `role="tabpanel"`. Cada pestaña MUST referenciar su panel con `aria-controls`, y cada panel su pestaña con `aria-labelledby`. Los paneles ocultos MUST NOT estar expuestos a las tecnologías de asistencia.

#### Scenario: The tabs are exposed as a tab list with its panel
- **GIVEN** un Tabs con las pestañas "Resumen", "Detalles" y "Reseñas", con "Resumen" seleccionada
- **WHEN** se consulta lo que recibe un lector de pantalla
- **THEN** encuentra una lista con `role="tablist"` y tres elementos con `role="tab"`, de los que solo "Resumen" está seleccionado
- **AND** encuentra un único `role="tabpanel"`, con el nombre "Resumen"

#### Scenario: Each tab is linked to its panel
- **GIVEN** un Tabs con tres pestañas y sus tres paneles
- **WHEN** se muestra
- **THEN** el `aria-controls` de cada pestaña apunta a su panel
- **AND** el `aria-labelledby` de cada panel apunta a su pestaña

#### Scenario: Two groups of tabs with the same keys do not mix
- **GIVEN** dos Tabs en la misma página con las mismas claves, los dos con "Resumen" seleccionada
- **WHEN** el usuario hace clic en "Detalles" en el segundo
- **THEN** el segundo muestra su propio panel de "Detalles" y cada una de sus pestañas apunta a un panel suyo
- **AND** el primero sigue con "Resumen" seleccionada

#### Scenario: The tab list exposes its orientation
- **GIVEN** un Tabs con `orientation="vertical"` y otro sin `orientation`
- **WHEN** se consulta lo que recibe un lector de pantalla
- **THEN** la lista del primero se expone como vertical y la del segundo como horizontal

### Requirement: Nombre de la lista de pestañas
El consumidor MUST poder dar a la lista de pestañas un nombre accesible.

#### Scenario: A screen reader gets the name of the tab list
- **GIVEN** un Tabs al que el consumidor da el nombre "Información del producto"
- **WHEN** se consulta lo que recibe un lector de pantalla
- **THEN** la lista de pestañas tiene el nombre "Información del producto"

### Requirement: Orientación
El Tabs MUST aceptar `orientation` con los valores `horizontal`, con las pestañas en fila y el panel debajo, y `vertical`, con las pestañas en columna y el panel a su lado. El valor por defecto MUST ser `horizontal`.

#### Scenario: Vertical tabs are stacked next to their panel
- **GIVEN** un Tabs con `orientation="vertical"` y tres pestañas
- **WHEN** se muestra
- **THEN** cada pestaña aparece debajo de la anterior
- **AND** el panel aparece al lado de la lista

#### Scenario: Tabs without an orientation are shown in a row
- **GIVEN** un Tabs con tres pestañas y sin `orientation`
- **WHEN** se muestra
- **THEN** las pestañas aparecen una al lado de otra
- **AND** el panel aparece debajo de la lista

### Requirement: Variantes visuales
El Tabs MUST aceptar `variant` con los valores `underlined`, `solid`, `bordered` y `light`, y MUST presentar cada una con una apariencia distinta. En todas, la pestaña seleccionada MUST distinguirse a simple vista de las demás. El valor por defecto MUST ser `underlined`.

#### Scenario: Each tabs variant has its own look
- **GIVEN** cuatro Tabs con las mismas pestañas y el mismo `color`, uno por cada valor de `variant`
- **WHEN** se muestran
- **THEN** cada uno tiene una apariencia distinta de la de los otros tres

#### Scenario: The selected tab stands out in every variant
- **GIVEN** un Tabs por cada valor de `variant`, con la primera pestaña seleccionada
- **WHEN** el usuario selecciona la segunda pestaña de cada uno
- **THEN** la segunda pestaña pasa a tener la apariencia de seleccionada y la primera deja de tenerla

#### Scenario: Tabs without a variant are shown as underlined
- **GIVEN** un Tabs sin `variant`
- **WHEN** se muestra
- **THEN** tiene la apariencia de la variante `underlined`

### Requirement: Tamaños
El Tabs MUST aceptar `size` con los valores `sm`, `md` y `lg`, que MUST mostrar las pestañas de menor a mayor. El valor por defecto MUST ser `md`.

#### Scenario: The tabs grow with each size
- **GIVEN** tres Tabs con las mismas pestañas, uno por cada valor de `size`
- **WHEN** se muestran
- **THEN** las pestañas de `md` son más altas que las de `sm`, y las de `lg` más altas que las de `md`

#### Scenario: Tabs without a size are shown as medium
- **GIVEN** un Tabs sin `size`
- **WHEN** se muestra
- **THEN** sus pestañas tienen el tamaño `md`

### Requirement: Colores semánticos
El Tabs MUST aceptar `color` con los valores `default`, `primary`, `secondary`, `success`, `warning` y `danger`, y MUST presentar la pestaña seleccionada con un color distinto en cada uno. El valor por defecto MUST ser `primary`.

#### Scenario: Each tabs color is different from the others
- **GIVEN** seis Tabs con las mismas pestañas y la misma `variant`, uno por cada valor de `color`
- **WHEN** se muestran en el mismo tema
- **THEN** la pestaña seleccionada de cada uno presenta un color distinto del de los demás

#### Scenario: Tabs without a color are shown as primary
- **GIVEN** un Tabs sin `color`
- **WHEN** se muestra
- **THEN** la pestaña seleccionada tiene la apariencia del color `primary`

### Requirement: Pestañas con movimiento reducido
Con la preferencia `prefers-reduced-motion: reduce`, el cambio de pestaña MUST mostrarse sin animaciones ni transiciones.

#### Scenario: The tabs change at once with reduced motion
- **GIVEN** un usuario con la preferencia de movimiento reducido activada
- **WHEN** selecciona otra pestaña
- **THEN** la pestaña y su panel toman su aspecto final de inmediato, sin animación

### Requirement: Estilo basado en tokens semánticos
El Tabs MUST obtener sus colores, tamaños, espaciados, radios e indicadores de tokens semánticos `--ui-*`, sin valores visuales fijos, de modo que se adapte al tema claro y al oscuro.

#### Scenario: The tabs take the colors of the dark theme when the theme changes
- **GIVEN** un Tabs de cada `variant` dentro de `ThemeProvider` con tema claro, con una pestaña seleccionada, una sin seleccionar y una deshabilitada
- **WHEN** el tema cambia a oscuro
- **THEN** las pestañas y sus paneles presentan los colores definidos para el tema oscuro sin recargar la página

### Requirement: Auditoría de accesibilidad sin violaciones
El Tabs MUST cumplir WCAG 2.1 AA y pasar una auditoría axe-core sin violaciones en todas las combinaciones de `color` y `variant`, en las dos orientaciones, en tema claro y en tema oscuro.

#### Scenario: The tabs have no accessibility violations in either theme
- **GIVEN** un Tabs por cada combinación de `color` y `variant`, y uno vertical, todos con una pestaña seleccionada, una sin seleccionar y una deshabilitada
- **WHEN** se ejecuta la auditoría axe-core en tema claro y en tema oscuro
- **THEN** no se reportan violaciones, incluidas las de contraste

### Requirement: Identificadores de testing
La raíz del Tabs MUST tener `data-testid="ui-tabs"` por defecto, o el valor de `testId` cuando se pasa. La lista MUST usar el identificador de la raíz con el sufijo `-list`. Cada pestaña y cada panel MUST usarlo con los sufijos `-tab` y `-panel`, salvo que tengan su propio `testId`.

#### Scenario: The tabs have default identifiers
- **GIVEN** un Tabs sin `testId`, con una pestaña y su panel
- **WHEN** se muestra
- **THEN** la raíz tiene `data-testid="ui-tabs"`, la lista `ui-tabs-list`, la pestaña `ui-tabs-tab` y el panel `ui-tabs-panel`

#### Scenario: The tabs use the identifier given by their consumer
- **GIVEN** un Tabs con testId="product-info", con una pestaña y su panel
- **WHEN** se muestra
- **THEN** la raíz tiene `data-testid="product-info"`, la lista `product-info-list`, la pestaña `product-info-tab` y el panel `product-info-panel`

#### Scenario: A tab and its panel use their own identifiers
- **GIVEN** un Tabs con una pestaña con testId="product-reviews-open" y su panel con testId="product-reviews-content"
- **WHEN** se muestra
- **THEN** la pestaña tiene `data-testid="product-reviews-open"` y el panel `data-testid="product-reviews-content"`

### Requirement: Valores restringidos por tipos
Los tipos públicos del Tabs MUST rechazar en compilación, con TypeScript en modo strict, cualquier valor de `variant`, `size`, `color` u `orientation` distinto de los admitidos.

#### Scenario: An invalid tabs option does not compile
- **GIVEN** un proyecto con TypeScript en modo strict que usa el Tabs
- **WHEN** se compila con un valor no admitido en `variant`, `size`, `color` u `orientation`
- **THEN** la compilación falla con un error de tipos en esa prop

### Requirement: Compatibilidad de consumo
El Tabs y sus tipos MUST exportarse desde el paquete público en formato ESM y CJS, y el componente MUST poder usarse como componente cliente en entornos con React Server Components (directiva `"use client"`).

#### Scenario: The published package offers the tabs as a client component
- **GIVEN** una aplicación que depende de `@tatians-react-ui-lib/ui`
- **WHEN** obtiene `Tabs` mediante `import` (ESM) o `require` (CJS)
- **THEN** recibe el componente, con sus pestañas y sus paneles, y lo puede renderizar
- **AND** el paquete se declara como código cliente
