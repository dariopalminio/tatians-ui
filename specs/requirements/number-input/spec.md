# number-input Specification

## Purpose

Permite al usuario introducir y ajustar un valor numérico dentro de límites. Cubre el uso del stepper, del teclado y de la rueda del mouse, el *clamp* a `min`/`max`, el formato decimal y el etiquetado accesible del patrón ARIA `spinbutton`.

## Requirements

### Requirement: Incremento y decremento con el stepper
El NumberInput MUST mostrar un botón de incremento ("+") y otro de decremento ("-"). Cada pulsación suma o resta `step` al valor actual. Si no se indica `step`, el paso MUST ser 1. Cada pulsación que cambia el valor MUST emitir `onChange` con el valor resultante.

#### Scenario: Incrementar dos veces y decrementar una
- **GIVEN** un NumberInput con value=1, min=1, max=10 y step=1, cuyo consumidor actualiza `value` en cada `onChange`
- **WHEN** el usuario pulsa "+" dos veces
- **THEN** el valor mostrado es 3 y el último `onChange` emitido recibe 3
- **AND WHEN** el usuario pulsa "-" una vez
- **THEN** el valor mostrado es 2 y se emite `onChange` con 2

#### Scenario: Paso por defecto
- **GIVEN** un NumberInput con defaultValue=5 y sin `step`
- **WHEN** el usuario pulsa "+"
- **THEN** el valor mostrado es 6

#### Scenario: Paso personalizado
- **GIVEN** un NumberInput con defaultValue=0 y step=5
- **WHEN** el usuario pulsa "+"
- **THEN** el valor mostrado es 5

### Requirement: Paso desde un campo vacío
Si el campo no tiene valor, incrementar MUST fijar el valor en `min`, o en 0 cuando no hay `min`. Decrementar MUST fijarlo en `max`, o en 0 cuando no hay `max`.

#### Scenario: Incrementar sin valor con mínimo definido
- **GIVEN** un NumberInput vacío con min=1 y max=10
- **WHEN** el usuario pulsa "+"
- **THEN** el valor mostrado es 1

#### Scenario: Decrementar sin valor ni máximo
- **GIVEN** un NumberInput vacío sin `min` ni `max`
- **WHEN** el usuario pulsa "-"
- **THEN** el valor mostrado es 0

### Requirement: Paso con las flechas del teclado
Con el foco en el campo, Flecha Arriba MUST sumar `step` y Flecha Abajo MUST restar `step`. El resultado respeta los límites como en el stepper.

#### Scenario: Flecha Arriba y Flecha Abajo
- **GIVEN** un NumberInput enfocado con defaultValue=4 y step=1
- **WHEN** el usuario pulsa Flecha Arriba
- **THEN** el valor mostrado es 5
- **AND WHEN** el usuario pulsa Flecha Abajo dos veces
- **THEN** el valor mostrado es 3

### Requirement: Paso mayor con PageUp y PageDown
Cuando el consumidor configura un paso mayor, PageUp MUST sumarlo y PageDown MUST restarlo, con el campo enfocado y respetando los límites. Sin esa configuración, PageUp y PageDown MUST NOT cambiar el valor.

#### Scenario: Paso mayor configurado
- **GIVEN** un NumberInput enfocado con defaultValue=10, max=100 y un paso mayor configurado de 10
- **WHEN** el usuario pulsa PageUp
- **THEN** el valor mostrado es 20

#### Scenario: Sin paso mayor configurado
- **GIVEN** un NumberInput enfocado con defaultValue=10 y sin paso mayor configurado
- **WHEN** el usuario pulsa PageUp
- **THEN** el valor mostrado sigue siendo 10 y no se emite `onChange`

### Requirement: Paso con la rueda del mouse
Con el foco en el campo, girar la rueda hacia arriba MUST sumar `step` y girarla hacia abajo MUST restarlo. Sin foco en el campo, la rueda MUST NOT cambiar el valor.

#### Scenario: Rueda con foco
- **GIVEN** un NumberInput enfocado con defaultValue=2 y step=1
- **WHEN** el usuario gira la rueda del mouse hacia arriba un paso
- **THEN** el valor mostrado es 3

