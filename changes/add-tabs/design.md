# Design

## Context

La motivación y el alcance están en `proposal.md`; los requisitos, en `specs/layout-and-navigation/navigate-between-views/tabs/spec.md`. Lo que condiciona el diseño es el estado actual del repositorio:

- El paquete se publica entero como código cliente mediante el `banner` de `tsup.config.ts`. No hay que tocar el build, pero un Server Component no puede leer propiedades como `Tabs.Tab`.
- `Badge` ya tiene tonos con contraste suficiente para los seis colores en ambos temas. Los tokens de color se declaran en tres bloques: tema claro, `[data-theme="dark"]` y el respaldo `prefers-color-scheme: dark`.
- `DESIGN.md` admite dos colores de texto sobre superficies neutras, `--ui-fg-default` y `--ui-fg-muted`, y expresa el estado deshabilitado con opacidad.
- No hay ninguna utilidad para saber si un elemento contiene algo enfocable.

Las decisiones 3 a 7 se probaron con un prototipo desechable que usaba los tokens reales, en Chromium 148, Firefox 150 y WebKit 26.4, con React 18 en `StrictMode`. Salvo que se indique, el resultado fue el mismo en los tres.

## Goals / Non-Goals

**Goals:**

- Que ratón, teclado y código sigan un único camino para seleccionar, de modo que cada cambio se notifique una vez.
- Que la lista siempre sea alcanzable con Tab mientras tenga una pestaña disponible.
- Que las partes funcionen también envueltas en componentes del consumidor y desde un Server Component.
- Que las 24 combinaciones de `color` y `variant` cumplan WCAG AA, incluidos los elementos gráficos, que axe no mide.

**Non-Goals:**

- Modificar los tokens `--ui-action-*` o `--ui-badge-*`.
- Invertir las flechas en idiomas de derecha a izquierda.
- Elegir otra pestaña si la seleccionada desaparece. Se trata como una clave desconocida: queda sin selección.
- Unificar las copias de utilidades de `Badge`, `Textarea` y `ThemeProvider`.
- Añadir una plantilla de Tabs a `packages/cli`.

## Decisions

### 1. Cuatro componentes con nombre propio

```tsx
<Tabs defaultSelectedKey="summary" onSelectionChange={track}>
  <TabList aria-label="Información del producto">
    <Tab tabKey="summary">Resumen</Tab>
    <Tab tabKey="reviews" isDisabled>Reseñas</Tab>
  </TabList>
  <TabPanel tabKey="summary">…</TabPanel>
  <TabPanel tabKey="reviews">…</TabPanel>
</Tabs>
```

Se exportan `Tabs`, `TabList`, `Tab` y `TabPanel`, como ya hacen `Modal` y `Card`. Así se pueden usar desde un Server Component si no se pasa `onSelectionChange`, que es una función.

| Alternativa | Motivo para descartarla |
|---|---|
| `Tabs.Tab` y `Tabs.Panel` (diseño de STORY-033) | Un Server Component no puede acceder a esas propiedades. |
| Sin `TabList`: `Tabs` separa las pestañas de los paneles mirando el tipo de sus hijos | Falla si el consumidor envuelve una pestaña en su propio componente, y desde un Server Component el tipo de los hijos puede no coincidir. |

`TabList` es la parte que la historia no nombra. Además da un lugar evidente al nombre accesible.

### 2. API pública

```ts
export type TabsVariant = "underlined" | "solid" | "bordered" | "light";
export type TabsSize = "sm" | "md" | "lg";
export type TabsColor = "default" | "primary" | "secondary" | "success" | "warning" | "danger";
export type TabsOrientation = "horizontal" | "vertical";

export interface TabsProps {
  children: ReactNode;
  selectedKey?: string;
  defaultSelectedKey?: string;
  onSelectionChange?: (key: string) => void;
  variant?: TabsVariant;         // "underlined"
  size?: TabsSize;               // "md"
  color?: TabsColor;             // "primary"
  orientation?: TabsOrientation; // "horizontal"
  className?: string;
  testId?: string;               // "ui-tabs"
}
export interface TabListProps {
  children: ReactNode;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
}
export interface TabProps {
  tabKey: string;
  children: ReactNode;
  isDisabled?: boolean;          // false
  className?: string;
  testId?: string;               // "{testId de la raíz}-tab"
}
export interface TabPanelProps {
  tabKey: string;
  children: ReactNode;
  className?: string;
  testId?: string;               // "{testId de la raíz}-panel"
}
```

