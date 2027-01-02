# Design

## Context

La motivación y el alcance están en `proposal.md`; los requisitos, en `specs/actions-and-dialogs/trigger-actions/dropdown/spec.md`. Lo que condiciona el diseño es el estado actual del repositorio:

- `Button` no reenvía `ref`, pero sí pasa el resto de sus props al `<button>`. El diseño de STORY-039, que clonaba el trigger con una ref, no funcionaría con él.
- `Modal` escucha Escape en `document` y detiene la propagación de los clics dentro del diálogo. Un Dropdown que escuche en `document` como lo hace `Select` cerraría también el `Modal` con Escape y no se enteraría de esos clics.
- `DESIGN.md` reserva `--ui-bg-surface-raised` para menús y popovers, y expresa el estado deshabilitado con opacidad, no con color.
- El paquete ya conserva `"use client"` mediante el `banner` de `tsup.config.ts`. No hay que tocar el build.

Las decisiones 3 a 7 se probaron con un prototipo desechable que usaba el `Button` y el `Modal` reales, en Chromium, Firefox y WebKit (Playwright 1.60), con React montado en un `<div>` y en `document`, como hace Next.js. Salvo que se indique, el resultado fue el mismo en todos los casos.

## Goals / Non-Goals

**Goals:**

- Que el foco nunca se pierda ni se robe: un solo lugar decide adónde va en cada cierre.
- Que clic, Enter y Espacio sigan el mismo camino, para que una acción no pueda ejecutarse dos veces.
- Que el ítem resaltado cumpla WCAG AA en ambos temas sin tokens nuevos.

**Non-Goals:**

- Modificar `Button`, `Modal` o `Select`.
- Extraer una base común con `Select` o `Tooltip`. Comparten poco más que el posicionamiento CSS.
- Limitar la altura del panel o darle scroll propio.
- Que el foco siga al puntero. El ítem bajo el puntero se resalta, pero el foco no se mueve, igual que en `Select`.
- Añadir una plantilla del Dropdown a `packages/cli`.

## Decisions

### 1. Estructura

```html
<div class="ui-dropdown" data-testid="ui-dropdown">
  <button id="T" aria-haspopup="menu" aria-expanded="true">Acciones</button>
  <div role="menu" aria-labelledby="T" tabindex="-1"
       class="ui-dropdown__menu ui-dropdown__menu--bottom-start" data-testid="ui-dropdown-menu">
    <div role="menuitem" tabindex="-1" class="ui-dropdown__item" data-testid="ui-dropdown-item">
      <span class="ui-dropdown__item-icon" aria-hidden="true">…</span>
      <span class="ui-dropdown__item-label">Editar</span>
    </div>
    <div role="menuitem" aria-disabled="true" class="ui-dropdown__item ui-dropdown__item--disabled">…</div>
  </div>
</div>
```

- **El panel solo existe mientras está abierto.** Así un menú cerrado no se expone a las tecnologías de asistencia, y el foco inicial y el listener de clics viven y mueren con él. Por eso no hay animación de salida: el panel aparece con un fundido de 150 ms y desaparece al instante.
- **Los ítems son `<div>`, no `<button>`.** Un `<button>` genera su propio clic con Enter y Espacio, que habría que anular para no ejecutar la acción dos veces.
- **Un ítem deshabilitado no lleva `tabindex`**, de modo que no puede recibir el foco.
- **Los ítems se leen del DOM** al navegar, con `[role="menuitem"]:not([aria-disabled="true"])`. El orden es siempre el visible, también con ítems condicionales o agrupados en componentes del consumidor. La alternativa, registrarlos en el contexto, obliga a mantener ese orden a mano.

Archivos en `packages/ui/src/components/Dropdown/`, con un archivo por parte como en `Modal`: `Dropdown.tsx` (raíz y composición), `DropdownTrigger.tsx`, `DropdownMenu.tsx`, `DropdownItem.tsx`, `DropdownContext.ts`, `typeahead.ts`, `types.ts`, `Dropdown.css`, `index.ts`, stories y tests.

### 2. API pública

```ts
export type DropdownPlacement = "bottom-start" | "bottom-end" | "top-start" | "top-end";
export type DropdownItemColor = "default" | "danger";

export interface DropdownProps {
  children: ReactNode;
  placement?: DropdownPlacement; // "bottom-start"
  className?: string;
  testId?: string;               // "ui-dropdown"
}
export interface DropdownTriggerProps {
  children: ReactElement;        // un único <Button> o <button>
}
export interface DropdownMenuProps {
  children: ReactNode;
  className?: string;
}
export interface DropdownItemProps {
  children: ReactNode;           // la etiqueta
  startIcon?: ReactNode;
  color?: DropdownItemColor;     // "default"
  isDisabled?: boolean;          // false
  onAction?: () => void;
  className?: string;
  testId?: string;               // "{testId de la raíz}-item"
}
```