#### Scenario: Rueda sin foco
- **GIVEN** un NumberInput sin foco con defaultValue=2
- **WHEN** el usuario gira la rueda del mouse sobre el campo
- **THEN** el valor mostrado sigue siendo 2

### Requirement: Clamp de los pasos a los límites
Ningún paso, sea por stepper, teclado o rueda, MUST producir un valor menor que `min` ni mayor que `max`. Si el paso excede un límite, el valor resultante MUST ser ese límite.

#### Scenario: Paso que excede el máximo
- **GIVEN** un NumberInput con defaultValue=9, max=10 y step=5
- **WHEN** el usuario pulsa "+"
- **THEN** el valor mostrado es 10

#### Scenario: Paso que excede el mínimo
- **GIVEN** un NumberInput con defaultValue=2, min=1 y step=5
- **WHEN** el usuario pulsa Flecha Abajo con el campo enfocado
- **THEN** el valor mostrado es 1

### Requirement: Confirmación y clamp del valor tecleado
Un valor tecleado MUST confirmarse al desenfocar el campo. Si está fuera de rango, MUST ajustarse al límite excedido. `onChange` MUST emitirse solo cuando el valor confirmado difiere del valor que había antes de editar.

#### Scenario: Teclear un valor por encima del máximo
- **GIVEN** un NumberInput con value=10, min=1, max=10 y step=1
- **WHEN** el usuario teclea 15 y desenfoca el campo
- **THEN** el valor mostrado es 10 y no se emite `onChange`, porque el valor confirmado no cambió

#### Scenario: Teclear un valor por debajo del mínimo
- **GIVEN** un NumberInput con value=5, min=1 y max=10
- **WHEN** el usuario teclea 0 y desenfoca el campo
- **THEN** el valor mostrado es 1 y se emite `onChange` con 1

#### Scenario: Teclear un valor válido
- **GIVEN** un NumberInput con value=5, min=1 y max=10
- **WHEN** el usuario teclea 7 y desenfoca el campo
- **THEN** el valor mostrado es 7 y se emite `onChange` con 7

### Requirement: Deshabilitar el stepper en los límites
Cuando el valor es igual a `max`, el botón "+" MUST quedar deshabilitado. Cuando es igual a `min`, el botón "-" MUST quedar deshabilitado. Cada botón MUST volver a habilitarse cuando el valor se aleja de su límite.

#### Scenario: Valor en el máximo
- **GIVEN** un NumberInput con value=10, min=1 y max=10
- **WHEN** se renderiza el componente
- **THEN** el botón "+" está deshabilitado y el botón "-" está habilitado

#### Scenario: Valor en el mínimo
- **GIVEN** un NumberInput con defaultValue=1, min=1 y max=10
- **WHEN** se renderiza el componente
- **THEN** el botón "-" está deshabilitado

#### Scenario: Pulsar "+" en el máximo no cambia el valor
- **GIVEN** un NumberInput con value=10 y max=10
- **WHEN** el usuario intenta pulsar "+"
- **THEN** el valor mostrado sigue siendo 10 y no se emite `onChange`

#### Scenario: Rehabilitar al alejarse del límite
- **GIVEN** un NumberInput con defaultValue=10, min=1 y max=10
- **WHEN** el usuario pulsa "-"
- **THEN** el valor mostrado es 9 y el botón "+" queda habilitado

### Requirement: Descarte de entrada no numérica
Si al desenfocar el texto del campo no es un número válido, el NumberInput MUST descartarlo, restaurar el último valor válido y no emitir `onChange`. Opcionalmente puede impedir teclear caracteres que nunca forman un número.

#### Scenario: Texto no numérico al desenfocar
- **GIVEN** un NumberInput con value=3
- **WHEN** el usuario reemplaza el texto por "abc" y desenfoca el campo
- **THEN** el valor mostrado vuelve a ser 3 y no se emite `onChange`

### Requirement: Formato decimal
El NumberInput MUST aceptar `formatOptions` con `minimumFractionDigits` y `maximumFractionDigits`. Fuera de la edición, el valor MUST mostrarse con esos dígitos decimales. Los pasos decimales MUST NOT mostrar errores de precisión de coma flotante.