- Se exportan los cuatro componentes, sus interfaces y los cuatro tipos de opciones.
- **La clave se llama `tabKey`.** React no entrega `key` al componente, e `id` se confundiría con el atributo del DOM, que genera la librería.
- **Una `defaultSelectedKey` desconocida** se comporta como una `selectedKey` desconocida: no hay selección ni panel visible.
- Un valor inválido de `variant`, `size`, `color` u `orientation` en ejecución se trata como el valor por defecto, con `console.warn` en desarrollo. Una parte usada fuera de `<Tabs>` lanza un error, como en `Dropdown`.
- `Dropdown/resolveOption.ts` pasa a `packages/ui/src/utils/`, porque Tabs también lo necesita. En `Dropdown` solo cambian dos imports.

Archivos en `packages/ui/src/components/Tabs/`, uno por parte: `Tabs.tsx`, `TabList.tsx`, `Tab.tsx`, `TabPanel.tsx`, `TabsContext.ts`, `types.ts`, `Tabs.css`, `index.ts`, stories y tests.

### 3. Estructura y vínculos

```html
<div class="ui-tabs ui-tabs--horizontal" data-testid="ui-tabs">
  <div role="tablist" aria-orientation="horizontal" aria-label="…" data-testid="ui-tabs-list">
    <button type="button" role="tab" id="U-tab-summary" aria-controls="U-panel-summary"
            aria-selected="true" tabindex="0" data-testid="ui-tabs-tab">Resumen</button>
    <button type="button" role="tab" … aria-selected="false" aria-disabled="true" tabindex="-1">Reseñas</button>
  </div>
  <div role="tabpanel" id="U-panel-summary" aria-labelledby="U-tab-summary" tabindex="0"
       data-testid="ui-tabs-panel">…</div>
  <div role="tabpanel" … hidden>…</div>
</div>
```

- **Cada pestaña es un `<button>`.** Enter y Espacio llegan como un clic, sin código propio. Como lleva un `tabindex` explícito, recibe el foco al pulsarla también en WebKit, así que las flechas funcionan tras un clic.
- **Los identificadores combinan `useId` con la clave codificada** (`encodeURIComponent`). Dos Tabs con las mismas claves no se mezclan, y una clave con espacios no rompe `aria-controls`, que es una lista separada por espacios.
- **Los paneles ocultos siguen montados con `hidden`.** Conservan su estado y salen del árbol de accesibilidad y de la navegación con Tab. En el prototipo conservaron también el texto escrito y la posición de scroll.

### 4. Selección

- `Tabs` guarda la clave y ofrece una única función para seleccionar. Si la clave es la ya seleccionada, no hace nada. Si no, actualiza el estado, solo en modo no controlado, y llama a `onSelectionChange`.
- **El foco no selecciona por sí mismo.** Solo lo hacen el clic y las teclas. Si seleccionara, llegar con Tab a una lista cuya pestaña seleccionada está deshabilitada cambiaría la selección, y la spec lo prohíbe.
- **En modo controlado con la clave fija**, las flechas mueven el foco y notifican, pero la selección no cambia. El requisito de selección controlada prevalece sobre el de las flechas.
- **Una pestaña deshabilitada** ignora el clic y anula el efecto de `mousedown` sobre el foco, que se queda donde estaba. Sin esto, el foco pasaba a la pestaña deshabilitada.

**Pestaña inicial y parada de tabulación.** Las dos dependen de cuál es la primera pestaña disponible, y `Tabs` no conoce las pestañas al renderizar. Un efecto de layout en la raíz las lee del DOM con `[role="tab"]:not([aria-disabled="true"])` antes de que el navegador pinte:

1. Sin selección inicial, selecciona la primera disponible.
2. Sitúa la parada (`tabindex="0"`) en la seleccionada o, si está deshabilitada o no existe, en la primera disponible. Las demás llevan `tabindex="-1"`.

El efecto solo lee las pestañas de su propia lista. Una búsqueda en toda la raíz incluiría las de otro Tabs situado en un panel, y podría elegir una de ellas si todas las propias están deshabilitadas o si la lista va después de los paneles.

