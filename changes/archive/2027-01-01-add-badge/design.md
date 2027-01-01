# Design

## Context

La motivación y el alcance están en `proposal.md`; los requisitos, en `specs/content-and-feedback/communicate-with-users/badge/spec.md`. Lo que condiciona el diseño es el estado actual del repositorio:

- No hay ningún componente que superponga un elemento a otro dentro del flujo, ni una utilidad para texto visualmente oculto.
- Los tokens `--ui-alert-*` no alcanzan el contraste exigido en varias combinaciones (medidas en `proposal.md`), y su `secondary` es un gris casi igual a `default`. En el resto de la librería, `secondary` es turquesa (`--ui-action-secondary: #2BCBD4`), un valor suelto sin escala en `primitives.css`.
- Los tokens de color se declaran en tres bloques: tema claro, `[data-theme="dark"]` y el respaldo `prefers-color-scheme: dark`.
- El paquete ya conserva `"use client"` mediante el `banner` de `tsup.config.ts`. No hay que tocar el build.
- Los pasos E2E de cambio de tema existen, pero pertenecen a `ToastPage`.

Las mediciones de este documento se hicieron en Chromium 148 con un prototipo del marcado y los estilos.

## Goals / Non-Goals

**Goals:**

- Que la descripción accesible llegue al lector de pantalla sin roles ni atributos que ARIA no admite.
- Que los 18 pares de `color` y `variant` cumplan WCAG AA en ambos temas, y que el punto se distinga del fondo de la página.
- Que un texto largo no tape al hijo.

**Non-Goals:**

- Modificar `Alert`, sus tokens o `--ui-action-secondary`.
- Enlazar automáticamente la descripción con el hijo (decisión 4).
- Ajustar la posición a hijos circulares. El indicador se ancla a la esquina del rectángulo que ocupa el hijo.
- Añadir una plantilla del Badge a `packages/cli`.

## Decisions

### 1. Estructura

```html
<span class="ui-badge" data-testid="ui-badge">
  <!-- hijo -->
  <span class="ui-badge__indicator ui-badge__indicator--danger ui-badge__indicator--solid
               ui-badge__indicator--circle ui-badge__indicator--top-right"
        data-testid="ui-badge-indicator">
    <span aria-hidden="true">5</span>
    <span class="ui-badge__description">5 notificaciones</span>
  </span>
</span>
```

- **Solo usa `<span>`**, para que el Badge sea válido dentro de un `<button>` o un enlace.
- **El hijo ocupa siempre la primera posición** y el indicador es un hermano condicional. React conserva así el hijo, su estado y su foco cuando el indicador aparece o desaparece.
- **Con `isInvisible`, el indicador no se renderiza.** Un solo mecanismo cumple las dos exigencias de la spec: que no se vea y que no esté expuesto a tecnologías de asistencia. Ocultarlo con CSS solo aportaría algo si hubiera animación, que está fuera de alcance.
- **Sin hijo**, no se aplica la clase de posición y el indicador queda en el flujo.

Archivos en `packages/ui/src/components/Badge/`: `Badge.tsx`, `types.ts`, `Badge.css`, `index.ts`, stories y tests. No hace falta ningún hook.

### 2. API pública

```ts
export type BadgeColor = "default" | "primary" | "secondary" | "success" | "warning" | "danger";
export type BadgeVariant = "solid" | "flat" | "faded";
export type BadgePlacement = "top-right" | "top-left" | "bottom-right" | "bottom-left";
export type BadgeShape = "circle" | "rectangle";

export interface BadgeProps {
  children?: ReactNode;
  content?: number | string;
  isDot?: boolean;            // false
  maxCount?: number;          // 99
  color?: BadgeColor;         // "default"
  variant?: BadgeVariant;     // "solid"
  placement?: BadgePlacement; // "top-right"
  shape?: BadgeShape;         // "circle"
  isInvisible?: boolean;      // false
  ariaLabel?: string;
  className?: string;
  testId?: string;            // "ui-badge"
}
```

- Se exportan `Badge`, `BadgeProps` y los cuatro tipos de opciones.
- **`ariaLabel`** es la descripción accesible. Sigue el nombre que usan `Spinner`, `Checkbox` y `Switch`.
- **Tope:** se aplica a números y a textos que cumplen `/^\d+$/`. El resto se muestra tal cual.
- Un `content` vacío (`""`) equivale a no pasarlo. El `0` sí se muestra.
- Un valor inválido de `color`, `variant`, `placement` o `shape` en ejecución se trata como el valor por defecto, con `console.warn` en desarrollo, como en el resto de la librería.
- El indicador recibe `data-testid="{testId}-indicator"`, igual que las partes de otros componentes.

### 3. La descripción es texto oculto a la vista, no `aria-label`

