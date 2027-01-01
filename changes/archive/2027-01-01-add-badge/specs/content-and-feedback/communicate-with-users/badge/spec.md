# Spec Delta

## Purpose

Comunica de un vistazo un conteo, un texto corto o un estado activo mediante un indicador superpuesto a otro elemento, como un ícono, un avatar o un botón. Cubre el contador con tope, el modo punto, la apariencia, la posición y la descripción accesible; las animaciones y los badges interactivos quedan fuera.

## ADDED Requirements

### Requirement: Indicador superpuesto al hijo
El Badge MUST mostrar a su hijo con el indicador superpuesto en la esquina que indica `placement`: `top-right`, `top-left`, `bottom-right` o `bottom-left`. El valor por defecto MUST ser `top-right`.

#### Scenario: A counter sits on the top right corner of its icon by default
- **GIVEN** un Badge con content="5", color="danger", sin `placement` y con un ícono de notificaciones como hijo
- **WHEN** se muestra
- **THEN** el ícono es visible
- **AND** el indicador "5" aparece superpuesto en su esquina superior derecha con el color `danger`

#### Scenario: The indicator shows its color on the requested corner
- **GIVEN** un Badge con content="3" y un hijo, para cada combinación de `color` y `placement`: `primary` y `top-right`, `success` y `bottom-right`, `warning` y `top-left`, `danger` y `bottom-left`
- **WHEN** se muestra
- **THEN** el indicador aparece en la esquina indicada con el color indicado

### Requirement: Contenido del indicador
El indicador MUST mostrar `content`, que puede ser un número, incluido el cero, o un texto corto. Sin `content` ni `isDot`, el Badge MUST mostrar solo a su hijo, sin indicador.

#### Scenario: A badge shows a short text as it is
- **GIVEN** un Badge con content="Nuevo"
- **WHEN** se muestra
- **THEN** el indicador muestra "Nuevo"

#### Scenario: A badge shows a count of zero
- **GIVEN** un Badge con content igual al número 0
- **WHEN** se muestra
- **THEN** el indicador muestra "0"

#### Scenario: A badge with nothing to show leaves only its child
- **GIVEN** un Badge con un hijo, sin `content` y sin `isDot`
- **WHEN** se muestra
- **THEN** el hijo es visible y no hay indicador

### Requirement: Tope de conteo
Cuando `content` es un número, o un texto formado solo por dígitos, y supera `maxCount`, el indicador MUST mostrar el valor de `maxCount` seguido de `+`. El valor por defecto de `maxCount` MUST ser 99. Los demás textos MUST NOT verse afectados por el tope.

#### Scenario: A count above the limit is shown with a plus sign
- **GIVEN** un Badge con content="120" y un `maxCount` de 99
- **WHEN** se muestra
- **THEN** el indicador muestra "99+"

#### Scenario: A count equal to the limit is shown in full
- **GIVEN** un Badge con content igual a 50 y un `maxCount` de 50
- **WHEN** se muestra
- **THEN** el indicador muestra "50"

#### Scenario: A badge without a limit of its own counts up to 99
- **GIVEN** un Badge con content igual a 100 y sin `maxCount`
- **WHEN** se muestra
- **THEN** el indicador muestra "99+"

#### Scenario: The count limit does not change a badge text
- **GIVEN** un Badge con content="Nuevo" y un `maxCount` de 9
- **WHEN** se muestra
- **THEN** el indicador muestra "Nuevo"

### Requirement: Modo punto
Con `isDot`, el indicador MUST mostrarse como un punto redondo sin texto, aunque también se proporcione `content`.

#### Scenario: A dot badge shows no number
- **GIVEN** un Badge con `isDot`, sin `content` y con un hijo
- **WHEN** se muestra
- **THEN** el indicador aparece como un punto sin texto sobre el hijo

#### Scenario: A dot badge ignores its content
- **GIVEN** un Badge con `isDot` y content="5"
- **WHEN** se muestra
- **THEN** el indicador aparece como un punto y no muestra "5"

### Requirement: Colores semánticos
El Badge MUST aceptar `color` con los valores `default`, `primary`, `secondary`, `success`, `warning` y `danger`, y MUST presentar cada uno con un color distinto de los demás. El valor por defecto MUST ser `default`.