Cada `Tab` avisa a la raíz al montarse, desmontarse o cambiar `isDisabled`, y el efecto se repite. Cubre también una pestaña que cambia por su propio estado, sin que se renderice el resto.

**Alternativa descartada:** registrar las pestañas en el contexto. Obliga a mantener a mano su orden cuando hay pestañas condicionales. `Dropdown` ya lee el orden del DOM por el mismo motivo.

### 5. Teclado

Un único manejador en `TabList`:

| Tecla | Efecto |
|---|---|
| Izquierda y Derecha (horizontal), Arriba y Abajo (vertical) | Foco y selección a la pestaña disponible anterior o siguiente, con vuelta |
| Inicio, Fin | Foco y selección a la primera o a la última disponible |
| Cualquiera de ellas con Ctrl, Alt, Mayús o Meta | Nada: Alt+Izquierda sigue siendo «página anterior» |
| Las demás | Su efecto normal |

Al mover el foco se usa `focus({ focusVisible: true })` y el anillo se dibuja con `:focus-visible`. Sin esa opción, WebKit no mostraba el anillo al usar las flechas después de un clic, y la spec lo exige. TypeScript 5.9 no la declara, así que necesita un tipo propio.

**Alternativa descartada:** dibujar el anillo con `:focus`, como `Dropdown`. Aparecería en cada clic con el ratón.

`jsx-a11y/interactive-supports-focus` rechaza un manejador en un `role="tablist"` sin `tabindex`. Se desactiva solo en esa línea, con su motivo: el foco está en las pestañas, y un `tabindex` en la lista añadiría otra parada.

### 6. El panel solo es una parada si no contiene otra

El panel visible lleva `tabindex="0"` si no contiene ningún elemento alcanzable con Tab, y `tabindex="-1"` si lo contiene. Lo decide al mostrarse y, mientras es visible, un `MutationObserver` lo recalcula cuando cambia su contenido. El criterio es propio: elementos enfocables que no estén deshabilitados, ni ocultos, ni con `tabindex` negativo.

**Por qué `-1` y no quitar el atributo:** si el panel tiene el foco y su contenido llega más tarde, por ejemplo un formulario tras un «Cargando», quitarlo perdía el foco en los tres navegadores. Con `-1` lo conserva y el siguiente Tab va al contenido.

| Alternativa | Motivo para descartarla |
|---|---|
| `tabindex="0"` siempre | Tab iría al panel y no a su primer campo, contra la spec. |
| Calcularlo solo al renderizar el panel | No detecta un cambio de estado dentro del contenido. |
| Importar `tabbable` | Es una dependencia transitiva de `focus-trap-react`; usarla directamente añadiría una dependencia en runtime. |

### 7. Apariencia

**La variante cambia el contenedor; el color, la pestaña seleccionada.**

| `variant` | Lista | Pestaña seleccionada | Texto de las demás |
|---|---|---|---|
| `underlined` | Línea de `--ui-border-default` en el borde que da al panel | Línea de 2 px y texto en `fg` | `--ui-fg-muted` |
| `solid` | Fondo `--ui-bg-muted` | Rellena | `--ui-fg-default` |
| `bordered` | Borde `--ui-border-default` | Rellena | `--ui-fg-muted` |
| `light` | Sin fondo ni borde | Rellena | `--ui-fg-muted` |

- **Rellena** significa fondo `solid-bg`, texto `solid-fg` y borde de 1 px en `fg`. El borde es necesario en tema claro: el relleno de `secondary` y `warning` no llega a 2:1 sobre la lista, y se exige 3:1 para distinguir la pestaña seleccionada.
- **`solid` usa `--ui-fg-default`** en las pestañas no seleccionadas. Resuelve el 4.35:1 de `--ui-fg-muted` sobre ese fondo sin crear otro color de texto.
- Al pasar el puntero, las demás pestañas disponibles toman `--ui-fg-default`.

**Tokens nuevos:** tres por color, `--ui-tabs-{color}-{solid-bg|solid-fg|fg}`, en los tres bloques de tema, con los mismos tonos que `--ui-badge-{color}-*`.

| Contraste mínimo | Exigido | Claro | Oscuro |
|---|---|---|---|
| Texto de la pestaña rellena | 4.5:1 | 4.87 (`success`) | 5.63 (`primary`) |
| Texto seleccionado en `underlined` | 4.5:1 | 5.86 (`warning`) | 5.76 (`primary`) |
| Texto no seleccionado | 4.5:1 | 4.65 | 4.85 |
| Línea y borde en `fg` | 3:1 | 5.48 (`warning`) | 5.76 (`primary`) |
| Anillo de foco | 3:1 | 4.62 | 3.88 |