- Se exportan `Dropdown`, las cuatro interfaces y los dos tipos. `Dropdown.Trigger`, `Dropdown.Menu` y `Dropdown.Item` son propiedades de la función, como en `Tooltip`.
- **La etiqueta del ítem es `children`**, como en el ejemplo de la historia. El typeahead toma el texto de `.ui-dropdown__item-label` con `textContent`, así que admite etiquetas con marcado y excluye el ícono. Con una prop `label: string`, el ejemplo de la historia no compilaría.
- **El trigger se clona** para añadirle `id`, `aria-haspopup`, `aria-expanded`, `onClick` y `onKeyDown`. Conserva su propio `id` y sus manejadores, que se ejecutan antes. Recibe `type="button"` si no define otro: dentro de un formulario, un `Button` sin `type` lo enviaría.
- La raíz localiza el trigger con `[aria-haspopup="menu"]` para devolverle el foco, sin depender de una ref.
- Un valor inválido de `placement` o `color` en ejecución se trata como el valor por defecto, con `console.warn` en desarrollo. Una parte usada fuera de `<Dropdown>` lanza un error, como en `Tooltip`.

### 3. El foco se gestiona sin `focus-trap-react`

Al abrirse, un efecto del panel enfoca el primer ítem accionable o, si no hay, el propio panel. Al activar un ítem, el orden es fijo: **devolver el foco al trigger, cerrar y, por último, invocar la acción.**

**Por qué ese orden:** lo que haga la acción con el foco ocurre después y prevalece, sin comprobar nada. Además, un `Modal` abierto por la acción encuentra el foco en el trigger y se lo devuelve al cerrarse.

| Situación | Sin focus-trap | Con `focus-trap-react` |
|---|---|---|
| Tab con el menú abierto | Pasa al campo siguiente | Vuelve al trigger ✗ |
| Clic en un campo de texto | El campo conserva el foco | El trigger se lo quita ✗ |
| Cerrar el `Modal` que abrió un ítem | El foco vuelve al trigger | El foco se pierde en `<body>` ✗ |

La segunda columna se midió en Chromium con `allowOutsideClick`. Otras opciones corregirían el clic, pero retener Tab es el propósito de la librería, y la spec pide lo contrario.

### 4. Un único manejador de teclado, en el panel

| Tecla | Efecto |
|---|---|
| Flechas, Inicio, Fin | Mueven el foco entre los ítems accionables |
| Enter, Espacio | `click()` sobre el ítem enfocado; se ignoran si la tecla se mantiene pulsada |
| Escape | Detiene la propagación, devuelve el foco y cierra |
| Tab | Enfoca el trigger y cierra; el navegador avanza desde ahí |
| Mayús+Tab | Enfoca el trigger, cierra y anula el avance |
| Un carácter sin Ctrl, Alt ni Meta | Typeahead (decisión 6) |

- **Activación única:** el teclado dispara el mismo `onClick` que el ratón y los lectores de pantalla. El ítem deshabilitado lo ignora.
- **Tecla mantenida:** sin esa guarda, dejar pulsado Enter en el trigger abriría el menú y ejecutaría su primer ítem. El trigger tiene la misma guarda por el caso inverso: al activar un ítem recibe el foco, y las repeticiones de la tecla volverían a abrir el menú.
- **Escape dentro de un `Modal`:** la pulsación no llega a `document`, así que cierra solo el menú. La siguiente cierra el diálogo.
- **Tab dentro de un `Modal`:** si el trigger es el último elemento enfocable, el `Modal` ya ha llevado el foco al primero. El panel lo detecta con `defaultPrevented` y se limita a cerrar.

### 5. El ratón

- **Clic fuera:** mientras el panel está abierto, escucha `click` en `document` en fase de captura. Si tras el clic el foco está en `<body>` o sigue dentro del Dropdown, lo devuelve al trigger sin desplazar la página; si está en otro elemento, no lo toca. La captura es necesaria porque `ModalContent` detiene la propagación.
- **Clic dentro:** con el menú abierto, la raíz anula el efecto de `mousedown` sobre el foco, que se queda donde estaba. Así el teclado sigue funcionando tras pulsar un ítem deshabilitado. Sin esto, en WebKit, pulsar el trigger y soltar sobre el panel dejaba el foco en `<body>` y Escape ya no cerraba.

