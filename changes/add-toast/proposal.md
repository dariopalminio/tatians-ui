# Proposal

## Why

La librería solo ofrece `Alert` para dar feedback: un mensaje en línea que permanece hasta que alguien lo cierra y que siempre se anuncia con `role="alert"`. No hay forma de informar del resultado de una acción con un mensaje temporal, así que cada consumidor resuelve a mano la temporización, la pausa al interactuar y el anuncio a lectores de pantalla. Un `Toast` base cubre ese hueco (FR-038; origen: STORY-036) y es el requisito previo de la futura orquestación global.

## What Changes

- Nuevo componente público `Toast` en `@tatians-react-ui-lib/ui`, con sus tipos exportados.
- Variantes semánticas `success`, `error`, `warning`, `info` y `default` (por defecto), cada una con su color e ícono; el ícono se puede sustituir.
- Contenido opcional: `title` y `description`.
- Visibilidad controlada por el consumidor con `isVisible` y `onClose`.
- Cierre automático con `timeout` en milisegundos, desactivable para Toasts persistentes. La cuenta se pausa con hover o foco dentro del Toast y se reanuda al salir.
- Cierre manual con un botón accesible por teclado y con `aria-label`.
- Anuncio accesible según la severidad: `role="alert"` y `aria-live="assertive"` en `error`; `role="status"` y `aria-live="polite"` en el resto.
- Animaciones de entrada y salida que se desactivan con `prefers-reduced-motion`.
- `data-testid` por defecto `ui-toast-{variant}`, sustituible con `testId`.
- Página de demo, stories y escenarios E2E del componente.

No hay cambios incompatibles: es un componente aditivo y `Alert` no se modifica.

**Fuera de alcance** (historias futuras):

- Provider, cola y API imperativa (`toast.success(...)`, `useToast`).
- Posicionamiento configurable del contenedor y apilado con límites.
- Botón de acción o deshacer dentro del Toast.
- Barra de progreso del timeout y agrupación de varios Toasts.

### Supuestos registrados

La historia no fija estos puntos. Se adoptan para cerrar el comportamiento observable y pueden revisarse:

1. **Visibilidad controlada.** Al vencer el tiempo o pulsar cerrar, el Toast emite `onClose` y el consumidor lo oculta con `isVisible=false`. Si el consumidor ignora `onClose`, el Toast sigue visible. `isVisible` vale `true` por defecto, como en `Alert`.
2. **`timeout` por defecto: 5000 ms**, igual para todas las variantes, incluida `error`. Con `timeout=0` se desactiva el cierre automático; no se añade una prop aparte para ello. Un valor negativo o no finito también lo desactiva.
3. **Reanudación con el tiempo restante.** Al terminar la pausa, la cuenta sigue donde estaba y no vuelve a empezar. Si hay hover y foco a la vez, se reanuda cuando terminan ambos.
4. **`warning` se anuncia como `status`/`polite`.** La historia reserva `alert`/`assertive` para `error`.
5. **Botón de cerrar siempre presente**, con `aria-label="Close"`, el mismo texto que usa `Alert`. No se incluye una prop para traducirlo.
6. **Varios Toasts a la vez.** El criterio "el resto de Toasts apilados permanecen visibles" se cumple porque cada instancia es independiente. Quien los coloca en pantalla es el consumidor (en la demo, la propia página).
7. **Foco.** El Toast no toma el foco al aparecer ni lo reubica al cerrarse.

### Punto a resolver en el plan

Algunos lectores de pantalla no anuncian una región `role="status"` que se inserta en el DOM ya con su contenido. El diseño debe decidir cómo garantizar el anuncio de las variantes `polite` y comprobarlo; `role` y `aria-live` por sí solos no lo aseguran.

## Capabilities

### New Capabilities

- `content-and-feedback/communicate-with-users/toast`: notificación temporal no bloqueante con variantes semánticas, cierre automático con pausa, cierre manual y anuncio accesible según la severidad.

### Modified Capabilities

- Ninguna.

## Impact

- **Código nuevo**: `packages/ui/src/components/Toast/` (componente, tipos, CSS BEM, tests con Vitest y axe, stories).
- **API pública**: `packages/ui/src/index.ts` exporta `Toast` y sus tipos.
- **Tokens**: existen tokens semánticos de estado y de `Alert` en tema claro y oscuro. El plan decidirá si bastan o si hacen falta tokens propios del Toast.
- **Demo**: `ToastDemo.tsx`, `ToastPage.tsx`, ruta `/toast` en `App.tsx` y entrada en `apps/react-demo/src/layout/DemoSidebar.tsx` (la historia lo llama `SidebarDemo.tsx`).
- **Especificación viva y E2E**: `specs/features/content-and-feedback/communicate-with-users/toast.feature`, con sus pasos y Page Object en `apps/react-demo/tests/e2e/`.
- **Dependencias**: ninguna nueva en runtime.
- **Artefactos previos**: `changes/STORY-036-toast-notificaciones-temporales/` contiene un diseño y casos de prueba anteriores a esta especificación. Sirven como referencia, pero no incluyen la sustitución del ícono.