Son valores calculados con los tokens, el peor caso entre las superficies en las que aparece cada elemento. axe auditó en los tres navegadores las 24 combinaciones y una vertical por variante, sobre el fondo de la página y en ambos temas: 56 etiquetas medidas y ninguna violación.

**Alternativa descartada:** usar directamente los tokens de `Badge`. Personalizar el Badge cambiaría también las pestañas.

- **Tamaños:** 32, 40 y 48 px de alto mínimo, como `Button`, calculados con `--ui-space-*`, y texto `xs`, `sm` y `md`.
- **Modificadores por parte:** `TabList` y `Tab` llevan sus propias clases (`ui-tabs__tab--solid`, `ui-tabs__tab--md`…), sin selectores que dependan de la raíz. Así un Tabs dentro del panel de otro no hereda su aspecto.
- **Si las pestañas no caben**, pasan a otra línea. Evita que la página se desplace en horizontal mientras no haya scroll propio, que está fuera de alcance.
- **Colores forzados de Windows:** en ese modo desaparecen los rellenos y la pestaña seleccionada no se distinguía en ninguna variante. Una regla `@media (forced-colors: active)` le da los colores de sistema `Highlight` y `HighlightText`.
- **Movimiento:** solo una transición de 150 ms en los colores de la pestaña, que se anula con `prefers-reduced-motion: reduce`. El panel cambia al instante.
- **El panel no fija colores propios:** hereda el texto y el fondo de donde se coloca, como el contenido de `Card`. En la demo, el texto es `--ui-fg-default` en los dos temas.

### 8. Verificación

No hay migración: la capacidad es nueva y no existe un `spec.md` ni un `.feature` anterior. El feature es `specs/features/layout-and-navigation/navigate-between-views/tabs.feature`, con las etiquetas `@layout-and-navigation @navigate-between-views @tabs`. No hay escenarios `@api` ni `@manual`.

| Nivel | Suite | Comando |
|---|---|---|
| E2E | Cucumber, `apps/react-demo` (demo en `:5173`) | `pnpm test:e2e:single ../../specs/features/layout-and-navigation/navigate-between-views/tabs.feature` |
| `@unit` | Vitest, `Tabs.test.tsx` | `cd packages/ui && pnpm vitest run src/components/Tabs/Tabs.test.tsx` |
| `@build` | Vitest, `tests/package/package-exports.build.ts` | `pnpm build` y después `pnpm --filter "@tatians-react-ui-lib/ui" test:build` |

El feature se ejecuta también con `E2E_BROWSER=firefox` y `E2E_BROWSER=webkit`, porque el foco varía entre navegadores y los PR solo prueban Chromium.

**Nivel de cada escenario** (37 E2E, 9 `@unit`, 2 `@build`)

