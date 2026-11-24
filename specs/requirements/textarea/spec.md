# textarea Specification

## Purpose

Permite al usuario introducir texto extenso en varias líneas dentro de un campo de formulario accesible. Cubre la etiqueta, el texto de ayuda y el mensaje de error, los estados requerido, deshabilitado, solo lectura e inválido, el uso controlado y no controlado, los tamaños y el ajuste automático del alto por filas.

## Requirements

### Requirement: Entrada de texto multilínea
El Textarea MUST renderizar un control de texto multilínea nativo que acepta saltos de línea introducidos por el usuario. Cuando se pasa `placeholder`, MUST mostrarlo mientras el control está vacío.

#### Scenario: Escribir varias líneas
- **GIVEN** un Textarea sin valor inicial
- **WHEN** el usuario escribe "Línea 1", pulsa Enter y escribe "Línea 2"
- **THEN** el control contiene el texto "Línea 1\nLínea 2"

#### Scenario: Placeholder con el control vacío
- **GIVEN** un Textarea con placeholder="Escribe tu comentario"
- **WHEN** el componente se monta sin valor
- **THEN** el control muestra el placeholder "Escribe tu comentario"

### Requirement: Modo controlado
Cuando se pasa `value`, el Textarea MUST mostrar siempre ese valor y MUST emitir `onChange` en cada edición del usuario con el evento de cambio del control. El valor mostrado solo cambia cuando el consumidor actualiza `value`.

#### Scenario: El valor refleja cada cambio controlado
- **GIVEN** un Textarea con label="Comentarios", value="" y un consumidor que actualiza `value` en cada `onChange`
- **WHEN** el usuario escribe varias líneas de texto
- **THEN** se emite `onChange` en cada pulsación y el control muestra en todo momento el `value` vigente

#### Scenario: El consumidor no actualiza el valor
- **GIVEN** un Textarea con value="fijo" cuyo consumidor ignora `onChange`
- **WHEN** el usuario escribe "x"
- **THEN** se emite `onChange` y el control sigue mostrando "fijo"

### Requirement: Modo no controlado
Cuando se pasa `defaultValue` sin `value`, el Textarea MUST mostrar ese valor inicial y MUST conservar internamente las ediciones del usuario, emitiendo `onChange` si se proporciona.

#### Scenario: Valor inicial editable
- **GIVEN** un Textarea con defaultValue="Hola"
- **WHEN** el usuario añade " mundo" al final
- **THEN** el control muestra "Hola mundo"

### Requirement: Etiqueta asociada al control
Cuando se pasa `label`, el Textarea MUST mostrar una etiqueta visible asociada programáticamente al control, de modo que sea su nombre accesible y que pulsarla mueva el foco al control.

#### Scenario: Nombre accesible desde la etiqueta
- **GIVEN** un Textarea con label="Comentarios"
- **WHEN** se consulta el control por su nombre accesible
- **THEN** el control se encuentra con el nombre "Comentarios"

#### Scenario: Pulsar la etiqueta enfoca el control
- **GIVEN** un Textarea con label="Comentarios"
- **WHEN** el usuario pulsa sobre la etiqueta
- **THEN** el control recibe el foco

### Requirement: Texto de ayuda
Cuando se pasa `description` y el Textarea no está en estado inválido, MUST mostrar `description` como texto de ayuda visible bajo el control.

#### Scenario: Descripción visible
- **GIVEN** un Textarea con label="Comentarios" y description="Máximo 500 caracteres"
- **WHEN** el componente se monta
- **THEN** se muestra el texto "Máximo 500 caracteres"

### Requirement: Mensaje de error en estado inválido
Cuando `isInvalid` es `true` y se pasa `errorMessage`, el Textarea MUST mostrar `errorMessage` en lugar de `description`. Cuando `isInvalid` es `false`, `errorMessage` MUST NOT mostrarse.

#### Scenario: El error sustituye a la descripción
- **GIVEN** un Textarea con description="Máximo 500 caracteres", isInvalid=true y errorMessage="El mensaje es obligatorio"
- **WHEN** el componente se monta
- **THEN** se muestra "El mensaje es obligatorio"
- **AND** no se muestra "Máximo 500 caracteres"

#### Scenario: Error ignorado en estado válido
- **GIVEN** un Textarea con description="Máximo 500 caracteres", isInvalid=false y errorMessage="El mensaje es obligatorio"
- **WHEN** el componente se monta
- **THEN** se muestra "Máximo 500 caracteres"
- **AND** no se muestra "El mensaje es obligatorio"

### Requirement: Asociación accesible de los textos de ayuda
El control MUST referenciar con `aria-describedby` el texto de ayuda visible en cada momento: `description` en estado válido o `errorMessage` en estado inválido. Sin texto de ayuda visible, el control MUST NOT tener `aria-describedby`.

#### Scenario: Descripción vinculada
- **GIVEN** un Textarea con label="Comentarios" y description="Máximo 500 caracteres"
- **WHEN** se consulta la descripción accesible del control
- **THEN** es "Máximo 500 caracteres"

