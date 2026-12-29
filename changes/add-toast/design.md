# Design

## Context

La motivación y el alcance están en `proposal.md`; los requisitos, en `specs/content-and-feedback/communicate-with-users/toast/spec.md`. Lo que condiciona el diseño es el estado actual del repositorio:

- `Alert` (`packages/ui/src/components/Alert/`) es el precedente de estructura y API, pero no tiene temporización ni animación de salida: devuelve `null` en cuanto `isVisible` es `false`.
- `Tooltip` es el único componente con animación de salida. Duplica en JavaScript la duración del CSS (150 ms), así que con movimiento reducido el elemento sigue 150 ms en pantalla. El Toast no puede copiar ese patrón: la spec exige que desaparezca de inmediato.
- La librería no tiene un mecanismo de anuncio que reutilizar. `Spinner`, por ejemplo, inserta su región `status` ya completa, que es el caso problemático descrito en `proposal.md`.
- El paquete publicado no conserva `"use client"`. El código fuente lo declara, pero tsup lo elimina al empaquetar, y con la condición `react-server` de Node el paquete ni siquiera carga (`Named export 'cloneElement' not found`).
- En desarrollo, la demo importa la librería desde `packages/ui/src`; en build y en CI, desde `dist`.

## Goals / Non-Goals

**Goals:**

- Que el mensaje se anuncie en todas las variantes, sin que el lector de pantalla lea también el botón de cerrar.
- Una sola fuente para la duración de las animaciones: el CSS.
- Que la pausa y la cuenta no dejen estado residual entre una aparición y la siguiente.

**Non-Goals:**

- Fijar posición, `z-index` o portal. El Toast se renderiza donde lo coloca el consumidor.
- Animar la salida si el consumidor desmonta el componente (`{show && <Toast />}`). Para verla debe usar `isVisible`.
- Añadir una plantilla del Toast a `packages/cli`. La demo, por tanto, no incluye la sección `npx tatians-ui add …` que tienen otras páginas.
- Corregir `Alert` o `Tooltip`.

## Decisions

### 1. Dos piezas: presencia y superficie

`Toast` decide si hay algo en el DOM. `ToastSurface`, interna, contiene la cuenta, la pausa, el anuncio y el marcado, y solo existe mientras el Toast está en el DOM.

```
Toast ── useToastPresence(isVisible) ──► null
                                     └─► ToastSurface ── useToastTimer(...)
```

**Por qué:** la cuenta, la pausa y el anuncio pertenecen a una sola aparición. Al desmontar la superficie, su estado desaparece con ella, sin tener que reiniciarlo ni depender de que el navegador avise de que el puntero salió.

Ese aviso no está garantizado. Medido en Chromium 148:

- Al retirar de golpe un elemento con el puntero encima, no se emite `pointerleave`. Un estado de pausa guardado en `Toast` podría dejar la siguiente aparición en pausa para siempre.
- Al cerrar este Toast, sí se emite antes de retirarlo, también con movimiento reducido. Por eso el problema no se reproduce hoy en el navegador: la separación lo previene si cambia la forma de retirar el Toast o si otro navegador se comporta distinto. Lo cubre un test unitario, que simula la falta del evento.

**Alternativa descartada:** un solo componente que reinicia el estado al volver a mostrarse. Obliga a reiniciar a mano cada dato, y uno olvidado pasaría a la siguiente aparición. Además, si el Toast reaparece durante la salida con el puntero encima, recuperar la pausa dependería de que llegue otro `pointerenter`. En Chromium 148 llega, pero el diseño no necesita contar con ello.

Archivos en `packages/ui/src/components/Toast/`: `Toast.tsx`, `ToastIcon.tsx` (interno), `useToastPresence.ts`, `useToastTimer.ts`, `types.ts`, `Toast.css`, `index.ts`, stories y tests.

### 2. API pública

```ts
export type ToastVariant = "success" | "error" | "warning" | "info" | "default";

export interface ToastProps {
  variant?: ToastVariant;   // "default"
  title?: string;
  description?: string;
  icon?: ReactNode;         // sustituye al ícono de la variante
  isVisible?: boolean;      // true
  onClose?: () => void;
  timeout?: number;         // ms; 5000. 0, negativo o no finito: sin cierre automático
  className?: string;
  testId?: string;          // "ui-toast-{variant}"
}
```