| Escenario | Nivel | `testId` en la demo |
|---|---|---|
| Clicking a tab shows its panel and hides the others | E2E `@smoke` | `tabs-basic` |
| Clicking the selected tab keeps it selected | E2E `@sanity` | `tabs-basic` |
| The tabs start on the tab chosen by the developer | E2E `@sanity` | `tabs-default` |
| The tabs start on the first available tab | E2E `@sanity` | `tabs-edges` |
| Choosing another tab notifies its key once | E2E `@sanity` | `tabs-basic` |
| Controlled tabs follow the key of the consumer | E2E `@sanity` | `tabs-controlled` |
| Controlled tabs do not change by themselves | E2E `@sanity` | `tabs-fixed` |
| An unknown key leaves the tabs without a selection | E2E `@regression` | `tabs-unknown` |
| A text typed in a panel is still there after coming back | E2E `@sanity` | `tabs-basic` |
| A disabled tab looks dimmed and is exposed as disabled | E2E `@sanity` | `tabs-disabled` |
| Clicking a disabled tab changes nothing | E2E `@sanity` | `tabs-disabled` |
| A disabled tab ignores Enter and Space | `@unit` | – |
| The right arrow selects the next tab | E2E `@smoke` | `tabs-basic` |
| The arrow keys skip a disabled tab | E2E `@sanity` | `tabs-skip` |
| The arrow keys wrap around at both ends of the tab list | E2E `@regression` | `tabs-basic` |
| The up and down arrows move along vertical tabs | E2E `@sanity` | `tabs-vertical` |
| The arrow keys of the other orientation do nothing | E2E `@regression` | `tabs-basic`, `tabs-vertical` |
| End and Home select the last and the first tab | E2E `@sanity` | `tabs-basic` |
| End and Home skip the disabled tabs at the ends | E2E `@regression` | `tabs-edges` |
| The Tab key reaches only the selected tab | E2E `@sanity` | `tabs-default` |
| The tab list is reachable when its selected tab is disabled | E2E `@regression` | `tabs-locked` |
| The tab list is reachable without a selected tab | E2E `@regression` | `tabs-unknown` |
| The Tab key goes from the tab to the first field of its panel | E2E `@sanity` | `tabs-basic` |
| The Tab key goes to a panel that has only text | E2E `@sanity` | `tabs-basic` |
| The focused tab shows a focus indicator | E2E `@sanity` | `tabs-basic` |
| A focused panel shows a focus indicator | E2E `@sanity` | `tabs-basic` |
| The tabs are exposed as a tab list with its panel | E2E `@sanity` | `tabs-basic` |
| Each tab is linked to its panel | `@unit` | – |
| Two groups of tabs with the same keys do not mix | E2E `@regression` | `tabs-basic`, `tabs-disabled` |
| The tab list exposes its orientation | `@unit` | – |
| A screen reader gets the name of the tab list | E2E `@sanity` | `tabs-basic` |
| Vertical tabs are stacked next to their panel | E2E `@sanity` | `tabs-vertical` |
| Tabs without an orientation are shown in a row | E2E `@sanity` | `tabs-basic` |
| Each tabs variant has its own look | E2E `@sanity` | `tabs-gallery` |
| The selected tab stands out in every variant | E2E `@sanity` | `tabs-gallery` |
| Tabs without a variant are shown as underlined | `@unit` | – |
| The tabs grow with each size | E2E `@sanity` | `tabs-size-{size}` |
| Tabs without a size are shown as medium | `@unit` | – |
| Each tabs color is different from the others | E2E `@sanity` | `tabs-gallery` |
| Tabs without a color are shown as primary | `@unit` | – |
| The tabs change at once with reduced motion | E2E `@regression` | `tabs-basic` |
| The tabs take the colors of the dark theme when the theme changes | E2E `@regression` | `tabs-gallery` |
| The tabs have no accessibility violations in either theme | E2E `@regression` | `tabs-gallery` |
| The tabs have default identifiers | `@unit` | – |
| The tabs use the identifier given by their consumer | `@unit` | – |
| A tab and its panel use their own identifiers | `@unit` | – |
| An invalid tabs option does not compile | `@build` | – |
| The published package offers the tabs as a client component | `@build` | – |

Los `@unit` cubren identificadores, valores por defecto, atributos ARIA que `ariaSnapshot()` no muestra y una pulsación que el usuario no puede provocar, porque una pestaña deshabilitada nunca recibe su foco. Vitest añade, sin escenario propio, las teclas con modificadores, una clave con espacios, una pestaña que cambia o desaparece por su propio estado, un Tabs dentro del panel de otro, los valores inválidos, una parte fuera de `<Tabs>`, el renderizado en servidor sin avisos de React y una auditoría axe del marcado.

**Contraste de los tokens.** Un test de Vitest en `src/tokens/` comprueba los mínimos de la decisión 7 en los tres bloques de tema. Cubre lo que los E2E no ven: la línea, el borde y el bloque de respaldo sin JavaScript. Comparte las funciones de `error-contrast.test.ts`, que se extraen a un módulo de apoyo.

**Demo.** `/tabs`, con su entrada en el grupo Navigation de `DemoSidebar.tsx`. Todos los ejemplos usan las mismas claves. Salvo que se indique, contienen "Resumen", "Detalles" y "Reseñas", disponibles y con la primera seleccionada. `tabs-basic`, `tabs-default`, `tabs-unknown` y `tabs-locked` tienen un botón justo delante, desde el que los E2E llegan a la lista con Tab.