Cuando hay `ariaLabel`, el contenido visible lleva `aria-hidden="true"` y la descripción se añade como texto visualmente oculto. Sin `ariaLabel`, el contador se expone con su propio texto, y el punto lleva `aria-hidden="true"`.

**Por qué:** es texto corriente, así que no depende de roles y entra en el nombre del botón que lo contenga. En el árbol de accesibilidad medido aparece "5 notificaciones" una vez, sin el "5" suelto.

| Alternativa | Motivo para descartarla |
|---|---|
| `aria-label` en un `<span>` sin rol (diseño de STORY-037) | ARIA no lo permite. Chromium lo ignora y expone "5"; axe lo marca para revisión (`aria-prohibited-attr`). |
| `role="img"` con `aria-label` | Válido, pero el lector añade "imagen" a un contador. |
| `role="status"` | Anunciaría los cambios del contador, que está fuera de alcance. |

### 4. Para que se lea con Tab, el Badge va dentro del botón

Un Badge que envuelve un botón deja la descripción fuera del nombre de este. Se encuentra al recorrer la página con el lector, pero no al llegar al botón con Tab. Si el Badge va dentro, su texto forma parte del nombre:

| Composición | Nombre medido del botón |
|---|---|
| `<Badge><button aria-label="Notificaciones">…</button></Badge>` | "Notificaciones" |
| `<button><Badge ariaLabel="5 sin leer"><AlertIcon aria-label="Notificaciones" /></Badge></button>` | "Notificaciones 5 sin leer" |
| Igual que la anterior, con `aria-label` en el botón | "Notificaciones" (el `aria-label` sustituye al contenido) |

El JSDoc, la demo y una story muestran la segunda forma como la recomendada para botones y enlaces. Quien envuelva el botón por fuera debe incluir el conteo en el nombre del botón.

**Alternativa descartada:** clonar al hijo para añadirle `aria-describedby`. Solo funciona si el hijo es un único elemento que reenvía ese atributo, podría sobrescribir el que ya tenga y fallaría sin avisar.

### 5. El indicador se ancla a la esquina y crece hacia fuera

La raíz es `position: relative; display: inline-flex`. El indicador se coloca con `left: calc(100% - var(--ui-space-sm))` y `bottom: calc(100% - var(--ui-space-sm))`, o sus equivalentes en las otras esquinas.

**Por qué:** solapa siempre 8 × 8 px del hijo, sea "5", "99+" o "Nuevo", y el desplazamiento sale de un token, como pide la spec. Con un dígito se ve casi igual que un indicador centrado en la esquina.

**Alternativa descartada:** centrarlo con `translate(50%, -50%)`. Cuanto más largo es el texto, más tapa al hijo.

- **Clics:** `pointer-events: none` en el indicador. Comprobado: un clic en la zona solapada activa el botón una vez.
- **Apilado:** `isolation: isolate` en la raíz y `z-index: 1` en el indicador. Queda por encima de un hijo posicionado sin competir con la topbar ni con los overlays.
- **Tamaños:** 20 px de alto para el contador y 12 px para el punto, calculados con `--ui-space-*`. El texto usa `--ui-font-size-xs`. `circle` usa `--ui-radius-full` y `rectangle`, `--ui-radius-sm`; el punto siempre usa `--ui-radius-full`.

### 6. Tokens de color propios

Se añaden cinco tokens por color, `--ui-badge-{color}-{solid-bg|solid-fg|flat-bg|faded-bg|fg}`, en los tres bloques de tema. `Badge.css` los asigna a propiedades privadas (`--_badge-*`), como hace `Alert.css`.

`secondary` necesita tonos que no existen, así que se añade a `primitives.css` la escala `--ui-palette-teal-*`, con el 500 igual al turquesa actual: 50 `#effcfd`, 100 `#d3f6f8`, 300 `#7fe3e9`, 400 `#55d8e0`, 500 `#2bcbd4`, 800 `#0f5a60`, 900 `#0c464b` y 950 `#062b2e`.

**Tema claro**

| Color | `solid-bg` / `solid-fg` | `flat-bg` | `faded-bg` | `fg` |
|---|---|---|---|---|
| `default` | neutral-500 / blanco | neutral-100 | neutral-50 | neutral-700 |
| `primary` | brand-500 / blanco | brand-100 | brand-50 | brand-700 |
| `secondary` | teal-500 / neutral-900 | teal-100 | teal-50 | teal-800 |
| `success` | success-700 / blanco | success-100 | success-50 | success-800 |
| `warning` | warning-500 / neutral-900 | warning-100 | warning-50 | warning-800 |
| `danger` | error-600 / blanco | error-100 | error-50 | error-700 |

**Tema oscuro**