#### Scenario: Each badge color is different from the others
- **GIVEN** seis Badges con el mismo `content`, uno por cada valor de `color`
- **WHEN** se muestran en el mismo tema
- **THEN** cada indicador presenta un color distinto del de los demás

#### Scenario: A badge without a color is shown as default
- **GIVEN** un Badge con content="3" y sin `color`
- **WHEN** se muestra
- **THEN** el indicador tiene la apariencia del color `default`

### Requirement: Variantes visuales
El Badge MUST aceptar `variant` con los valores `solid`, `flat` y `faded`, y MUST presentar cada una con una apariencia distinta dentro del mismo color. El valor por defecto MUST ser `solid`.

#### Scenario: Each badge variant has its own look
- **GIVEN** tres Badges con el mismo `content` y el mismo `color`, uno por cada valor de `variant`
- **WHEN** se muestran
- **THEN** cada indicador tiene una apariencia distinta de la de los otros dos

#### Scenario: A badge without a variant is shown as solid
- **GIVEN** un Badge con content="3" y sin `variant`
- **WHEN** se muestra
- **THEN** el indicador tiene la apariencia de la variante `solid`

### Requirement: Forma del indicador
El Badge MUST aceptar `shape` con los valores `circle`, de extremos completamente redondeados, y `rectangle`, de esquinas menos redondeadas. El valor por defecto MUST ser `circle`. `shape` MUST NOT alterar el modo punto.

#### Scenario: Each badge shape has its own corners
- **GIVEN** dos Badges con el mismo `content`, uno con shape="circle" y otro con shape="rectangle"
- **WHEN** se muestran
- **THEN** el primero tiene los extremos completamente redondeados
- **AND** el segundo tiene las esquinas menos redondeadas que el primero

#### Scenario: A badge without a shape is shown as a circle
- **GIVEN** un Badge con content="3" y sin `shape`
- **WHEN** se muestra
- **THEN** el indicador tiene la forma `circle`

#### Scenario: A dot badge stays round with a rectangle shape
- **GIVEN** un Badge con `isDot` y shape="rectangle"
- **WHEN** se muestra
- **THEN** el punto es redondo

### Requirement: Indicador oculto
Con `isInvisible`, el indicador MUST NOT ser visible ni estar expuesto a las tecnologías de asistencia. Al activarlo o desactivarlo, el hijo MUST seguir montado y conservar su estado.

#### Scenario: Hiding the indicator keeps the child as it was
- **GIVEN** un Badge con content="5" cuyo hijo es un botón que tiene el foco
- **WHEN** `isInvisible` pasa a `true`
- **THEN** el indicador deja de verse
- **AND** el botón sigue visible y conserva el foco

#### Scenario: A hidden indicator is not exposed to assistive technologies
- **GIVEN** un Badge con content="5", la descripción accesible "5 notificaciones" e `isInvisible`
- **WHEN** se consulta lo que recibe un lector de pantalla
- **THEN** no aparecen ni "5" ni "5 notificaciones"

### Requirement: Badge independiente
Sin hijo, el Badge MUST mostrar su indicador en el flujo normal del contenido, sin superponerlo a otros elementos. En ese caso `placement` MUST NOT tener efecto.

#### Scenario: A badge without a child stands on its own
- **GIVEN** un Badge con content="8" y sin hijo, situado junto a un texto
- **WHEN** se muestra
- **THEN** el indicador "8" es visible y no tapa el texto

### Requirement: Descripción accesible del contador
El consumidor MUST poder dar al indicador una descripción accesible, que las tecnologías de asistencia reciben en lugar del texto visible. Sin descripción, MUST recibir el texto visible del indicador. El conteo MUST NOT comunicarse solo por color.

#### Scenario: A screen reader gets the description instead of the number
- **GIVEN** un Badge con content="5" y la descripción accesible "5 notificaciones"
- **WHEN** se consulta lo que recibe un lector de pantalla
- **THEN** recibe "5 notificaciones" una sola vez, sin el "5" suelto

#### Scenario: A counter without a description is read as it is shown
- **GIVEN** un Badge con content igual a 120, un `maxCount` de 99 y sin descripción accesible
- **WHEN** se consulta lo que recibe un lector de pantalla
- **THEN** recibe "99+"