**Diferencia entre navegadores:** WebKit no enfoca los botones al pulsarlos. Un clic en un botón externo lo activa, pero el foco vuelve al trigger en lugar de quedarse en el botón. Es lo que pide la spec para un elemento que no recibe el foco.

### 6. Typeahead como función pura

`typeahead.ts` recibe las etiquetas, el índice actual y el texto buscado, y devuelve el índice que coincide.

- El panel guarda en una ref el texto y el momento de la última tecla. Si ha pasado un segundo o más, empieza de nuevo. No usa temporizadores, así que no hay nada que limpiar.
- **Una sola letra, o la misma repetida,** busca desde el ítem siguiente al actual. **Varias letras distintas** buscan desde el actual, incluido: al teclear "ed", la "d" no debe saltarse "Editar" si la "e" ya lo encontró.

### 7. Resaltado con un tinte del color del texto

El ítem bajo el puntero y el ítem con el foco usan `color-mix(in srgb, currentColor 8%, transparent)` como fondo. El que tiene el foco añade un contorno interior de 2 px en `--ui-border-focus`, con `:focus` y no `:focus-visible`, para que se vea también al abrir con el ratón.

| | Exigido | Tinte del 8 %, claro / oscuro | `--ui-bg-surface-hover`, claro / oscuro |
|---|---|---|---|
| Etiqueta destructiva | 4.5:1 | 4.66 / 5.27 | 4.70 / 4.49 ✗ |
| Etiqueta normal | 4.5:1 | 14.05 / 9.53 | 14.63 / 8.94 |
| Contorno de foco, ítem normal | 3:1 | 4.43 / 3.05 | 4.62 / 2.86 ✗ |

**Por qué:** resuelve el contraste pendiente del proposal y el del contorno, que tampoco llegaba, con una sola regla para ambos colores. `Button` ya usa `color-mix` del mismo modo en su apariencia transparente. El 8 % es casi el máximo: con un 10 %, el contorno baja a 2.87:1 en tema oscuro.

**Alternativas descartadas:** un token nuevo para el ítem destructivo, repetido en tres bloques de tema, no arreglaría el contorno. Cambiar `--ui-status-error` afectaría a los mensajes de error de los formularios.

El resto sale de tokens existentes: `--ui-bg-surface-raised`, `--ui-border-default`, `--ui-shadow-md`, `--ui-radius-*`, `--ui-space-*`, `--ui-z-index-dropdown`, `--ui-fg-default` y `--ui-status-error`. El ítem deshabilitado usa `opacity: 0.5`, como `Button`.

**Posición:** la raíz es `position: relative; display: inline-flex` y el panel es absoluto, con una clase por `placement`, separado del trigger por `--ui-space-xs` y al menos tan ancho como él.

### 8. Sin `aria-controls`

El patrón de botón de menú de la WAI-ARIA lo considera opcional y la spec no lo pide. Junto a `aria-haspopup`, axe lo deja siempre como «pendiente de revisión», lo que ensuciaría la auditoría.

### 9. Verificación

No hay migración: la capacidad es nueva y no existe un `spec.md` ni un `.feature` anterior. El feature es `specs/features/actions-and-dialogs/trigger-actions/dropdown.feature`, con las etiquetas `@actions-and-dialogs @trigger-actions @dropdown`.

| Nivel | Suite | Comando |
|---|---|---|
| E2E | Cucumber, `apps/react-demo` (demo en `:5173`) | `pnpm test:e2e:single ../../specs/features/actions-and-dialogs/trigger-actions/dropdown.feature` |
| `@unit` | Vitest, `Dropdown.test.tsx` | `cd packages/ui && pnpm vitest run src/components/Dropdown/Dropdown.test.tsx` |
| `@build` | Vitest, `tests/package/package-exports.build.ts` | `pnpm build` y después `pnpm --filter "@tatians-react-ui-lib/ui" test:build` |

El feature se ejecuta también con `E2E_BROWSER=firefox` y `E2E_BROWSER=webkit`, porque la gestión del foco es lo que más varía entre navegadores y los PR solo prueban Chromium.

**Nivel de cada escenario** (40 E2E, 6 `@unit`, 2 `@build`)