#### Scenario: Error vinculado
- **GIVEN** un Textarea con label="Mensaje", isInvalid=true y errorMessage="El mensaje es obligatorio"
- **WHEN** se consulta la descripción accesible del control
- **THEN** es "El mensaje es obligatorio"

#### Scenario: Sin texto de ayuda
- **GIVEN** un Textarea solo con label="Notas"
- **WHEN** el componente se monta
- **THEN** el control no tiene el atributo `aria-describedby`

### Requirement: Estado inválido
Cuando `isInvalid` es `true`, el control MUST exponer `aria-invalid="true"` y MUST aplicar un estilo de error que no dependa únicamente del color (por ejemplo, un cambio de grosor o estilo del borde además del color). Cuando es `false` (valor por defecto), MUST NOT exponer `aria-invalid="true"`.

#### Scenario: Marcado como inválido
- **GIVEN** un Textarea con label="Mensaje" e isInvalid=true
- **WHEN** el componente se monta
- **THEN** el control tiene `aria-invalid="true"`

#### Scenario: Válido por defecto
- **GIVEN** un Textarea sin `isInvalid`
- **WHEN** el componente se monta
- **THEN** el control no tiene `aria-invalid="true"`

### Requirement: Estado requerido
Cuando `isRequired` es `true`, el control MUST exponer `aria-required="true"` y la etiqueta MUST mostrar un indicador visual de campo obligatorio. El valor por defecto es `false`.

#### Scenario: Requerido e inválido a la vez
- **GIVEN** un Textarea con label="Mensaje", isRequired=true, isInvalid=true y errorMessage="El mensaje es obligatorio"
- **WHEN** el componente se monta
- **THEN** el control tiene `aria-invalid="true"` y `aria-required="true"`
- **AND** la etiqueta muestra el indicador de obligatorio
- **AND** se muestra "El mensaje es obligatorio" vinculado al control mediante `aria-describedby`

### Requirement: Estado deshabilitado
Cuando `isDisabled` es `true`, el control MUST tener el atributo nativo `disabled`, MUST NOT aceptar cambios ni recibir el foco con Tab, y MUST mostrar el estilo deshabilitado. El valor por defecto es `false`.

#### Scenario: Deshabilitado no acepta edición
- **GIVEN** un Textarea con label="Notas", isDisabled=true y value="texto"
- **WHEN** el usuario intenta escribir en el control
- **THEN** el control sigue mostrando "texto", no se emite `onChange`
- **AND** el control tiene el atributo `disabled`

### Requirement: Estado de solo lectura
Cuando `isReadOnly` es `true`, el control MUST tener el atributo nativo `readOnly`, MUST NOT aceptar cambios y MUST seguir siendo enfocable y permitir seleccionar y copiar su contenido. El valor por defecto es `false`.

#### Scenario: Solo lectura no acepta edición
- **GIVEN** un Textarea con label="Notas", isReadOnly=true y value="texto"
- **WHEN** el usuario intenta escribir en el control
- **THEN** el control sigue mostrando "texto", no se emite `onChange`
- **AND** el control tiene el atributo `readOnly`

#### Scenario: Solo lectura sigue siendo enfocable
- **GIVEN** un Textarea con isReadOnly=true
- **WHEN** el usuario navega con Tab hasta él
- **THEN** el control recibe el foco

### Requirement: Tamaños
El Textarea MUST aceptar `size` con los valores `sm`, `md` y `lg`, que ajustan el tamaño de fuente y el relleno del control. El valor por defecto MUST ser `md`.

#### Scenario: Tamaño por defecto
- **GIVEN** un Textarea sin `size`
- **WHEN** el componente se monta
- **THEN** se aplica el tamaño `md`

#### Scenario: Tamaño grande
- **GIVEN** un Textarea con size="lg"
- **WHEN** el componente se monta
- **THEN** se aplica el tamaño `lg`, con fuente y relleno mayores que en `md`

### Requirement: Alto mínimo por filas
El control MUST tener un alto inicial equivalente a `minRows` líneas de texto. Si no se indica `minRows`, MUST ser 3. El control MUST NOT encogerse por debajo de ese alto aunque el contenido sea más corto.

#### Scenario: Alto por defecto
- **GIVEN** un Textarea vacío sin `minRows`
- **WHEN** el componente se monta
- **THEN** el control muestra un alto de 3 líneas

#### Scenario: Alto mínimo personalizado
- **GIVEN** un Textarea vacío con minRows=5
- **WHEN** el componente se monta
- **THEN** el control muestra un alto de 5 líneas

### Requirement: Auto-resize hasta el máximo de filas
Con el auto-resize activo (por defecto), el alto del control MUST crecer y decrecer con el contenido, entre `minRows` y `maxRows` líneas. Al superar `maxRows`, MUST dejar de crecer y permitir desplazar el contenido. Sin `maxRows`, MUST crecer sin límite superior.