- Se exportan `Toast`, `ToastProps` y `ToastVariant`. `ToastSurface`, `ToastIcon` y los hooks son internos.
- Un `variant` inválido en ejecución se trata como `default`, con `console.warn` en desarrollo, como en el resto de la librería.
- `icon` nulo o ausente muestra el ícono por defecto, para que la severidad nunca dependa solo del color.
- Un `title` o `description` vacío equivale a no pasarlo.
- El botón recibe `data-testid="{testId}-close"`, igual que las partes de `NumberInput` y `Textarea`. El `CloseIcon` interno recibe un `testId` derivado para no repetir `close-icon` en cada Toast.

### 3. El `role` va en la región del mensaje, no en la raíz

```html
<div class="ui-toast ui-toast--success" data-testid="ui-toast-success">
  <span class="ui-toast__icon">…</span>
  <div class="ui-toast__message" role="status" aria-live="polite">
    <div class="ui-toast__text">
      <div class="ui-toast__title">Cambios guardados</div>
      <div class="ui-toast__description">Tu perfil está actualizado</div>
    </div>
  </div>
  <button type="button" class="ui-toast__close" aria-label="Close">…</button>
</div>
```

**Por qué:** `status` y `alert` son atómicos, así que se lee todo lo que contienen. Con el `role` en la raíz, cada aviso incluiría el botón "Close" y el nombre accesible de un ícono personalizado. Aquí solo se anuncian el título y la descripción, que es lo que pide la spec. axe-core no reporta violaciones en ninguna de las dos estructuras, dentro o fuera de un landmark.

**Consecuencia para las pruebas:** `role` y `aria-live` se comprueban con `getByRole("status")` o `getByRole("alert")` dentro del Toast, no como atributos de la raíz.

**Alternativa descartada:** `role` en la raíz, como `Alert`. Es más simple, pero el anuncio incluye los controles.

### 4. Anuncio de las variantes `polite`: exponer el texto después que la región

Resuelve el punto que `proposal.md` deja abierto. Una región `status` que se inserta ya con su texto puede no anunciarse, porque el lector reacciona a los cambios de una región que ya conoce.

1. En el primer render, el texto se ve, pero su contenedor lleva `aria-hidden="true"`. Para el lector, la región existe y está vacía.
2. A los 100 ms, el contenedor se sustituye por otro igual sin `aria-hidden`, cambiando su `key`. Es una inserción real de nodos dentro de una región ya registrada.

El texto es idéntico en ambos pasos, así que no hay parpadeo, cambio de tamaño ni retraso visual. Título y descripción son `string`, de modo que sustituir el nodo no pierde estado.

- **`error` expone el texto desde el primer render.** Insertar un `role="alert"` con contenido sí dispara el anuncio, y un error no debe esperar.
- **Al ocultarse, el texto vuelve a `aria-hidden`** en todas las variantes. Si el Toast reaparece durante la salida, se anuncia de nuevo.

| Alternativa | Motivo para descartarla |
|---|---|
| Solo `role` y `aria-live` | Es el problema descrito. |
| Región permanente y vacía mientras `isVisible` es `false` | La spec exige que el Toast no esté en el DOM. Tampoco cubre los Toasts que se montan ya visibles. |
| Segunda región, visualmente oculta, con una copia del texto | Duplica el mensaje al navegar con el lector y en las consultas por texto. |
| Insertar el texto con retraso | El Toast aparecería vacío y luego cambiaría de tamaño. |

Que un lector de pantalla hable no se puede comprobar de forma automática. Los tests verifican el mecanismo; el resultado requiere la prueba manual descrita en *Verificación*.

### 5. Cuenta con tiempo restante en `useToastTimer`

El hook guarda el tiempo restante y programa un único `setTimeout` mientras el Toast está visible y sin pausa. Al pausar, cancela el temporizador y descuenta lo transcurrido.

- **Reinicio:** solo cuando cambian `isVisible` o `timeout`. `onClose` se lee de una referencia actualizada, de modo que una función nueva en cada render no reinicia la cuenta.
- **Una sola emisión:** al vencer, el tiempo restante queda anulado. Si el consumidor ignora `onClose`, entrar y salir con el puntero no vuelve a emitirlo.
- **Reloj:** `performance.now()`, que no se altera si cambia la hora del sistema. Vitest y el reloj de Playwright lo simulan junto con `setTimeout`.
- **Límite de `setTimeout`:** un retardo mayor que 2³¹−1 ms se ejecuta al instante. El hook recorta `timeout` a ese máximo (unos 24 días) para que un valor enorme no cierre el Toast nada más mostrarse.

**Pausa:** dos condiciones independientes, puntero encima y foco dentro; la cuenta sigue cuando no queda ninguna.

- Puntero: `onPointerEnter` y `onPointerLeave`. Con eventos de ratón, un toque en pantalla táctil dejaría el Toast en pausa hasta tocar otra parte.
- Foco: `onFocus` y `onBlur` en la raíz, sin contar los movimientos entre elementos del propio Toast.