#### Scenario: Mínimo de dígitos decimales
- **GIVEN** un NumberInput con defaultValue=1.5 y formatOptions con minimumFractionDigits=2 y maximumFractionDigits=2
- **WHEN** se renderiza el componente
- **THEN** el valor mostrado es "1.50"

#### Scenario: Paso decimal
- **GIVEN** un NumberInput con defaultValue=1.5, step=0.25 y formatOptions con minimumFractionDigits=2 y maximumFractionDigits=2
- **WHEN** el usuario pulsa "+"
- **THEN** el valor mostrado es "1.75" y se emite `onChange` con 1.75

#### Scenario: Sin errores de coma flotante
- **GIVEN** un NumberInput con defaultValue=0.2, step=0.1 y formatOptions con maximumFractionDigits=1
- **WHEN** el usuario pulsa "+"
- **THEN** el valor mostrado es "0.3" y se emite `onChange` con 0.3

### Requirement: Modo controlado
Cuando se pasa `value`, el valor mostrado MUST reflejar siempre ese prop. Las interacciones MUST emitir `onChange` con el valor propuesto, sin cambiar el valor mostrado hasta que el consumidor actualice `value`.

#### Scenario: El consumidor no actualiza el valor
- **GIVEN** un NumberInput con value=1, max=10 y un `onChange` que no actualiza `value`
- **WHEN** el usuario pulsa "+"
- **THEN** se emite `onChange` con 2 y el valor mostrado sigue siendo 1

#### Scenario: El consumidor cambia el valor externamente
- **GIVEN** un NumberInput con value=1
- **WHEN** el consumidor cambia `value` a 4
- **THEN** el valor mostrado es 4

### Requirement: Modo no controlado
Cuando no se pasa `value`, el NumberInput MUST arrancar con `defaultValue`, gestionar su valor internamente y emitir `onChange` en cada cambio. Sin `defaultValue`, el campo MUST arrancar vacío.

#### Scenario: Valor inicial no controlado
- **GIVEN** un NumberInput con defaultValue=2 y sin `value`
- **WHEN** el usuario pulsa "+"
- **THEN** el valor mostrado es 3 y se emite `onChange` con 3

#### Scenario: Sin valor inicial
- **GIVEN** un NumberInput sin `value` ni `defaultValue`
- **WHEN** se renderiza el componente
- **THEN** el campo está vacío

### Requirement: Etiqueta y descripción
Cuando se pasa `label`, el NumberInput MUST mostrar una etiqueta visible asociada al campo como nombre accesible. Cuando se pasa `description`, MUST mostrarla como texto de ayuda visible.

#### Scenario: Etiqueta como nombre accesible
- **GIVEN** un NumberInput con label="Cantidad"
- **WHEN** se consulta el campo por su rol `spinbutton`
- **THEN** su nombre accesible es "Cantidad"

#### Scenario: Descripción visible
- **GIVEN** un NumberInput con description="Máximo 10 unidades por pedido"
- **WHEN** se renderiza el componente
- **THEN** el texto "Máximo 10 unidades por pedido" es visible

### Requirement: Mensaje de error en estado inválido
Cuando `isInvalid` es `true`, el NumberInput MUST mostrar `errorMessage` en lugar de `description`, marcar el campo con `aria-invalid="true"` y aplicar el estilo de error. Cuando `isInvalid` es `false`, `errorMessage` MUST NOT mostrarse.

#### Scenario: Estado inválido con mensaje
- **GIVEN** un NumberInput con value=10, max=10, isInvalid=true y errorMessage="Cantidad máxima: 10"
- **WHEN** se renderiza el componente
- **THEN** el texto "Cantidad máxima: 10" es visible y el campo tiene `aria-invalid="true"`

#### Scenario: Estado válido con mensaje configurado
- **GIVEN** un NumberInput con isInvalid=false y errorMessage="Cantidad máxima: 10"
- **WHEN** se renderiza el componente
- **THEN** el texto "Cantidad máxima: 10" no es visible y el campo no tiene `aria-invalid="true"`