| Ejemplo | Contenido |
|---|---|
| `tabs-basic` | Con nombre accesible y registro de avisos. "Detalles" tiene un campo de texto; los otros paneles, solo texto |
| `tabs-default` | `defaultSelectedKey` en "Detalles", entre dos botones |
| `tabs-controlled` | `selectedKey` y un botón externo que lleva a "Reseñas" |
| `tabs-fixed` | `selectedKey` fija en "Resumen" y registro de avisos |
| `tabs-unknown` | `selectedKey` que no existe |
| `tabs-disabled` | "Reseñas" deshabilitada y registro de avisos |
| `tabs-skip` | "Detalles" deshabilitada |
| `tabs-edges` | Cuatro pestañas: "Resumen" y la última, "Envíos", deshabilitadas |
| `tabs-locked` | "Resumen" seleccionada por código y deshabilitada |
| `tabs-vertical` | `orientation="vertical"` |
| `tabs-size-{size}` | Uno por tamaño |
| `tabs-gallery` | `tabs-gallery-{color}-{variant}` para las 24 combinaciones y `tabs-gallery-vertical`, todos con "Reseñas" deshabilitada |

**E2E.** Los pasos van en `tabs.steps.ts`, en la carpeta equivalente de `step_definitions/`, y las consultas en `pages/TabsPage.ts`. Se reutilizan `I use the {word} theme`, `the user prefers reduced motion` y `I press the Tab key`.

- **Pestaña deshabilitada:** hace falta `force: true`, porque Playwright espera a que el elemento esté habilitado.
- **Auditoría:** se espera al final de las transiciones, con el puntero fuera de la galería, y se comprueba que axe midió las 50 etiquetas disponibles.
- **Lector de pantalla:** se consulta `ariaSnapshot()`, como en `Badge` y `Dropdown`.

**Tipos.** Se reutiliza `typeErrorsOf`, que admite varios nombres en el import: `"Tabs, TabList, Tab, TabPanel"`.

**Regresión visual.** Se añade a `apps/storybook/e2e/stories.ts` la story `components-tabs--variants`.

## Risks / Trade-offs

- **[En un HTML generado en servidor sin `defaultSelectedKey`, no hay pestaña seleccionada ni panel visible hasta que React se hidrata]** → El JSDoc recomienda `defaultSelectedKey` cuando hay renderizado en servidor; con ella, el HTML ya es correcto. En el navegador, la selección está lista antes del primer pintado.
- **[El uso desde un Server Component no se ha probado en un proyecto real]** → El repositorio no tiene ninguno. El test `@build` comprueba la directiva `"use client"` y que las cuatro partes se exportan y se renderizan por separado.
- **[Todos los paneles se montan al inicio, y un vídeo sigue sonando en un panel oculto]** → Es la contrapartida de conservar el estado. El montaje diferido está fuera de alcance; el JSDoc lo advierte.
- **[Una `tabKey` sin pareja o repetida deja una pestaña mal vinculada]** → TypeScript no puede detectarlo. Se documenta en el JSDoc.
- **[Un clic en una zona vacía del panel le da el foco]** → Es consecuencia de `tabindex="-1"`. No muestra el anillo ni cambia nada más.
- **[Un navegador que no admite `focusVisible` puede no mostrar el anillo al usar las flechas tras un clic]** → La opción se ignora sin error. Al llegar con Tab, el anillo se ve igualmente.
- **[18 tokens nuevos repetidos en tres bloques]** → Es la convención actual. El test de contraste lee los tres.

## Migration Plan

Es un componente aditivo y no requiere migración. El orden importa por la demo: si importa unas partes que aún no existen, falla la aplicación entera y no solo su página.

1. Trasladar `resolveOption` y las funciones de contraste, con los tests existentes en verde.
2. Feature y tests `@build`, que fallan porque el componente no existe.
3. Tipos y las cuatro partes exportadas, que renderizan su contenido sin comportamiento.
4. Demo, ruta, entrada en `DemoSidebar.tsx`, pasos y Page Object. Los escenarios fallan en su aserción, no por infraestructura.
5. Comportamiento por partes, con sus tests unitarios antes que el código: selección, pestaña inicial y parada, teclado, y panel.
6. Tokens con su test de contraste, estilos y stories.
7. Referencias de la regresión visual con `pnpm test:visual:update` (necesita Docker) y entrada en `CHANGELOG.md`. Corresponde a una versión MINOR.

**Rollback:** revertir los commits del componente. Los traslados del paso 1 pueden mantenerse.