| Color | `solid-bg` / `solid-fg` | `flat-bg` | `faded-bg` | `fg` |
|---|---|---|---|---|
| `default` | neutral-400 / neutral-950 | neutral-700 | neutral-800 | neutral-200 |
| Los demás | tono 400 / neutral-950 | tono 900 | tono 950 | tono 300 |

**Contraste mínimo medido del texto** (se exige 4,5:1)

| Tema | `solid` | `flat` | `faded` |
|---|---|---|---|
| Claro | 4,87:1 (`success`) | 5,72:1 (`warning`) | 5,99:1 (`warning`) |
| Oscuro | 5,63:1 (`primary`) | 5,50:1 (`danger`) | 7,56:1 (`danger`) |

`faded` se distingue de `flat` por un fondo más tenue y un borde de color `fg`.

**Alternativa descartada:** reutilizar los tokens de `Alert`, como hace el Toast. El Toast lo resolvió poniendo el texto en `--ui-fg-default`, pero aquí el texto va sobre el propio color, y `secondary` seguiría sin distinguirse de `default`.

### 7. El punto lleva siempre un borde de color `fg`

El punto no tiene texto que lo haga reconocible, así que debe alcanzar 3:1 frente a la página (WCAG 1.4.11). En tema claro, los fondos sólidos de `warning` y `secondary` no llegan a 2,1:1 sobre la página. El color `fg`, en cambio, da al menos 5,75:1 en todos los casos, sobre las superficies `--ui-bg-surface` y `--ui-bg-surface-raised` de ambos temas.

El punto tiene borde `fg` en las tres variantes, con relleno `solid-bg` en `solid`, `fg` en `flat` y `faded-bg` en `faded`.

### 8. Verificación

No hay migración: la capacidad es nueva y no existe un `spec.md` ni un `.feature` anterior. El feature es `specs/features/content-and-feedback/communicate-with-users/badge.feature`, con las etiquetas `@content-and-feedback @communicate-with-users @badge`.

| Nivel | Suite | Comando |
|---|---|---|
| E2E | Cucumber, `apps/react-demo` (demo en `:5173`) | `pnpm test:e2e:single ../../specs/features/content-and-feedback/communicate-with-users/badge.feature` |
| `@unit` | Vitest, `Badge.test.tsx` | `cd packages/ui && pnpm vitest run src/components/Badge/Badge.test.tsx` |
| `@build` | Vitest, `tests/package/package-exports.build.ts` | `pnpm build` y después `pnpm --filter "@tatians-react-ui-lib/ui" test:build` |

**Nivel de cada escenario** (22 E2E, 9 `@unit`, 2 `@build`)

| Escenario | Nivel | `testId` en la demo |
|---|---|---|
| A counter sits on the top right corner of its icon by default | E2E `@smoke` | `badge-icon` |
| The indicator shows its color on the requested corner | E2E `@sanity` | `badge-corner-{placement}` |
| A badge shows a short text as it is | E2E `@sanity` | `badge-text` |
| A badge shows a count of zero | E2E `@sanity` | `badge-zero` |
| A badge with nothing to show leaves only its child | E2E `@sanity` | `badge-empty` |
| A count above the limit is shown with a plus sign | E2E `@sanity` | `badge-max-count` |
| A count equal to the limit is shown in full | `@unit` | – |
| A badge without a limit of its own counts up to 99 | `@unit` | – |
| The count limit does not change a badge text | `@unit` | – |
| A dot badge shows no number | E2E `@sanity` | `badge-dot` |
| A dot badge ignores its content | `@unit` | – |
| Each badge color is different from the others | E2E `@sanity` | `badge-gallery` |
| A badge without a color is shown as default | `@unit` | – |
| Each badge variant has its own look | E2E `@sanity` | `badge-gallery` |
| A badge without a variant is shown as solid | `@unit` | – |
| Each badge shape has its own corners | E2E `@sanity` | `badge-circle`, `badge-rectangle` |
| A badge without a shape is shown as a circle | `@unit` | – |
| A dot badge stays round with a rectangle shape | E2E `@regression` | `badge-dot-rectangle` |
| Hiding the indicator keeps the child as it was | E2E `@sanity` | `badge-inbox` |
| A hidden indicator is not exposed to assistive technologies | E2E `@regression` | `badge-inbox` |
| A badge without a child stands on its own | E2E `@sanity` | `badge-standalone` |
| A screen reader gets the description instead of the number | E2E `@sanity` | `badge-inbox` |
| A counter without a description is read as it is shown | E2E `@regression` | `badge-max-count` |
| A screen reader gets the status of a dot | E2E `@sanity` | `badge-status` |
| A dot without a description is decorative | E2E `@regression` | `badge-dot` |
| Clicking on the indicator activates the button under it | E2E `@sanity` | `badge-button` |
| The badge adds no stop to the keyboard navigation | E2E `@sanity` | `badge-button` |
| The badges take the colors of the dark theme when the theme changes | E2E `@regression` | `badge-gallery` |
| The badges have no accessibility violations in either theme | E2E `@regression` | `badge-gallery` |
| A badge has a default identifier | `@unit` | – |
| A badge uses the identifier given by its consumer | `@unit` | – |
| An invalid badge option does not compile | `@build` | – |
| The published package offers the badge as a client component | `@build` | – |