### Requirement: Asociación accesible de los textos de ayuda
El campo MUST referenciar con `aria-describedby` el texto de ayuda visible en cada momento: `description` en estado válido o `errorMessage` en estado inválido.

#### Scenario: Descripción asociada
- **GIVEN** un NumberInput con description="Máximo 10 unidades"
- **WHEN** se consulta la descripción accesible del campo
- **THEN** incluye "Máximo 10 unidades"

#### Scenario: Mensaje de error asociado
- **GIVEN** un NumberInput con isInvalid=true y errorMessage="Cantidad máxima: 10"
- **WHEN** se consulta la descripción accesible del campo
- **THEN** incluye "Cantidad máxima: 10"

### Requirement: Estado deshabilitado
Con `isDisabled`, el campo y los botones del stepper MUST quedar deshabilitados y fuera del orden de tabulación. Ninguna interacción MUST cambiar el valor ni emitir `onChange`.

#### Scenario: Interacción con el componente deshabilitado
- **GIVEN** un NumberInput con defaultValue=3 e isDisabled=true
- **WHEN** el usuario intenta pulsar "+" o enfocar el campo con Tab
- **THEN** el valor sigue siendo 3, el campo no recibe el foco y no se emite `onChange`

### Requirement: Estado de solo lectura
Con `isReadOnly`, el campo MUST poder enfocarse y su valor leerse, pero MUST NOT poder editarse por teclado, stepper ni rueda. El campo MUST exponer `aria-readonly="true"`.

#### Scenario: Interacción con el componente de solo lectura
- **GIVEN** un NumberInput con defaultValue=3 e isReadOnly=true
- **WHEN** el usuario enfoca el campo y pulsa Flecha Arriba, teclea un dígito o pulsa "+"
- **THEN** el valor sigue siendo 3, no se emite `onChange` y el campo mantiene el foco

### Requirement: Estado requerido
Con `isRequired`, el campo MUST exponer `aria-required="true"` y la etiqueta MUST mostrar el indicador de campo requerido de la librería.

#### Scenario: Campo requerido
- **GIVEN** un NumberInput con label="Cantidad" e isRequired=true
- **WHEN** se renderiza el componente
- **THEN** el campo tiene `aria-required="true"` y la etiqueta muestra el indicador de requerido

### Requirement: Tamaños
El NumberInput MUST aceptar `size` con los valores `sm`, `md` y `lg`, con `md` por defecto. Cada tamaño MUST coincidir en altura con el tamaño equivalente de `Input`.

#### Scenario: Tamaño por defecto
- **GIVEN** un NumberInput sin `size`
- **WHEN** se renderiza el componente
- **THEN** se muestra con el tamaño `md`

#### Scenario: Tamaño explícito
- **GIVEN** un NumberInput con size="lg"
- **WHEN** se renderiza el componente
- **THEN** su altura coincide con la de un `Input` de tamaño `lg`

### Requirement: Variantes visuales
El NumberInput MUST aceptar `variant` con los mismos valores que `Input` (`outline`, `filled`, `flushed` y `unstyled`), con `outline` por defecto. Cada variante MUST tener el mismo estilo que su equivalente en `Input`.

#### Scenario: Variante por defecto
- **GIVEN** un NumberInput sin `variant`
- **WHEN** se renderiza el componente
- **THEN** se muestra con la variante `outline`

#### Scenario: Variante explícita
- **GIVEN** un NumberInput con variant="filled"
- **WHEN** se renderiza el componente
- **THEN** se muestra con el estilo de la variante `filled`

### Requirement: Ocultar el stepper
Con `hideStepper`, el NumberInput MUST NOT renderizar los botones "+" y "-". El teclado y la rueda del mouse MUST seguir aplicando `step`.

#### Scenario: Stepper oculto
- **GIVEN** un NumberInput con defaultValue=1 y hideStepper=true
- **WHEN** el usuario enfoca el campo y pulsa Flecha Arriba
- **THEN** no hay botones de incremento ni decremento, y el valor mostrado es 2

