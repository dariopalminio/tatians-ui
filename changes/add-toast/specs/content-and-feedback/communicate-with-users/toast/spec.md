# Spec Delta

## Purpose

Informa al usuario del resultado de sus acciones con un mensaje temporal que no interrumpe su trabajo. Cubre las variantes semánticas, el cierre automático con pausa, el cierre manual y el anuncio a lectores de pantalla de un Toast individual; la cola global y el posicionamiento quedan fuera.

## ADDED Requirements

### Requirement: Variantes semánticas
El Toast MUST aceptar `variant` con los valores `success`, `error`, `warning`, `info` y `default`, y MUST aplicar a cada una su propio color. El valor por defecto MUST ser `default`.

#### Scenario: Color según la variante
- **GIVEN** cinco Toasts visibles, uno por cada valor de `variant`
- **WHEN** se muestran en el mismo tema
- **THEN** cada uno presenta el color de su variante

#### Scenario: Variante por defecto
- **GIVEN** un Toast sin `variant`
- **WHEN** se muestra
- **THEN** se presenta con la variante `default`

### Requirement: Ícono por variante
El Toast MUST mostrar un ícono por defecto distinto para cada variante, de modo que la severidad no dependa solo del color. El ícono por defecto MUST quedar oculto para las tecnologías de asistencia.

#### Scenario: Ícono de éxito
- **GIVEN** un Toast con variant="success"
- **WHEN** se muestra
- **THEN** aparece el ícono de éxito
- **AND** el ícono no forma parte del texto que anuncia el lector de pantalla

### Requirement: Ícono personalizado
Cuando el consumidor proporciona un ícono, el Toast MUST mostrarlo en lugar del ícono por defecto de la variante, sin alterar el color ni la semántica de esta.

#### Scenario: Sustituir el ícono
- **GIVEN** un Toast con variant="error" y un ícono propio
- **WHEN** se muestra
- **THEN** aparece el ícono propio y no el ícono de error por defecto
- **AND** el Toast conserva el color y el `role` de la variante `error`

### Requirement: Título y descripción opcionales
El Toast MUST mostrar `title` y `description` cuando se proporcionan. Cuando falta alguno, MUST NOT dejar en su lugar un elemento vacío.

#### Scenario: Título y descripción
- **GIVEN** un Toast con title="Cambios guardados" y description="Tu perfil está actualizado"
- **WHEN** se muestra
- **THEN** ambos textos son visibles

#### Scenario: Solo descripción
- **GIVEN** un Toast sin `title` y con description="Copiado al portapapeles"
- **WHEN** se muestra
- **THEN** se ve la descripción y no hay un elemento de título vacío

### Requirement: Visibilidad controlada
El Toast MUST mostrarse solo mientras `isVisible` es `true`, que es su valor por defecto. Cuando pasa a `false`, MUST retirarse del DOM, a más tardar al terminar la animación de salida. El Toast MUST NOT ocultarse por sí mismo: solicita el cierre con `onClose` y el consumidor decide.

#### Scenario: Oculto desde el inicio
- **GIVEN** un Toast con isVisible=false
- **WHEN** el componente se monta
- **THEN** el Toast no está en el DOM

#### Scenario: El consumidor oculta el Toast
- **GIVEN** un Toast visible
- **WHEN** `isVisible` pasa a `false` y termina la animación de salida
- **THEN** el Toast ya no está en el DOM

#### Scenario: El consumidor ignora la solicitud de cierre
- **GIVEN** un Toast visible cuyo consumidor no cambia `isVisible` al recibir `onClose`
- **WHEN** el usuario activa el botón de cerrar
- **THEN** se emite `onClose` y el Toast sigue visible

### Requirement: Cierre automático
Cuando `timeout` es mayor que 0, el Toast MUST emitir `onClose` una sola vez al acumular ese tiempo visible, en milisegundos y sin contar las pausas. El valor por defecto MUST ser 5000 para todas las variantes.

#### Scenario: Toast de éxito que se cierra solo
- **GIVEN** un Toast con variant="success", title, description y timeout=3000, cuyo consumidor lo oculta al recibir `onClose`
- **WHEN** transcurren 3000 ms sin interacción
- **THEN** se emite `onClose` una vez y el Toast desaparece

#### Scenario: Antes de cumplirse el tiempo
- **GIVEN** un Toast visible con timeout=3000
- **WHEN** han transcurrido 2900 ms
- **THEN** no se ha emitido `onClose` y el Toast sigue visible