### Requirement: Descripción accesible del punto
Cuando el punto comunica un estado, el consumidor MUST poder describirlo para las tecnologías de asistencia. Sin descripción, el punto MUST tratarse como decorativo y quedar oculto para ellas.

#### Scenario: A screen reader gets the status of a dot
- **GIVEN** un Badge con `isDot` y la descripción accesible "En línea"
- **WHEN** se consulta lo que recibe un lector de pantalla
- **THEN** recibe "En línea"

#### Scenario: A dot without a description is decorative
- **GIVEN** un Badge con `isDot` y sin descripción accesible
- **WHEN** se consulta lo que recibe un lector de pantalla
- **THEN** el punto no aparece

### Requirement: Indicador sin interacción propia
El indicador MUST NOT recibir el foco ni impedir el uso del hijo. Un clic sobre el indicador MUST tener el mismo efecto que un clic sobre la parte del hijo que tapa.

#### Scenario: Clicking on the indicator activates the button under it
- **GIVEN** un Badge con content="5" cuyo hijo es un botón
- **WHEN** el usuario hace clic en la parte del indicador que tapa el botón
- **THEN** el botón se activa una vez

#### Scenario: The badge adds no stop to the keyboard navigation
- **GIVEN** un Badge con content="5" cuyo hijo es un botón, seguido de otro botón
- **WHEN** el usuario pulsa Tab con el foco en el primer botón
- **THEN** el foco pasa directamente al segundo botón

### Requirement: Estilo basado en tokens semánticos
El Badge MUST obtener sus colores, tamaños, radios y desplazamientos de tokens semánticos `--ui-*`, sin valores visuales fijos, de modo que se adapte al tema claro y al oscuro.

#### Scenario: The badges take the colors of the dark theme when the theme changes
- **GIVEN** un Badge visible de cada `color` dentro de `ThemeProvider` con tema claro
- **WHEN** el tema cambia a oscuro
- **THEN** los indicadores presentan los colores definidos para el tema oscuro sin recargar la página

### Requirement: Auditoría de accesibilidad sin violaciones
El Badge MUST cumplir WCAG 2.1 AA y pasar una auditoría axe-core sin violaciones en todas las combinaciones de `color` y `variant`, en tema claro y en tema oscuro.

#### Scenario: The badges have no accessibility violations in either theme
- **GIVEN** un Badge con `content` visible por cada combinación de `color` y `variant`, y un punto con descripción accesible
- **WHEN** se ejecuta la auditoría axe-core en tema claro y en tema oscuro
- **THEN** no se reportan violaciones, incluidas las de contraste

### Requirement: Identificadores de testing
El elemento raíz del Badge MUST tener `data-testid="ui-badge"` por defecto, con hijo o sin él. Cuando se pasa `testId`, MUST usar ese valor en su lugar.

#### Scenario: A badge has a default identifier
- **GIVEN** un Badge sin `testId`
- **WHEN** se muestra
- **THEN** su raíz tiene `data-testid="ui-badge"`

#### Scenario: A badge uses the identifier given by its consumer
- **GIVEN** un Badge con testId="inbox-badge-unread"
- **WHEN** se muestra
- **THEN** su raíz tiene `data-testid="inbox-badge-unread"`

### Requirement: Valores restringidos por tipos
Los tipos públicos del Badge MUST rechazar en compilación, con TypeScript en modo strict, cualquier valor de `color`, `variant`, `placement` o `shape` distinto de los admitidos.

#### Scenario: An invalid badge option does not compile
- **GIVEN** un proyecto con TypeScript en modo strict que usa el Badge
- **WHEN** se compila con un valor no admitido en `color`, `variant`, `placement` o `shape`
- **THEN** la compilación falla con un error de tipos en esa prop

### Requirement: Compatibilidad de consumo
El Badge y sus tipos MUST exportarse desde el paquete público en formato ESM y CJS, y el componente MUST poder usarse como componente cliente en entornos con React Server Components (directiva `"use client"`).

#### Scenario: The published package offers the badge as a client component
- **GIVEN** una aplicación que depende de `@tatians-react-ui-lib/ui`
- **WHEN** obtiene `Badge` mediante `import` (ESM) o `require` (CJS)
- **THEN** recibe el componente y lo puede renderizar
- **AND** el paquete se declara como código cliente