#### Scenario: Crece con el contenido
- **GIVEN** un Textarea con minRows=3 y maxRows=6
- **WHEN** el usuario escribe 5 líneas
- **THEN** el control muestra un alto de 5 líneas sin barra de desplazamiento

#### Scenario: Se detiene en el máximo
- **GIVEN** un Textarea con minRows=3 y maxRows=6
- **WHEN** el usuario escribe 10 líneas
- **THEN** el control muestra un alto de 6 líneas y el contenido restante es desplazable

#### Scenario: Decrece al borrar
- **GIVEN** un Textarea con minRows=3 y maxRows=6 que muestra 6 líneas
- **WHEN** el usuario borra el contenido hasta dejar 1 línea
- **THEN** el control vuelve a un alto de 3 líneas

#### Scenario: Valor inicial largo
- **GIVEN** un Textarea con minRows=3, maxRows=6 y un value inicial de 5 líneas
- **WHEN** el componente se monta
- **THEN** el control muestra un alto de 5 líneas

### Requirement: Desactivar el auto-resize
Cuando `disableAutosize` es `true`, el alto del control MUST permanecer fijo en `minRows` líneas independientemente del contenido, y el contenido que lo exceda MUST ser desplazable.

#### Scenario: Alto fijo con contenido largo
- **GIVEN** un Textarea con minRows=3 y disableAutosize=true
- **WHEN** el usuario escribe 10 líneas
- **THEN** el control mantiene un alto de 3 líneas y el contenido es desplazable

### Requirement: Movimiento reducido
Cuando el usuario tiene activada la preferencia `prefers-reduced-motion: reduce`, los cambios de alto del auto-resize y las transiciones de estado del control MUST aplicarse sin animación.

#### Scenario: Cambio de alto sin animación
- **GIVEN** un Textarea con auto-resize activo y la preferencia de movimiento reducido activada
- **WHEN** el contenido hace crecer el control
- **THEN** el nuevo alto se aplica de inmediato, sin transición animada

### Requirement: Navegación por teclado y foco visible
El control MUST ser alcanzable con Tab (salvo deshabilitado) y MUST mostrar un indicador de foco visible al recibirlo. Enter MUST insertar un salto de línea y no enviar el formulario contenedor.

#### Scenario: Foco con Tab
- **GIVEN** un formulario con un Textarea habilitado
- **WHEN** el usuario navega con Tab hasta el control
- **THEN** el control recibe el foco y muestra el indicador de foco

#### Scenario: Enter no envía el formulario
- **GIVEN** un Textarea enfocado dentro de un formulario
- **WHEN** el usuario pulsa Enter
- **THEN** se inserta un salto de línea y el formulario no se envía

### Requirement: Estilo basado en tokens semánticos
El Textarea MUST obtener todos sus colores de borde, fondo, texto, foco y error de tokens semánticos `--ui-*` de la librería, sin valores visuales fijos, de modo que se adapte al tema claro y oscuro.

#### Scenario: Cambio de tema
- **GIVEN** un Textarea inválido renderizado dentro de `ThemeProvider` con tema claro
- **WHEN** el tema cambia a oscuro
- **THEN** los colores de borde, fondo, texto y error del Textarea cambian a los valores del tema oscuro sin recargar la página

### Requirement: Auditoría de accesibilidad sin violaciones
El Textarea MUST pasar una auditoría axe-core sin violaciones en sus estados por defecto, deshabilitado, solo lectura, requerido e inválido con `errorMessage`.

#### Scenario: Estado inválido sin violaciones
- **GIVEN** un Textarea con label="Mensaje", isRequired=true, isInvalid=true y errorMessage="El mensaje es obligatorio"
- **WHEN** se ejecuta una auditoría axe-core
- **THEN** no se reportan violaciones

### Requirement: Identificadores de testing
El elemento raíz del Textarea MUST renderizar `data-testid="ui-textarea"` por defecto. Cuando se pasa `testId`, MUST usar ese valor en su lugar.

#### Scenario: Identificador por defecto
- **GIVEN** un Textarea sin `testId`
- **WHEN** el componente se monta
- **THEN** su raíz tiene `data-testid="ui-textarea"`

#### Scenario: Identificador personalizado
- **GIVEN** un Textarea con testId="feedback-comment-input"
- **WHEN** el componente se monta
- **THEN** su raíz tiene `data-testid="feedback-comment-input"`

### Requirement: Compatibilidad de consumo
El Textarea MUST exportarse desde el paquete público tanto en formato ESM como CJS y MUST poder usarse como componente cliente en entornos con React Server Components (directiva `"use client"`).

#### Scenario: Importación desde el paquete
- **GIVEN** una aplicación que depende de `@tatians-react-ui-lib/ui`
- **WHEN** importa `Textarea` mediante `import` (ESM) o `require` (CJS)
- **THEN** obtiene el componente y lo puede renderizar