#### Scenario: Tiempo por defecto
- **GIVEN** un Toast visible sin `timeout`
- **WHEN** transcurren 5000 ms sin interacción
- **THEN** se emite `onClose`

### Requirement: Toast persistente
Cuando `timeout` es 0, negativo o no finito, el Toast MUST NOT cerrarse automáticamente y MUST permanecer visible hasta que el consumidor lo oculte.

#### Scenario: Cierre automático desactivado
- **GIVEN** un Toast con variant="error" y timeout=0
- **WHEN** transcurre un minuto sin interacción
- **THEN** no se emite `onClose` y el Toast sigue visible

### Requirement: Ciclo de vida de la cuenta
La cuenta del cierre automático MUST empezar completa cada vez que el Toast se muestra y MUST cancelarse cuando se oculta o se desmonta. Una actualización que no cambie `timeout` ni `isVisible` MUST NOT reiniciarla. Un cambio de `timeout` con el Toast visible MUST reiniciarla con el nuevo valor.

#### Scenario: Volver a mostrar el Toast
- **GIVEN** un Toast con timeout=3000 que se ocultó a los 2000 ms
- **WHEN** el consumidor lo vuelve a mostrar
- **THEN** `onClose` se emite 3000 ms después de esta nueva aparición

#### Scenario: Cierre manual antes de tiempo
- **GIVEN** un Toast con timeout=3000 que el usuario cerró a los 1000 ms y el consumidor ocultó
- **WHEN** transcurren otros 3000 ms
- **THEN** no se emite `onClose` de nuevo

#### Scenario: Actualización del contenido
- **GIVEN** un Toast visible con timeout=3000
- **WHEN** su `description` cambia a los 2000 ms
- **THEN** `onClose` se emite a los 3000 ms de haberse mostrado

#### Scenario: Cambio de timeout
- **GIVEN** un Toast visible con timeout=3000
- **WHEN** `timeout` cambia a 5000 a los 2000 ms
- **THEN** `onClose` se emite 5000 ms después del cambio

### Requirement: Pausa por interacción
La cuenta del cierre automático MUST pausarse mientras el puntero está sobre el Toast o el foco está dentro de él. Cuando no queda ninguna de las dos condiciones, MUST continuar con el tiempo restante.

#### Scenario: Pausa con el puntero
- **GIVEN** un Toast visible con timeout=3000
- **WHEN** el usuario coloca el puntero sobre él a los 1000 ms y lo mantiene 10 segundos
- **THEN** no se emite `onClose` durante ese tiempo

#### Scenario: Reanudación con el tiempo restante
- **GIVEN** un Toast con timeout=3000 pausado con el puntero a los 1000 ms
- **WHEN** el usuario retira el puntero
- **THEN** `onClose` se emite 2000 ms después

#### Scenario: Pausa con el foco
- **GIVEN** un Toast visible con timeout=3000
- **WHEN** el foco entra en su botón de cerrar antes de cumplirse el tiempo
- **THEN** la cuenta se pausa hasta que el foco sale del Toast

#### Scenario: Puntero y foco a la vez
- **GIVEN** un Toast pausado con el puntero encima y el foco dentro
- **WHEN** el usuario retira el puntero y el foco sigue dentro
- **THEN** la cuenta continúa pausada

### Requirement: Cierre manual
El Toast MUST mostrar un botón de cerrar que emite `onClose` al activarse, con independencia de que el cierre automático esté activo.

#### Scenario: Cerrar un Toast de error persistente
- **GIVEN** un Toast con variant="error" y timeout=0, cuyo consumidor lo oculta al recibir `onClose`
- **WHEN** el usuario activa el botón de cerrar
- **THEN** se emite `onClose` una vez y el Toast desaparece

### Requirement: Botón de cerrar accesible
El botón de cerrar MUST ser un botón nativo con `aria-label="Close"`, alcanzable con Tab, activable con Enter y Espacio, y con un indicador de foco visible.

#### Scenario: Cerrar con el teclado
- **GIVEN** un Toast visible
- **WHEN** el usuario llega con Tab al botón de cerrar y pulsa Enter o Espacio
- **THEN** se emite `onClose`

#### Scenario: Nombre accesible
- **GIVEN** un Toast visible
- **WHEN** se consulta el botón de cerrar por su nombre accesible
- **THEN** se encuentra con el nombre "Close"

### Requirement: Independencia entre Toasts
Cuando hay varios Toasts en pantalla, cada uno MUST gestionar su cuenta, su pausa y su cierre sin afectar a los demás.