**Alternativa descartada:** medir el tiempo con una animación CSS y `animation-play-state`. Con movimiento reducido no habría animación y el Toast no se cerraría.

### 6. La salida termina cuando lo indica el navegador

Al pasar `isVisible` a `false`, la raíz recibe `ui-toast--exiting`. `useToastPresence` busca en `element.getAnimations()` la animación `ui-toast-out`:

- **Si existe**, espera a su promesa `finished` y retira el Toast, también si la animación se cancela.
- **Si no existe**, lo retira en el mismo efecto. Es el caso del movimiento reducido, de un contenedor con `display: none` y de happy-dom.

Comprobado en Chromium: tras añadir la clase devuelve la animación de salida, y con `prefers-reduced-motion: reduce` devuelve una lista vacía. Se filtra por nombre para que una animación infinita añadida con `className` no retenga el Toast en el DOM.

Durante la salida, el Toast no acepta interacción: `pointer-events: none` en CSS y el botón ignora la activación si `isVisible` es `false`. Así un doble clic no emite `onClose` dos veces.

| Alternativa | Motivo para descartarla |
|---|---|
| Duración fija en JavaScript, como `Tooltip` | Duplica el valor del CSS y retrasa la salida con movimiento reducido. |
| Evento `animationend` | No llega si no hay animación, y el Toast quedaría en el DOM. |

### 7. Colores: reutilizar los tokens de `Alert`

No se crean tokens nuevos. `Toast.css` asigna los existentes a propiedades privadas por variante (`--_toast-*`), como hace `Alert.css`:

| Uso | Token | Contraste mínimo medido | Exigido |
|---|---|---|---|
| Fondo | `--ui-alert-{color}-flat-bg` | – | – |
| Borde | `--ui-alert-{color}-border` | Decorativo | – |
| Ícono | `--ui-alert-{color}-fg` | 3,92:1 (`warning`, claro) | 3:1 |
| Título, descripción y botón | `--ui-fg-default` | 12,13:1 (`default`, oscuro) | 4,5:1 |
| Anillo de foco | `--ui-border-focus` | 3,88:1 (`default`, oscuro) | 3:1 |

`info` usa el color `primary` de `Alert` y `error` usa `danger`; el resto coincide en nombre.

- **El texto no usa el color de la variante, como hace `Alert`.** En tema claro no alcanza 4,5:1 en `warning` (3,92:1) ni en `success` (4,44:1).
- **La descripción no usa `--ui-fg-muted` ni opacidad.** En `info` baja de 4,5:1. La jerarquía se marca con tamaño y peso.
- **Fondo `flat` y no `faded`.** En tema oscuro, `faded` de `default` es el mismo color que el fondo de la página.
- **Hover del botón:** `--ui-bg-surface-hover`. `Alert` usa un `rgb()` fijo, que la spec no permite aquí.

**Alternativa descartada:** tokens `--ui-toast-*` propios. Serían 15 valores repetidos en tres bloques de tema, idénticos a los actuales. Si más adelante divergen, solo cambia la asignación en `Toast.css`.

### 8. Íconos dentro del componente

`ToastIcon` contiene los cinco SVG, con `aria-hidden="true"`. `success`, `error`, `warning` e `info` repiten los trazos de `Alert`; `default` usa una campana, porque `Alert` usa el mismo ícono para `default` y `primary`, y la spec pide uno distinto por variante.

El contenedor de un ícono personalizado no lleva `aria-hidden`: ocultarlo es decisión de quien lo aporta, y podría contener un elemento enfocable.

**Alternativa descartada:** extraer los íconos de `Alert` a `icons/`. Obliga a modificar `Alert`, que queda fuera de este cambio, y amplía la API pública.

### 9. Conservar `"use client"` en el paquete

Se añade `banner: { js: '"use client";' }` a `packages/ui/tsup.config.ts`. En una compilación de prueba, la directiva queda en la primera línea de `index.js` y de `index.cjs`.

**Por qué en este cambio:** la spec exige que el Toast se use como componente cliente con React Server Components, y declarar la directiva en `Toast/index.ts` no basta porque el build la elimina.

**Alcance:** afecta a todo el paquete, no solo al Toast. Todos los exports pasan a ser referencias de cliente al importarlos desde un Server Component. No rompe usos existentes, porque hoy esa importación falla. Una limitación permanece: `themeScript` tampoco podrá leerse como texto desde un Server Component; necesitaría una entrada propia del paquete, fuera de este cambio.

**Alternativa descartada:** publicar el Toast en una entrada separada (`/toast`). La spec pide exportarlo desde el paquete público, y la librería tiene un único punto de entrada.