Los nueve `@unit` comprueban valores por defecto, límites y props, que no necesitan navegador. Vitest añade, sin escenario propio, los valores inválidos en ejecución, el `content` vacío y una auditoría axe del marcado.

**E2E.** Los pasos van en `badge.steps.ts`, en la carpeta equivalente de `step_definitions/`, y las consultas en `pages/BadgePage.ts`.

- **Lector de pantalla:** se consulta el árbol de accesibilidad de Chromium con `ariaSnapshot()`. Comprueba lo que recibe la tecnología de asistencia, sin depender del marcado.
- **Contraste:** los contadores de la galería muestran "12" y no un dígito. Con un solo carácter, axe deja un contraste insuficiente como «incompleto» en lugar de violación, y el test pasaría. Como en el Toast, también se comprueba que axe midió los 18.
- **Cambio de tema:** el paso `I use the {word} theme` sirve para cualquier página. `useTheme` pasa de `ToastPage` a `DemoPage`, y `toast.steps.ts` lo toma de ahí, sin cambiar el texto del paso ni `toast.feature`. La alternativa era duplicarlo, y Cucumber lo rechazaría por ambiguo.

**Tipos.** El test compila en memoria, con la API de TypeScript en modo strict, un consumidor que importa el paquete publicado: un caso válido sin errores y uno inválido por cada prop, con el error en esa prop. Probado con `Toast`, tarda cerca de un segundo. La alternativa, `@ts-expect-error` en un test unitario, no verifica nada: Vitest no comprueba tipos y el CI no ejecuta `type-check`.

**Demo.** `/badge` agrupa los ejemplos de la tabla en secciones: contador, posiciones, tope, punto, galería de colores y variantes, formas, ocultar y uso con botones. Detalles que necesitan los escenarios:

- **`badge-inbox`** envuelve un botón "Marcar como leído" que, al activarse, pone `isInvisible` en su propio Badge. Así el foco ya está en el hijo cuando el indicador desaparece. Su `ariaLabel` es "5 notificaciones".
- **`badge-button`** envuelve un botón que muestra cuántas veces se activó, seguido de otro botón.
- **`badge-status`** es un punto con `ariaLabel="En línea"` y forma parte de la galería auditada.
- El ícono de notificaciones es `AlertIcon`, que ya es una campana.

## Risks / Trade-offs

- **[El indicador sobresale del hijo y puede invadir al elemento vecino o quedar recortado por un contenedor con `overflow: hidden`]** → Es propio de un indicador superpuesto. El JSDoc indica que el consumidor reserve espacio cuando el texto sea largo.
- **[Un Badge sobre un hijo de su mismo color se confunde con él]** → Por ejemplo, `primary` sobre un botón `primary`. El contorno de separación (`showOutline`) está fuera de alcance; mientras tanto, se elige otro color.
- **[Un botón con `aria-label` silencia el Badge que contiene]** → Documentado en el JSDoc y en la demo con la composición recomendada.
- **[30 tokens nuevos repetidos en tres bloques de tema]** → Es la convención actual. El escenario de contraste cubre los temas claro y oscuro; el bloque de respaldo debe copiar al oscuro y se revisa a mano.
- **[Mover `useTheme` toca la suite del Toast]** → Se ejecuta `toast.feature` completo antes y después del cambio.

## Migration Plan

Es un componente aditivo y no requiere migración. El orden importa por la demo: si importa un `Badge` que aún no existe, falla la aplicación entera y no solo su página.

1. Trasladar `useTheme` a `DemoPage`, con `toast.feature` en verde.
2. Tipos y un `Badge` exportado que solo renderiza a su hijo.
3. Demo, ruta, entrada en el grupo Feedback de `DemoSidebar.tsx`, feature, pasos y Page Object. Los escenarios fallan en su aserción, no por infraestructura.
4. Escala turquesa y tokens del Badge.
5. Comportamiento, estilos y stories, con sus tests unitarios antes que el código.
6. Tests `@build` y entrada en `CHANGELOG.md`. Corresponde a una versión MINOR.

**Rollback:** revertir los commits del componente. El traslado de `useTheme` puede mantenerse.