#### Scenario: Cerrar uno de varios
- **GIVEN** tres Toasts persistentes visibles
- **WHEN** el usuario cierra el segundo
- **THEN** el segundo desaparece y los otros dos permanecen visibles

#### Scenario: Pausar uno de varios
- **GIVEN** dos Toasts visibles con timeout=3000, mostrados a la vez y ocultados por su consumidor al recibir `onClose`
- **WHEN** el usuario mantiene el puntero sobre el primero durante 5 segundos
- **THEN** el segundo se cierra al cumplir su tiempo y el primero sigue visible

### Requirement: Anuncio según la severidad
La variante `error` MUST exponer `role="alert"` y `aria-live="assertive"`. Las demás variantes MUST exponer `role="status"` y `aria-live="polite"`. Al aparecer el Toast, su título y su descripción MUST ser anunciados por los lectores de pantalla.

#### Scenario: Error anunciado de inmediato
- **GIVEN** un Toast con variant="error" y title="No se pudo guardar"
- **WHEN** se muestra
- **THEN** expone `role="alert"` y `aria-live="assertive"`
- **AND** el lector de pantalla anuncia "No se pudo guardar"

#### Scenario: Resto de variantes sin interrumpir
- **GIVEN** un Toast con variant `success`, `warning`, `info` o `default` y con `title`
- **WHEN** se muestra
- **THEN** expone `role="status"` y `aria-live="polite"`
- **AND** el lector de pantalla anuncia el título sin interrumpir la lectura en curso

### Requirement: Aparición sin interrumpir
El Toast MUST NOT tomar el foco al aparecer ni bloquear la interacción con el resto de la página.

#### Scenario: El usuario está escribiendo
- **GIVEN** un usuario que escribe en un campo de texto
- **WHEN** aparece un Toast de cualquier variante
- **THEN** el foco permanece en el campo y el usuario puede seguir escribiendo

### Requirement: Movimiento reducido
El Toast MUST animar su entrada y su salida, salvo cuando el usuario tiene activada la preferencia `prefers-reduced-motion: reduce`; en ese caso MUST aparecer y desaparecer sin animación.

#### Scenario: Entrada y salida sin animación
- **GIVEN** un usuario con la preferencia de movimiento reducido activada
- **WHEN** un Toast se muestra y después se oculta
- **THEN** aparece y desaparece de inmediato, sin animación

### Requirement: Estilo basado en tokens semánticos
El Toast MUST obtener sus colores, espaciados, radios y sombras de tokens semánticos `--ui-*`, sin valores visuales fijos, de modo que se adapte al tema claro y al oscuro.

#### Scenario: Cambio de tema
- **GIVEN** un Toast visible dentro de `ThemeProvider` con tema claro
- **WHEN** el tema cambia a oscuro
- **THEN** los colores del Toast pasan a los del tema oscuro sin recargar la página

### Requirement: Auditoría de accesibilidad sin violaciones
El Toast MUST cumplir WCAG 2.1 AA y pasar una auditoría axe-core sin violaciones en todas sus variantes, en tema claro y en tema oscuro.

#### Scenario: Auditoría de las variantes
- **GIVEN** un Toast visible de cada variante con `title` y `description`
- **WHEN** se ejecuta la auditoría axe-core en tema claro y en tema oscuro
- **THEN** no se reportan violaciones, incluidas las de contraste

### Requirement: Identificadores de testing
El elemento raíz del Toast MUST tener `data-testid="ui-toast-{variant}"` por defecto. Cuando se pasa `testId`, MUST usar ese valor en su lugar.

#### Scenario: Identificador por defecto
- **GIVEN** un Toast con variant="success" y sin `testId`
- **WHEN** se muestra
- **THEN** su raíz tiene `data-testid="ui-toast-success"`

#### Scenario: Identificador personalizado
- **GIVEN** un Toast con testId="profile-toast-saved"
- **WHEN** se muestra
- **THEN** su raíz tiene `data-testid="profile-toast-saved"`

### Requirement: Compatibilidad de consumo
El Toast y sus tipos MUST exportarse desde el paquete público en formato ESM y CJS, y el componente MUST poder usarse como componente cliente en entornos con React Server Components (directiva `"use client"`).

#### Scenario: Importación desde el paquete
- **GIVEN** una aplicación que depende de `@tatians-react-ui-lib/ui`
- **WHEN** importa `Toast` mediante `import` (ESM) o `require` (CJS)
- **THEN** obtiene el componente y lo puede renderizar