### 10. Verificación

| Nivel | Qué cubre |
|---|---|
| Vitest (`useToastTimer`) | Vencimiento, tiempo restante, reinicios, `onClose` cambiante, emisión única, valores que desactivan el cierre y límite de `setTimeout`, con temporizadores simulados. |
| Vitest (`Toast`) | Variantes, ícono, textos opcionales, `testId`, `role`, los dos pasos del anuncio, pausa combinada, independencia, reaparición tras cerrar con el puntero encima, doble clic y axe. La espera de la salida se prueba simulando `getAnimations`. |
| E2E | Lo que depende del navegador: cierre automático, pausa con puntero y foco, cierre con teclado, foco que no se mueve, movimiento reducido, cambio de tema y contraste. |
| Build | `import` y `require` de `Toast` desde `dist`, y la directiva en la primera línea de ambos archivos. |
| Manual | Anuncio real de una variante `polite` y de `error`: NVDA con Chrome y con Firefox, y VoiceOver con Safari. |

**E2E.** El feature es `specs/features/content-and-feedback/communicate-with-users/toast.feature`, con `toast.steps.ts` en la carpeta equivalente de `step_definitions/` y `pages/ToastPage.ts`.

- **Etiquetas:** `@toast @content-and-feedback @communicate-with-users` en el Feature y un único nivel de ejecución por escenario E2E o `@manual`. El cierre automático de `success` es `@smoke`.
- **Tiempo:** los escenarios con espera usan el reloj de Playwright (`page.clock`), instalado antes de navegar y detenido antes de mostrar el Toast. Evita esperas reales de 3 a 10 segundos y resultados inestables cerca del vencimiento. Es su primer uso en esta suite.
- **Contraste:** la mayoría de las auditorías de la suite desactivan la regla `color-contrast`. Aquí se mantiene activa, con el análisis limitado a los Toasts de la galería, en ambos temas y con las animaciones terminadas; una opacidad intermedia daría falsos fallos.
- **Prueba manual:** es el escenario `@manual` de `toast.feature`, que los perfiles de Cucumber excluyen. El resultado se registra en el cambio. Una combinación sin probar se declara pendiente, no aprobada.

**Demo.** Los Toasts se colocan en el flujo de la página, sin contenedor fijo, para que no tapen otros controles. `/toast` ofrece:

- una galería con las cinco variantes, persistentes y con su `testId` por defecto;
- un Toast con ícono propio;
- un botón que muestra un Toast `success` con `timeout={3000}`;
- tres Toasts persistentes que se cierran por separado;
- un campo de texto que muestra un Toast al pulsar Enter, para comprobar que el foco no se mueve.

## Risks / Trade-offs

- **[El anuncio depende de cada combinación de navegador y lector]** → El mecanismo no usa nada específico de un lector y se comprueba a mano. Si alguna combinación falla, el retardo de 100 ms es una constante y puede ajustarse.
- **[Un Toast `polite` visible al cargar la página puede no anunciarse]** → Algunos lectores ignoran esos cambios mientras leen la página. El uso previsto es mostrarlo tras una acción.
- **[La directiva `"use client"` afecta a todo el paquete]** → Va en un commit propio, revertible por separado. Se comprueban el build de la demo y el de Storybook, que podrían avisar de que ignoran la directiva al empaquetar.
- **[Cambiar los colores de `Alert` cambia también los del Toast]** → Es intencionado mientras compartan significado. El escenario E2E de contraste detecta una regresión.
- **[Trazos de íconos repetidos entre `Alert` y `Toast`]** → Son cuatro SVG estáticos. Unificarlos es un refactor posterior que toca ambos componentes.
- **[Dos Toasts de la misma variante comparten `data-testid`]** → Ocurre con el valor por defecto que fija la spec. El JSDoc de `testId` indica que se pase uno propio cuando haya varios.

## Migration Plan

Es un componente aditivo y no requiere migración. El orden importa por la demo: si importa un `Toast` que aún no existe, falla la aplicación entera y no solo su página.

1. Tipos y un `Toast` exportado que no renderiza nada.
2. Demo, ruta, entrada en `DemoSidebar.tsx`, feature, pasos y Page Object. Los escenarios fallan en su aserción, no por infraestructura.
3. Comportamiento, estilos y stories, con sus tests unitarios antes que el código.
4. Directiva en el build, en un commit separado.
5. Prueba con lectores de pantalla y entrada en `CHANGELOG.md`. Corresponde a una versión MINOR.

**Rollback:** revertir los commits del componente. El de la directiva puede mantenerse o revertirse por separado.