### Requirement: Semántica de spinbutton
El campo MUST exponer `role="spinbutton"`, con `aria-valuemin` igual a `min` y `aria-valuemax` igual a `max` cuando estén definidos. `aria-valuenow` MUST reflejar el valor numérico actual y MUST omitirse cuando el campo está vacío.

#### Scenario: Atributos con valor
- **GIVEN** un NumberInput con value=3, min=1 y max=10
- **WHEN** se renderiza el componente
- **THEN** el campo tiene `role="spinbutton"`, `aria-valuemin="1"`, `aria-valuemax="10"` y `aria-valuenow="3"`

#### Scenario: aria-valuenow tras un paso
- **GIVEN** un NumberInput con defaultValue=3, min=1 y max=10
- **WHEN** el usuario pulsa "+"
- **THEN** el campo tiene `aria-valuenow="4"`

#### Scenario: Campo vacío
- **GIVEN** un NumberInput sin valor
- **WHEN** se renderiza el componente
- **THEN** el campo no tiene `aria-valuenow`

### Requirement: Nombre accesible de los botones del stepper
Cada botón del stepper MUST tener un nombre accesible que identifique su acción (incrementar o decrementar).

#### Scenario: Botones identificables por lector de pantalla
- **GIVEN** un NumberInput con el stepper visible
- **WHEN** se consultan los botones por su rol `button`
- **THEN** cada uno tiene un nombre accesible no vacío y distinto que indica incrementar o decrementar

### Requirement: Navegación por teclado
El campo MUST ser alcanzable con Tab y Shift+Tab en el orden natural del documento. Todas las funciones del stepper MUST poder usarse solo con el teclado.

#### Scenario: Enfoque con Tab
- **GIVEN** un formulario con un elemento enfocable seguido de un NumberInput
- **WHEN** el usuario pulsa Tab desde el elemento anterior
- **THEN** el foco pasa al campo del NumberInput

### Requirement: Movimiento reducido
Cuando el usuario declara `prefers-reduced-motion: reduce`, el NumberInput MUST NOT aplicar transiciones ni animaciones.

#### Scenario: Preferencia de movimiento reducido
- **GIVEN** un entorno con `prefers-reduced-motion: reduce`
- **WHEN** el usuario cambia el foco o el valor del NumberInput
- **THEN** los cambios visuales se aplican sin transición ni animación

### Requirement: Auditoría de accesibilidad sin violaciones
El NumberInput MUST pasar una auditoría axe-core sin violaciones en sus estados por defecto, deshabilitado, solo lectura, requerido e inválido con `errorMessage`.

#### Scenario: Auditoría axe
- **GIVEN** un NumberInput con label, en cada uno de los estados indicados
- **WHEN** se ejecuta axe-core sobre el componente renderizado
- **THEN** no se reportan violaciones

### Requirement: Identificadores de testing
El elemento raíz del NumberInput MUST renderizar `data-testid="ui-number-input-{variant}"` por defecto. Cuando se pasa `testId`, MUST usar ese valor en su lugar.

#### Scenario: Test id por defecto
- **GIVEN** un NumberInput sin `testId` ni `variant`
- **WHEN** se renderiza el componente
- **THEN** su raíz tiene `data-testid="ui-number-input-outline"`

#### Scenario: Test id por defecto con variante
- **GIVEN** un NumberInput con variant="filled" y sin `testId`
- **WHEN** se renderiza el componente
- **THEN** su raíz tiene `data-testid="ui-number-input-filled"`

#### Scenario: Test id personalizado
- **GIVEN** un NumberInput con testId="cart-quantity-input"
- **WHEN** se renderiza el componente
- **THEN** su raíz tiene `data-testid="cart-quantity-input"`

### Requirement: Respuesta inmediata
Cada paso por stepper, teclado o rueda MUST reflejarse en el valor mostrado en la misma interacción, sin retardo ni *debounce*. El tiempo percibido MUST ser inferior a 100 ms.

#### Scenario: Reflejo inmediato del paso
- **GIVEN** un NumberInput con defaultValue=1
- **WHEN** el usuario pulsa "+"
- **THEN** el valor mostrado es 2 inmediatamente después de la pulsación, sin esperar temporizadores