| Escenario | Nivel | `testId` en la demo |
|---|---|---|
| Clicking the trigger opens the menu | E2E `@smoke` | `dropdown-basic` |
| Enter and Space open the menu from the trigger | E2E `@sanity` | `dropdown-basic` |
| Clicking the trigger of an open menu closes it | E2E `@sanity` | `dropdown-basic` |
| A disabled trigger does not open the menu | E2E `@regression` | `dropdown-disabled` |
| Opening the menu focuses its first item | E2E `@sanity` | `dropdown-basic` |
| Opening the menu skips a disabled first item | E2E `@regression` | `dropdown-edges` |
| A menu without available items takes the focus itself | E2E `@regression` | `dropdown-unavailable` |
| Clicking an item runs its action and closes the menu | E2E `@smoke` | `dropdown-basic` |
| Enter and Space run the action of the focused item once | E2E `@sanity` | `dropdown-basic` |
| An action that opens a dialog leaves the focus in it | E2E `@sanity` | `dropdown-confirm` |
| A disabled item looks dimmed and is exposed as disabled | E2E `@sanity` | `dropdown-basic` |
| Clicking a disabled item does nothing | E2E `@sanity` | `dropdown-basic` |
| A disabled item ignores Enter and Space | `@unit` | – |
| The keyboard still works after clicking a disabled item | E2E `@sanity` | `dropdown-basic` |
| Escape closes the menu without running any action | E2E `@sanity` | `dropdown-basic` |
| Escape closes the menu but not the dialog around it | E2E `@sanity` | `dropdown-in-dialog` |
| Clicking on an empty area closes the menu | E2E `@sanity` | `dropdown-basic` |
| Clicking on a text field closes the menu and keeps the focus in the field | E2E `@sanity` | `dropdown-basic` |
| Opening a second dropdown closes the first one | E2E `@sanity` | `dropdown-basic`, `dropdown-more` |
| Tab closes the menu and moves on to the next element | E2E `@sanity` | `dropdown-basic` |
| Shift and Tab close the menu and go back to the trigger | E2E `@sanity` | `dropdown-basic` |
| A destructive item after a disabled one is reached and run from the keyboard | E2E `@smoke` | `dropdown-basic` |
| The up arrow goes back over a disabled item | E2E `@regression` | `dropdown-basic` |
| The arrow keys wrap around at both ends of the menu | E2E `@regression` | `dropdown-basic` |
| Home and End reach the first and the last available item | E2E `@regression` | `dropdown-edges` |
| Repeating a letter goes through the items that start with it | E2E `@sanity` | `dropdown-typeahead` |
| Typing a letter skips the disabled items | E2E `@regression` | `dropdown-more` |
| Typing a letter without matches leaves the focus where it was | E2E `@regression` | `dropdown-basic` |
| Typing several letters finds the item that starts with them | E2E `@sanity` | `dropdown-typeahead` |
| A pause while typing starts a new search | `@unit` | – |
| An item shows its icon before its label | E2E `@sanity` | `dropdown-icons` |
| The icon of an item is not part of its name | E2E `@sanity` | `dropdown-icons` |
| A destructive item has its own color | E2E `@sanity` | `dropdown-basic` |
| An item without a color is shown as default | `@unit` | – |
| The focused item stands out from the rest | E2E `@sanity` | `dropdown-basic` |
| The panel opens on the requested side of the trigger | E2E `@sanity` | `dropdown-placement-{placement}` |
| A dropdown without a placement opens below its trigger | E2E `@regression` | `dropdown-basic` |
| Opening the menu does not move the content below it | E2E `@sanity` | `dropdown-basic` |
| An open dropdown is exposed as a menu | E2E `@sanity` | `dropdown-basic` |
| A closed dropdown exposes only its trigger | E2E `@sanity` | `dropdown-basic` |
| The menu opens and closes at once with reduced motion | E2E `@regression` | `dropdown-basic` |
| The menu takes the colors of the dark theme when the theme changes | E2E `@regression` | `dropdown-icons` |
| The dropdown has no accessibility violations in either theme | E2E `@regression` | `dropdown-icons` |
| A dropdown has default identifiers | `@unit` | – |
| A dropdown uses the identifier given by its consumer | `@unit` | – |
| A dropdown item uses its own identifier | `@unit` | – |
| An invalid dropdown option does not compile | `@build` | – |
| The published package offers the dropdown as a client component | `@build` | – |

Los `@unit` cubren identificadores, un valor por defecto, la pausa de un segundo, con tiempo simulado, y una pulsación que el usuario no puede provocar, porque un ítem deshabilitado nunca tiene el foco. Vitest añade, sin escenario propio, la función de typeahead, la tecla mantenida, los valores inválidos, el `onClick` y el `type` del trigger, una parte fuera de `<Dropdown>` y una auditoría axe del marcado.

**Demo.** `/dropdown`, con su entrada en el grupo Actions de `DemoSidebar.tsx`. Cada ejemplo muestra las acciones que se han ejecutado, para comprobar que fue una y solo una.

| Ejemplo | Contenido |
|---|---|
| `dropdown-basic` | "Editar", "Duplicar" deshabilitado y "Eliminar" destructivo. Le siguen un campo de texto "Nota" y, justo debajo, un párrafo |
| `dropdown-more` | "Editar", "Duplicar" deshabilitado y "Descargar" |
| `dropdown-edges` | Cuatro ítems, el primero y el último deshabilitados |
| `dropdown-unavailable` | Todos los ítems deshabilitados |
| `dropdown-disabled` | Trigger deshabilitado |
| `dropdown-typeahead` | "Editar", "Duplicar", "Eliminar" y "Exportar" |
| `dropdown-icons` | Un ítem normal, uno con ícono, uno deshabilitado y uno destructivo |
| `dropdown-confirm` | "Eliminar" abre un `Modal` de confirmación |
| `dropdown-in-dialog` | Un Dropdown dentro de un `Modal` |
| `dropdown-placement-{placement}` | Uno por cada valor de `placement` |

**E2E.** Los pasos van en `dropdown.steps.ts`, en la carpeta equivalente de `step_definitions/`, y las consultas en `pages/DropdownPage.ts`. Se reutilizan `I use the {word} theme` y `the user prefers reduced motion`. `I press Escape` pertenece a `ModalPage` y no sirve aquí. Detalles comprobados en el prototipo:

- **Ítem deshabilitado:** Playwright espera indefinidamente para pulsar un elemento con `aria-disabled`. Hace falta `force: true`.
- **Auditoría:** el menú se abre con el teclado. Con el puntero encima, el `Button` primario da 3.28:1 en tema oscuro, un defecto suyo anterior a este cambio. También se espera al final del fundido y se comprueba que axe midió todas las etiquetas accionables.
- **Cambio de tema con el menú abierto:** se emula la preferencia del sistema con `emulateMedia`, que la demo sigue mientras no haya un tema guardado. Pulsar el selector de tema cerraría el menú por ser un clic fuera.
- **Lector de pantalla:** se consulta `ariaSnapshot()`, como en el Badge.

**Tipos.** `typeErrorsOfBadge` se generaliza para compilar en memoria cualquier JSX y sirve a los dos componentes.

**Regresión visual.** Se añade a `apps/storybook/e2e/stories.ts` la story que muestra todos los tipos de ítem, con el menú abierto.

## Risks / Trade-offs

- **[Un contenedor con `overflow` recorta el panel, por ejemplo una tabla con scroll propio o un `Modal` con `scrollBehavior="inside"`]** → Fuera de alcance en la spec. El JSDoc lo advierte y sugiere otro `placement`. Evitarlo exigiría un portal, que dentro de un `Modal` quedaría fuera de su retención de foco.
- **[Espacio activa el ítem también en mitad de una búsqueda]** → Es lo que dice la spec. Con etiquetas como "Exportar PDF" y "Exportar CSV", teclear el espacio ejecuta la primera. Si resulta molesto, se cambia en la spec.
- **[Una acción que elimina su propia fila elimina también el trigger y el foco se pierde]** → Lo resuelve el consumidor, que sabe adónde llevarlo. Se documenta en el JSDoc.
- **[Un trigger que no reenvía sus props no abre el menú]** → El tipo admite un único elemento y el JSDoc pide un `Button` o un `<button>`.
- **[El margen de contraste es estrecho: 4.66:1 y 3.05:1]** → El escenario de auditoría vigila el texto en ambos temas. El contorno no lo mide axe: si cambia `--ui-border-focus` o `--ui-bg-surface-raised`, hay que recalcularlo.
- **[Desde un Server Component no se puede acceder a `Dropdown.Item`]** → Ya ocurre con `Tooltip.Content`. `onAction` es una función, así que quien usa el Dropdown ya necesita un componente cliente.

## Migration Plan

Es un componente aditivo y no requiere migración. El orden importa por la demo: si importa un `Dropdown` que aún no existe, falla la aplicación entera y no solo su página.

1. Tipos y un `Dropdown` exportado que renderiza el trigger sin comportamiento.
2. Demo, ruta, entrada en `DemoSidebar.tsx`, feature, pasos y Page Object. Los escenarios fallan en su aserción, no por infraestructura.
3. Comportamiento por partes, con sus tests unitarios antes que el código: apertura y foco, activación, cierres, navegación y typeahead.
4. Estilos y stories.
5. Tests `@build`, referencias de la regresión visual con `pnpm test:visual:update` (necesita Docker) y entrada en `CHANGELOG.md`. Corresponde a una versión MINOR.

**Rollback:** revertir los commits del componente.
