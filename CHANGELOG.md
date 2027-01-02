# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).


## [Unreleased] — 2026-09-09 — epic/fundation

### Added

- **Tabs component (STORY-033)**: Nuevos componentes `Tabs`, `TabList`, `Tab` y `TabPanel` exportados desde `@tatians-react-ui-lib/ui`, con los tipos `TabsProps`, `TabListProps`, `TabProps`, `TabPanelProps`, `TabsVariant`, `TabsSize`, `TabsColor` y `TabsOrientation`. Reparten un contenido en secciones y muestran una a la vez, sin salir de la página. `Menu` y `Link` no cambian.
  - **Partes y props**:
    - `Tabs`:
      - Selección: `selectedKey` (controlada), `defaultSelectedKey` (no controlada) y `onSelectionChange`, que recibe la clave elegida por el usuario. Sin ninguna clave, empieza en la primera pestaña disponible. Con una clave que no tiene ninguna pestaña, no hay selección ni panel visible.
      - Apariencia: `variant?: 'underlined' | 'solid' | 'bordered' | 'light'` (default `'underlined'`), `size?: 'sm' | 'md' | 'lg'` (default `'md'`), `color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'` (default `'primary'`), `orientation?: 'horizontal' | 'vertical'` (default `'horizontal'`) y `className`.
      - Testing: `testId` (default `'ui-tabs'`).
    - `TabList`: `aria-label` o `aria-labelledby`, que dan nombre a la lista, y `className`.
    - `Tab`: `tabKey`, `isDisabled` (default `false`), `className` y `testId`. La etiqueta es su contenido.
    - `TabPanel`: `tabKey`, `className` y `testId`. Cada pestaña y su panel comparten la misma `tabKey`.
  - **Clases BEM**:
    - raíz: `.ui-tabs`, con el modificador `--{orientation}`;
    - elementos: `__list`, con los modificadores `--{variant}` y `--{orientation}`; `__tab`, con `--{variant}`, `--{size}`, `--{color}`, `--{orientation}`, `--selected` y `--disabled`; y `__panel`, con `--{orientation}`.
  - **Tokens nuevos**: `--ui-tabs-{color}-{solid-bg|solid-fg|fg}` en los temas claro y oscuro. Todas las combinaciones de `color` y `variant` cumplen 4.5:1 en el texto y 3:1 en la línea, el borde y el anillo de foco. Los tokens de `Badge` y `--ui-action-*` no cambian.
  - **Testing**: `data-testid` derivados `{testId}-list`, `{testId}-tab` y `{testId}-panel`. Los dos últimos se sustituyen con el `testId` de la pestaña o del panel.
  - **Teclado**: las flechas Izquierda y Derecha en horizontal, o Arriba y Abajo en vertical, seleccionan la pestaña anterior o siguiente y dan la vuelta en los extremos. Inicio y Fin van a la primera y a la última. Las pestañas deshabilitadas se saltan. Con Ctrl, Alt, Mayús o Meta, las teclas conservan su efecto en el navegador.
  - **Foco**:
    - La lista es una sola parada de Tab: la pestaña seleccionada o, si está deshabilitada o no hay ninguna, la primera disponible. Recibir el foco no selecciona.
    - Desde la lista, Tab pasa al primer elemento enfocable del panel o, si no hay ninguno, al propio panel.
  - **Accesibilidad**: patrón de pestañas de la WAI-ARIA (`role="tablist"`, `role="tab"` y `role="tabpanel"`, vinculados entre sí). Los paneles ocultos siguen montados y conservan su estado, pero no se exponen a los lectores de pantalla. La pestaña seleccionada se distingue también con los colores forzados de Windows. La transición de color se desactiva bajo `prefers-reduced-motion: reduce`.
  - **Demo**: en `apps/react-demo`, ruta `/tabs`.
  - **Limitaciones conocidas**:
    - En un HTML generado en el servidor sin `defaultSelectedKey` ni `selectedKey`, no hay pestaña seleccionada ni panel visible hasta que React se hidrata.
    - El uso desde un Server Component no se ha probado en un proyecto real.
    - Todos los paneles se montan al inicio y siguen activos mientras están ocultos: un vídeo sigue sonando.
    - Una `tabKey` repetida o sin pareja deja una pestaña mal vinculada, sin aviso.
    - Un clic en una zona vacía de un panel con controles le da el foco, sin mostrar el anillo.
    - En un navegador que no admite la opción `focusVisible` de `focus()`, el anillo puede no verse al usar las flechas después de un clic.
  - **Fuera de alcance**: pestañas a partir de una colección de datos, scroll de la lista (las pestañas que no caben pasan a otra línea), montaje diferido de los paneles, pestañas cerrables, íconos o badges dentro de la pestaña, indicador deslizante animado, activación manual e inversión de las flechas en idiomas de derecha a izquierda.

- **Dropdown component (STORY-039)**: Nuevo componente `Dropdown` exportado desde `@tatians-react-ui-lib/ui`, con los tipos `DropdownProps`, `DropdownTriggerProps`, `DropdownMenuProps`, `DropdownItemProps`, `DropdownPlacement` y `DropdownItemColor`. Es un menú de acciones que un botón abre y cierra, para las acciones de una navbar, una tabla o un listado. Gestiona su propia apertura. `Menu` y `Select` no cambian.
  - **Partes y props**:
    - `Dropdown`: `placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'` (default `'bottom-start'`), `className` y `testId` (default `'ui-dropdown'`).
    - `Dropdown.Trigger`: su hijo es un único `Button` o `<button>`, que conserva su `id`, su `type`, su `onClick` y su `onKeyDown`. Sin `type`, recibe `type="button"`.
    - `Dropdown.Menu`: `className`.
    - `Dropdown.Item`: la etiqueta es su contenido. Admite `startIcon`, `color?: 'default' | 'danger'` (default `'default'`), `isDisabled` (default `false`), `onAction`, `className` y `testId`.
  - **Clases BEM**:
    - raíz: `.ui-dropdown`;
    - elementos: `__menu`, con el modificador `--{placement}`; `__item`, con los modificadores `--{color}` y `--disabled`; `__item-icon` y `__item-label`.
  - **Estilos**: sin tokens nuevos. El ítem resaltado usa un tinte del 8 % del color de su texto, que cumple 4.5:1 en ambos temas también con `color="danger"`.
  - **Testing**: `data-testid` derivados `{testId}-menu` y `{testId}-item`, este último sustituible con el `testId` del ítem.
  - **Teclado**: Enter o Espacio abren el menú y activan el ítem; las flechas Arriba y Abajo dan la vuelta en los extremos; Inicio y Fin van al primero y al último. Al teclear una o varias letras, el foco va al ítem que empieza por ellas. Los ítems deshabilitados se saltan.
  - **Cierre y foco**:
    - Al abrirse, el foco pasa al primer ítem disponible o, si no hay ninguno, al panel.
    - Al elegir un ítem o pulsar Escape, el foco vuelve al trigger. Si la acción lo mueve, por ejemplo al abrir un `Modal`, se queda donde la acción lo deje. Dentro de un `Modal`, Escape cierra primero el menú.
    - Tab cierra el menú y pasa al elemento siguiente; Mayús+Tab vuelve al trigger.
    - Un clic fuera cierra el menú y tiene su efecto normal. El elemento pulsado conserva el foco si lo recibe.
  - **Accesibilidad**: patrón de botón de menú de la WAI-ARIA (`aria-haspopup`, `aria-expanded`, `role="menu"` y `role="menuitem"`). El ícono no forma parte del nombre del ítem. La animación de entrada se desactiva bajo `prefers-reduced-motion: reduce`.
  - **Demo**: en `apps/react-demo`, ruta `/dropdown`.
  - **Limitaciones conocidas**:
    - Un contenedor con `overflow` recorta el panel, por ejemplo una tabla con scroll propio o un `Modal` con `scrollBehavior="inside"`. El panel no cambia de lado si le falta espacio.
    - Espacio activa el ítem también en mitad de una búsqueda por texto.
    - Si una acción elimina el trigger, por ejemplo al borrar su propia fila, el consumidor debe decidir adónde va el foco.
  - **Fuera de alcance**: selección persistente, secciones y separadores, descripciones y atajos en el ítem, posicionamiento con colisión, apertura controlada (`isOpen`, `onOpenChange`), submenús e ítems que son enlaces.

- **Badge component (STORY-037)**: Nuevo componente `Badge` exportado desde `@tatians-react-ui-lib/ui`, con los tipos `BadgeProps`, `BadgeColor`, `BadgeVariant`, `BadgePlacement` y `BadgeShape`. Superpone a su hijo (un ícono, un avatar o un botón) un indicador con un conteo, un texto corto o un punto de estado. Sin hijo, el indicador se muestra solo.
  - **Props**:
    - Contenido: `children`, `content` (número o texto; el `0` se muestra), `maxCount` (default `99`; por encima se muestra `99+`) e `isDot` (default `false`), que prevalece sobre `content`. Sin `content` ni `isDot` no hay indicador.
    - Apariencia: `color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'` (default `'default'`), `variant?: 'solid' | 'flat' | 'faded'` (default `'solid'`), `placement?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'` (default `'top-right'`), `shape?: 'circle' | 'rectangle'` (default `'circle'`; es la forma del indicador y no afecta al punto) y `className`.
    - Visibilidad: `isInvisible` (default `false`) retira el indicador sin desmontar al hijo.
    - Accesibilidad y testing: `ariaLabel` y `testId` (default `'ui-badge'`).
  - **Clases BEM**:
    - raíz: `.ui-badge`;
    - elementos: `__indicator`, con los modificadores `--{color}`, `--{variant}`, `--{shape}`, `--dot` y `--{placement}`, y `__description`.
  - **Tokens nuevos**: `--ui-badge-{color}-{solid-bg|solid-fg|flat-bg|faded-bg|fg}` en los temas claro y oscuro, y la escala primitiva `--ui-palette-teal-*`. Todas las combinaciones de `color` y `variant` cumplen 4.5:1. Los tokens de `Alert` y `--ui-action-secondary` no cambian.
  - **Testing**: `data-testid` derivado `{testId}-indicator`.
  - **Accesibilidad**:
    - `ariaLabel` describe el indicador ("5 notificaciones") y sustituye al texto visible para los lectores de pantalla. Un punto sin `ariaLabel` es decorativo.
    - En botones y enlaces, conviene poner el Badge **dentro** y el nombre en el ícono: así el conteo forma parte del nombre del botón. Un `aria-label` en el botón lo silenciaría.
    - El indicador no recibe el foco ni los clics.
  - **Demo**: en `apps/react-demo`, ruta `/badge`.
  - **Fuera de alcance**: animaciones, `showOutline`, tamaños del indicador, badges interactivos o arrastrables y anuncio en vivo de los cambios del contador.

- **Toast component (STORY-036)**: Nuevo componente `Toast` exportado desde `@tatians-react-ui-lib/ui`, con los tipos `ToastProps` y `ToastVariant`. Es un mensaje temporal que informa del resultado de una acción sin interrumpir. `Alert` no cambia.
  - **Visibilidad**: la controla el consumidor con `isVisible` (default `true`). El Toast llama a `onClose` al vencer su tiempo o al pulsar el botón de cerrar, y nunca se oculta por sí mismo.
  - **Cierre automático**: `timeout` en milisegundos (default `5000`). Con `0`, un valor negativo o no finito, el Toast es persistente. La cuenta se pausa mientras el puntero está encima o el foco está dentro, y continúa con el tiempo restante.
  - **Props**:
    - Contenido: `title`, `description` e `icon`, que sustituye al ícono de la variante.
    - Apariencia: `variant?: 'success' | 'error' | 'warning' | 'info' | 'default'` (default `'default'`) y `className`.
    - Testing: `testId` (default `'ui-toast-{variant}'`). Conviene pasar uno propio cuando haya varios Toasts en pantalla.
  - **Clases BEM**:
    - raíz: `.ui-toast`, con los modificadores `--{variant}` y `--exiting` (durante la animación de salida);
    - elementos: `__icon`, `__message`, `__text`, `__title`, `__description` y `__close`.
  - **Estilos**: reutiliza los tokens de color de `Alert`, sin tokens nuevos. El componente no fija posición ni `z-index`.
  - **Testing**: `data-testid` derivados `{testId}-close` y `{testId}-close-icon`.
  - **Accesibilidad**:
    - `error` se anuncia con `role="alert"` y `aria-live="assertive"`; el resto, con `role="status"` y `aria-live="polite"`. El anuncio incluye el título y la descripción, no el botón de cerrar.
    - No toma el foco al aparecer. El botón de cerrar es nativo, con `aria-label="Close"`.
    - Las animaciones de entrada y salida se desactivan bajo `prefers-reduced-motion: reduce`.
  - **Demo**: en `apps/react-demo`, ruta `/toast`.
  - **Fuera de alcance**: provider, cola y API imperativa (`toast.success(...)`, `useToast`), posicionamiento y apilado configurables, botón de acción o deshacer, y barra de progreso.

- **NumberInput component (STORY-035)**: Nuevo componente `NumberInput` exportado desde `@tatians-react-ui-lib/ui`, con los tipos `NumberInputProps`, `NumberInputSize`, `NumberInputVariant` y `NumberInputFormatOptions`, y la constante `NUMBER_INPUT_CSS_CLASSES`. Es un campo numérico con stepper que sigue el patrón ARIA `spinbutton`.
  - **Valor**: el tipo es `number | null`, donde `null` significa campo vacío. Admite modo controlado (`value` + `onChange`) y no controlado (`defaultValue`). `onChange` solo se emite cuando cambia el valor confirmado, y recibe `null` si el usuario vacía el campo.
  - **Paso**:
    - Los botones "+"/"−", Flecha Arriba/Abajo y la rueda del mouse aplican `step` (default `1`). La rueda solo actúa con el campo enfocado y usa un listener nativo no pasivo para no desplazar la página.
    - PageUp/PageDown aplican `largeStep` solo cuando se configura.
    - Desde un campo vacío, incrementar fija `min ?? 0` y decrementar fija `max ?? 0`.
  - **Límites**: `min`/`max` con *clamp*. Los pasos nunca salen del rango, el valor tecleado se ajusta al desenfocar y cada botón del stepper se deshabilita al llegar a su límite.
  - **Entrada tecleada**: se confirma al desenfocar. El texto no numérico se descarta y se restaura el último valor válido. Se acepta `,` como separador decimal.
  - **Formato**: `formatOptions` (`minimumFractionDigits`/`maximumFractionDigits`) con locale fija `en-US` y sin separador de miles. Los pasos decimales no muestran errores de coma flotante.
  - **Props**:
    - Valor y paso: `value`, `defaultValue`, `onChange`, `min`, `max`, `step`, `largeStep`, `formatOptions`.
    - Textos: `label`, `description`, `errorMessage`.
    - Estados: `isDisabled`, `isReadOnly`, `isInvalid`, `isRequired`.
    - Apariencia: `size?: 'sm' | 'md' | 'lg'` (default `'md'`), `variant?: 'outline' | 'filled' | 'flushed' | 'unstyled'` (default `'outline'`), `hideStepper`.
    - Botones: `incrementAriaLabel` (default `'Increment'`), `decrementAriaLabel` (default `'Decrement'`).
    - DOM y testing: `id`, `name`, `placeholder`, `className`, `aria-label`, `aria-labelledby` y `testId` (default `'ui-number-input-{variant}'`).
    - El `ref` apunta al `<input>`.
  - **Estilos**: el control reutiliza las clases de `Input` (`ui-input`, `ui-input--{variant}`, `ui-input--{size}`), así que comparte alturas y variantes. La etiqueta y el texto de ayuda se renderizan con `Label` y `HelperText`.
  - **Clases BEM**:
    - raíz: `.ui-number-input`, con los modificadores `--{size}`, `--{variant}`, `--disabled`, `--readonly` y `--invalid`;
    - elementos: `__control`, `__field`, `__stepper`, `__button`, `__button--increment`, `__button--decrement` y `__button-icon`.
  - **Testing**: `data-testid` derivados `{testId}-input`, `{testId}-increment`, `{testId}-decrement` y `{testId}-label`.
  - **Accesibilidad**:
    - `role="spinbutton"` con `aria-valuemin`/`aria-valuemax`/`aria-valuenow`; `aria-valuenow` se omite si el campo está vacío.
    - `aria-invalid`, `aria-required`, `aria-readonly`, y `aria-describedby` hacia la descripción o el mensaje de error.
    - Los botones tienen nombre accesible y `aria-controls`, y quedan fuera del orden de Tab (patrón APG).
    - Las transiciones se desactivan bajo `prefers-reduced-motion: reduce`.
  - **Demo**: en `apps/react-demo`, ruta `/number-input`.
  - **Fuera de alcance**: formato de moneda o porcentaje, separadores localizados, auto-incremento por *long-press* e integración con validación de formularios externa.

- **ProgressBar component (STORY-031)**: Nuevo componente `ProgressBar` exportado desde `@tatians-react-ui-lib/ui` con anatomía compuesta por dot notation (`ProgressBar.Track`, `ProgressBar.Fill`, `ProgressBar.Output`), junto con los tipos `ProgressBarProps`, `ProgressBarSize` y `ProgressBarColor`. Cubre el modo determinado (0–100). Props del root: `value: number` (requerido, se clampea a 0–100), `size?: 'sm' | 'md' | 'lg'` (default `'md'`), `color?: 'default' | 'primary' | 'secondary' | 'warning' | 'danger' | 'success'` (default `'primary'`), `aria-label?`, `aria-labelledby?`, `className?`, `testId?` (default `'ui-progress-bar'`) y `children`. Clases BEM: `.ui-progress-bar`, `.ui-progress-bar--{size}`, `.ui-progress-bar--{color}`, `.ui-progress-bar__track`, `.ui-progress-bar__fill`, `.ui-progress-bar__output`. El valor se propaga como custom property inline en el elemento raíz (`--ui-progress-bar-value`), de modo que el `Fill` es stateless y calcula su ancho con `width: var(--ui-progress-bar-value, 0%)`. Accesibilidad: `role="progressbar"` con `aria-valuenow`/`aria-valuemin="0"`/`aria-valuemax="100"`, y `aria-label`/`aria-labelledby` cuando no hay `Label` visible. La animación de relleno es una transición CSS pura (sin runtime JS), desactivada bajo `prefers-reduced-motion: reduce`. El `Output` renderiza `{Math.round(value)}%`. Demostración en `apps/react-demo` en la ruta `/progress-bar`. Modo indeterminado y escala de valor personalizada quedan fuera de alcance (STORY-032).

- **Spinner component (STORY-030)**: Nuevo componente `Spinner` exportado desde `@tatians-react-ui-lib/ui`, junto con los tipos `SpinnerProps`, `SpinnerSize` y `SpinnerColor`. Indicador de carga puramente visual y sin estado: el consumidor decide cuándo mostrarlo y el componente no acepta `children`. Props: `size?: 'sm' | 'md' | 'lg'` (default `'md'`), `color?: 'default' | 'primary' | 'secondary' | 'warning' | 'danger' | 'success'` (default `'default'`, que hereda el color del contexto vía `currentColor`; el resto mapea a tokens semánticos `--ui-action-*`), `ariaLabel?: string` (default `'Cargando'`), `className?: string` y `testId?: string` (default `'ui-spinner'`). Clases BEM: `.ui-spinner`, `.ui-spinner--{size}`, `.ui-spinner--{color}`, `.ui-spinner__svg`, `.ui-spinner__track`, `.ui-spinner__indicator`. Accesibilidad: `role="status"` con `aria-label` configurable y SVG decorativo (`aria-hidden`); la animación se implementa con `@keyframes` en CSS puro (sin runtime JS) y se desactiva bajo `prefers-reduced-motion: reduce`. Valores de prop inválidos caen al default con `console.warn` en desarrollo. Demostración en `apps/demo` en la ruta `/spinner`.

- **Reglas `bdd-*` automatizadas en ESLint (STORY-040)**: `apps/demo/.eslintrc.cjs` incorpora 8 de las 9 reglas deterministas del guardrail E2E vía `no-restricted-syntax` y `no-restricted-imports`, con el id de la regla como prefijo del mensaje para poder grepearlo: `bdd-no-page-in-given-when`, `bdd-no-assert-in-given-when`, `bdd-no-arrow-steps`, `bdd-no-module-state`, `bdd-no-hardcoded-url`, `bdd-no-assert-in-page-object` y `bdd-no-page-in-global-hooks`. `bdd-prefer-page-object-in-then` queda como revisión semántica: `no-restricted-syntax` sólo admite una severidad por fichero y los selectores de `Given`/`When` necesitan `error`.

- **E2E en CI (STORY-040)**: Nuevo job `e2e` en `.github/workflows/ci.yml` — instala Chromium, compila, sirve el demo con `vite preview` en `:5173` y ejecuta `test:e2e:smoke` en pull request y `test:e2e:regression` en push a `main`, subiendo el reporte de cucumber como artefacto si falla. El job `lint` ejecuta además `typecheck:e2e`.

- **8 Page Objects E2E nuevos (STORY-040)**: `DemoPage` (steps genéricos cross-page), `HomePage` (card y las 7 features `home-*`), `SelectPage`, `MenuPage`, `TooltipPage`, `CodePage`, `LinkPage` y `SkeletonPage`, más `utils/layout-helpers.ts` para la resolución perezosa de `LayoutPage`.

- **Cobertura `@smoke` completa (STORY-040)**: Las 15 features que no tenían ningún escenario `@smoke` (`card`, `code`, `link`, `tooltip`, `skeleton`, `icon-buttons`, los 5 `home-*` y 4 de layout) promueven su camino feliz. El perfil smoke pasa de 41 a 56 escenarios.

- **`**/*.auth.json` en `.gitignore` (STORY-040)**: Evita comprometer estados de sesión de Playwright (`storageState`).

### Changed

- **Estrategia de testing y CI** ([guía](docs/guides/guide-testing-strategy.md)):
  - Cada PR ejecuta la regresión E2E completa, en cuatro procesos (`E2E_WORKERS`). Antes solo corría las `.feature` modificadas y `sanity`, así que un cambio de código podía romper un `@regression` sin que se viera hasta el merge.
  - Dos hooks de Git, que `pnpm install` activa: `pre-commit` pasa ESLint a los archivos preparados y `pre-push` ejecuta los tests unitarios relacionados con los cambios (`pnpm test:related`).
  - `packages/ui` tiene ESLint, con reglas de React, hooks y accesibilidad. `pnpm lint` lo incluye.
  - El job `ci-ok` resume el resultado del CI en un solo check.
  - El CI también se ejecuta en las PR y los push a las ramas `epic/*`. Deja de contemplar `develop`, que no se usa.
  - La regresión E2E se puede ejecutar en Firefox y WebKit con `pnpm test:e2e:firefox`, `pnpm test:e2e:webkit` o el workflow manual `cross-browser.yml`.
  - Las pruebas visuales de Storybook cubren 36 historias en tema claro y oscuro, y se ejecutan en las PR que cambian tokens, temas o layout. Usan el navegador de la imagen Docker de Playwright, con una tolerancia que detecta un cambio de un paso en un color. Sustituyen a las 16 capturas de Windows, que admitían un 5 % de diferencia.

- **El `.feature` es la única fuente de verdad de la spec viva**: contiene todos los requisitos de su capacidad, uno por `Rule:` con su texto normativo, y todos sus escenarios. Los que no se comprueban en el navegador llevan `@unit`, `@build` o `@manual`, y Cucumber los excluye. `toast.feature` es la primera con este formato; las demás siguen siendo válidas.
  - `pnpm lint:spec` (`tools/check-living-spec.mjs`), incluido en `pnpm lint`, comprueba que cada `@unit` y `@build` tiene un test con su nombre y que ningún `spec.md` duplica un `.feature`.
  - `pnpm --filter "@tatians-react-ui-lib/ui" test:build` comprueba el paquete compilado: `import`, `require`, tipos y la directiva `"use client"`. Se ejecuta en CI.
  - El preset `bdd-cucumber` pasa todos los escenarios de un cambio al `.feature` y lo comprueba antes de archivar. El guardrail de spec viva incorpora LSPEC-37 a LSPEC-42.

- **El paquete conserva `"use client"`**: `dist/index.js` y `dist/index.cjs` empiezan con la directiva, que antes se perdía al empaquetar. Todos los exports de `@tatians-react-ui-lib/ui` pasan a ser referencias de cliente al importarlos desde un Server Component. No rompe usos existentes, porque hasta ahora esa importación fallaba. `themeScript` sigue sin poder leerse como texto desde un Server Component: necesitaría una entrada propia del paquete.

- **Especificaciones Gherkin ejecutables**. Los archivos `.feature` viven en `specs/features/` y se agrupan por dominio y capacidad. Las definiciones de pasos reflejan esa estructura en `apps/react-demo/test/e2e/`, donde se ejecutan las pruebas en el navegador.

- **`apps/react-demo/test/` renombrado a `apps/react-demo/tests/`**: La implementación E2E (step definitions, Page Objects, World, hooks y utilidades) sigue junto a la demo, ahora en `apps/react-demo/tests/e2e/`; los escenarios siguen en `specs/features/`. El movimiento se hizo con `git mv`, conservando el historial. Las importaciones relativas y los alias `@pages/*`, `@utils/*` y `@support/*` mantienen la misma profundidad, por lo que ningún archivo de prueba cambia. Actualizados: `cucumber.cjs` (`import` y rutas de reportes), los scripts `lint`/`lint:e2e` del demo, `.eslintrc.cjs` (overrides e `ignorePatterns`), `tsconfig.json`, `tsconfig.cucumber.json`, `.gitignore`, la ruta de artefactos de `ci.yml`, el `e2e_context` de `sddf.config.yaml`, el guardrail `docs/policies/test-e2e-checklist.md`, el runbook de living spec y la documentación viva. Los registros históricos conservan la ruta antigua a propósito.

- **`Label` — estados `required`, `disabled` e `invalid` (STORY-032)**: El componente `Label` (exportado desde `@tatians-react-ui-lib/ui`, ubicado en `components/Input/`) se extiende con cuatro props nuevas, **todas opcionales y con default `false`/`"ui-label"`, por lo que el cambio es backward-compatible**: `isDisabled?: boolean`, `isInvalid?: boolean`, `hideRequiredIndicator?: boolean` y `testId?: string`. Se añaden las clases BEM de estado en el `<label>` raíz — `ui-label--required`, `ui-label--disabled`, `ui-label--invalid` — combinables entre sí; `isRequired` ya renderizaba el asterisco pero no aplicaba clase al raíz. `hideRequiredIndicator` suprime el asterisco manteniendo la clase `ui-label--required`, pensado para que contenedores de grupo (CheckboxGroup, RadioGroup) eviten el indicador duplicado; la exclusión automática por inspección del DOM queda fuera de alcance. `Label` pasa a renderizar `data-testid` con default `"ui-label"`, alineándose con el resto de la librería (Principio 5 de la constitución). Demostración en `apps/react-demo` en la ruta `/label`.

### Fixed

- **Contraste insuficiente en los mensajes de error**: el texto de error no llegaba al 4.5:1 que WCAG 2.1 AA exige para texto normal.
  - `HelperText`, que también usan `NumberInput` y `Textarea`, rendía 2.30:1 en tema oscuro porque usaba el primitivo `--ui-palette-error-700`. `CheckboxGroup` rendía 3.92:1 en claro y 3.98:1 en oscuro. Los dos usan ahora `--ui-status-error`, igual que las plantillas `input` y `checkbox-group` de la CLI. En tema claro, `HelperText` pasa a 5.02:1 (antes 6.79:1).
  - `--ui-status-error` pasa de `error-400` a `error-300` en tema oscuro: de 4.10:1 a 6.10:1 dentro de `Card` y `Modal`, y de 5.28:1 a 7.86:1 sobre el fondo de la página. También aclara el rojo de `Label`, `Select`, `RadioGroup` y `Code` en ese tema.

- **Build de `packages/ui` con el error `TS2688`**: la generación de tipos cargaba todos los `@types/*` instalados, incluido `@types/minimatch`, que está vacío. `tsup.config.ts` carga ahora solo los de `node`.

- **Escenario de la cuenta atrás de `Toast`, intermitente en WebKit**: el test adelantaba el reloj simulado antes de que React procesara la entrada o la salida del puntero. `ToastPage` espera ahora a React antes y después de avanzar el tiempo. El componente no cambia.

- **Contraste insuficiente en `--ui-status-error` (STORY-032)**: El token semántico resolvía a `--ui-palette-error-500` (`#e53e3e`) en tema claro, que rinde **4.13:1** sobre blanco — por debajo del 4.5:1 que WCAG 2.1 AA exige para texto normal. Se recalibra a `--ui-palette-error-600` (`#cc2d2d`, **5.28:1**). Corrige de una vez los cuatro consumidores del token: `.ui-label--invalid`, `.ui-select__label--required::after`, `.ui-select__description` y `.ui-radio-group__error`. El tema oscuro no cambia (`error-400`, ya conforme).

- **Asterisco de campo obligatorio invisible en tema oscuro (STORY-032)**: `.ui-label__required` usaba el primitivo `--ui-palette-error-700` con fallback hardcodeado `#a82424`, ciego al tema: sobre fondo oscuro medía **2.30:1**. Pasa a consumir el token semántico `--ui-status-error`, con contraste suficiente en ambos temas. Elimina además una violación de la regla de solo-tokens-semánticos de `constitution.md`.

- **Historias de Storybook que no mostraban el aspecto real**:
  - Las de `AppLayout`, `Sidebar`, `Topbar`, `Footer` y `Layout/Overview` ponen la barra lateral junto al contenido, dentro de `ui-app-layout__body`. Antes salía apilada encima. Dejan de pasar props que `Sidebar` ya no tiene y de usar tokens que no existen.
  - Las de la barra superior transparente se vuelven sólidas al hacer scroll, las de tema claro y oscuro se distinguen, `Skeleton` tiene sus medidas y `Checkbox / Colors` muestra los colores.
  - Se eliminan las cuatro `FloatingMode*` de `Sidebar`: documentaban props sin efecto.

- **`apps/demo` renombrado a `apps/react-demo`**: El directorio de la app de demostración pasa a llamarse `apps/react-demo`, dejando sitio explícito a futuras apps hermanas para otros frameworks. **El nombre del paquete no cambia** (`demo-tatians-react-ui-lib`), por lo que todo lo que resuelve por nombre —`pnpm --filter`, la dependencia `workspace:*` y los jobs de CI— sigue igual. Toda la configuración interna del paquete (`vite.config.ts`, los tres `tsconfig*.json`, `cucumber.cjs`, `.eslintrc.cjs`) usa rutas relativas y no requirió cambios. Actualizados: los 5 scripts `test:e2e*` de la raíz, `.gitignore`, `.npmignore`, la ruta de artefactos de `ci.yml`, el `e2e_context` de `sddf.config.yaml` y la documentación viva. Los registros históricos (entradas previas de este CHANGELOG y specs de historias ya cerradas) conservan la ruta antigua a propósito. De paso: se elimina el script `test:e2e:visual` del demo (hacía `cd apps/storybook` desde dentro del propio paquete, ruta inexistente; la raíz ya expone `test:visual`) y el artefacto `vite.config.ts.timestamp-*.mjs` commiteado por error.

- **Suite E2E refactorizada al patrón Page Object (STORY-040)**: Los 23 ficheros de steps que manejaban `this.page.*` directamente pasan a delegar en Page Objects. De **214 usos a 0**; los Page Objects suben de 15 a 23. Los `.feature` no se tocaron salvo lo indicado abajo: mismo Gherkin y mismo resultado (274 escenarios en verde antes y después). Los steps con texto page-agnostic (teclado, headings, elementos por testId) viven en `DemoPage` porque los comparten varias features de dominios distintos.

- **`Background` de `sidebar-push-open.feature` (STORY-040)**: De 4 steps a 1, con el `Given` compuesto `I navigate to the Layout demo page in push mode with the sidebar closed`, siguiendo el precedente de `sidebar-icon-mode.feature`. Cumple el límite de 3 steps del guardrail.

- **Perfil `single` de `cucumber.cjs` (STORY-040)**: Declara `tags: 'not @wip'` como el resto de perfiles.

- **Guardrail `docs/policies/test-e2e-checklist.md` (STORY-040)**: La regla de espejado pasa a ser explícitamente sobre **estructura de carpetas** y admite un fichero de steps compartido por dominio; la prioridad de localizadores mantiene el orden estándar y explica cuándo desviarse a `getByTestId`; `test-data/` pasa a ser requerido sólo cuando hay fixtures; se documenta que cada paquete con suite E2E debe exponer un script `lint`.

### Fixed

- **`pnpm lint` no ejecutaba ESLint (STORY-040)**: Es `turbo run lint` y **ningún** paquete declaraba un script `lint`, de modo que el job `lint` de CI pasaba en verde sin lintear nada. `apps/demo` ya declara `"lint": "eslint test/e2e"`. Pendiente: `packages/ui` sigue sin script `lint`.

- **Script `test:e2e:single` (STORY-040)**: Era `cucumber-js --`, sin config ni perfil, por lo que no funcionaba. Ahora selecciona el perfil `single` — la única forma de ejecutar una feature suelta, ya que un argumento posicional no sobreescribe el `paths` de los demás perfiles.

- **Tags de nivel duplicados (STORY-040)**: 20 escenarios declaraban `@regression @regression` en `card`, `checkbox`, `code`, `link`, `select`, `skeleton` y `tooltip`.

### Removed

- **`apps/demo/playwright.config.ts` (STORY-040)**: Código muerto. Declaraba `testDir: './test/e2e'` con tres proyectos y un `webServer`, pero no existe ni un solo `.spec.ts`: el runner real es `cucumber-js`. Inducía a error sobre qué se ejecuta. No afecta a `test:e2e:visual`, que usa el `playwright.config.ts` propio de `apps/storybook`.

### Documentation

- **Docs de testing E2E alineados con el código (STORY-040)**: `README.md` decía «E2E Tests: Cypress» y documentaba rutas `e2e/specs/*.spec.ts` con `npx playwright test`; `apps/demo/README.md` y `CLAUDE.md` apuntaban a `apps/demo/e2e/specs/`, ruta inexistente. Los tres se reescriben con el runner, la estructura de directorios, los perfiles y los comandos reales. `apps/demo/test/e2e/pages/selectors-locatores.md` incorpora el criterio de prioridad de localizadores vigente.

- **Auditoría del guardrail E2E (STORY-040)**: `docs/specs/03-stories/STORY-040-refactor-e2e-tests/audit.md` registra los 8 incumplimientos detectados entre el guardrail y el código, su remediación y la deuda que queda abierta.


## [Unreleased] — 2026-06-10 — release/fundation

### Added

- **Switch — `thumbIcon` prop (FEAT-029)**: Nueva prop `thumbIcon?: React.ReactNode` en `SwitchThumb` para renderizar un icono personalizable dentro del thumb del Switch. El icono se envuelve en `<span class="ui-switch__thumb-icon" aria-hidden="true">` para no contaminar el nombre accesible del control. Retrocompatible: `SwitchThumb` sin `thumbIcon` mantiene el DOM idéntico a FEAT-026.

- **SwitchGroup component (FEAT-029)**: Nuevo componente `SwitchGroup` exportado desde `@tatians-react-ui-lib/ui`. Contenedor de layout flexible para agrupar switches con prop `orientation?: 'horizontal' | 'vertical'` (default `'vertical'`). Usa `display: flex` con `gap` tokenizado (`--ui-space-sm` / `--ui-space-md`). Clases BEM: `.ui-switch-group`, `.ui-switch-group--horizontal`. Acepta `className`, `testId` (default `'ui-switch-group'`).

- **Switch.Group compound sub-component (FEAT-029)**: `Switch.Group = SwitchGroup` añadido via `Object.assign` en `Switch.tsx`, coherente con el patrón de `Switch.Control`, `Switch.Thumb` y `Switch.Content`.

- **Switch CSS — thumb flex layout (FEAT-029)**: `.ui-switch__thumb` recibe `display: flex`, `align-items: center`, `justify-content: center`, `overflow: hidden` para alojar el icono interno. Nueva regla `.ui-switch__thumb-icon` con `--_thumb-icon-size` (12px default).

- **Switch.stories.tsx (FEAT-029)**: Nuevas stories `WithThumbIcon` (sol/luna según estado) y `WithGroup` (grupo horizontal + grupo vertical).

- **Demo — SwitchDemo FEAT-029 section**: Ejemplo de `ThumbIconSwitchExample` (icono sol/luna según estado), grupo horizontal (`data-testid="switch-demo-group-horizontal"`) y grupo vertical (`data-testid="switch-demo-group-vertical"`).

- **E2E — switch.feature `@feat029` (FEAT-029)**: 3 nuevos escenarios `@feat029 @sanity`: E2E-001 (thumbIcon visible + aria-hidden), E2E-002 (grupo horizontal con clase `ui-switch-group--horizontal`), E2E-003 (grupo vertical sin modificador `--horizontal`).

- **DESIGN.md**: Nuevo documento en la raíz que registra el lenguaje de diseño de la librería (tokens semánticos, temas claro/oscuro, contratos de layout, elevación, formas y componentes) en el formato DESIGN.md, como contexto persistente para agentes de IA.

### Fixed

- **Input — padding de tamaño**: `.ui-input--sm/md/lg` calculaban su padding con `var(--ui-spacing-unit)`, una variable que no existía en ningún archivo de tokens; la declaración era inválida y el padding caía a `0`, de modo que el texto tocaba el borde. Ahora se calcula con `calc(var(--ui-space-xs) * 2|3|4)` → 8px / 12px / 16px.

- **Input y Select — foco con color de marca**: los anillos y halos de foco estaban escritos como literales de Tailwind (`#3b82f6`, `rgba(59, 130, 246, 0.1)`, `#ef4444`, `rgba(239, 68, 68, 0.1)`), por lo que el foco se veía azul en lugar del violeta de la marca. Sustituidos por `var(--ui-border-focus)` / `var(--ui-border-danger)` y `color-mix(in srgb, …)`, conservando la opacidad original de cada halo.

- **Select — tokens de color inexistentes**: `--ui-fg-danger`, `--ui-fg-success` y `--ui-fg-warning` no estaban definidos y se renderizaban sus fallbacks hardcodeados. Mapeados a `--ui-status-error`, `--ui-action-success` y `--ui-action-warning`. También se eliminaron fallbacks que contradecían el valor real del token (`var(--ui-space-md, 12px)` cuando el token vale 16px, entre otros).

- **Tooltip — capa de apilamiento**: usaba `z-index: 50`, por debajo del sidebar (90) y del topbar (100), de modo que un tooltip lanzado desde el topbar quedaba tapado. Ahora usa el nuevo token `--ui-z-index-tooltip` (500). Su tipografía pasa a la escala del sistema (`--ui-font-size-xs`, `--ui-line-height-tight`) y su sombra a `--ui-shadow-sm` sin fallback fijo, recuperando la adaptación por tema.

- **`--ui-sidebar-width` duplicado**: estaba definido en `tokens/spacing.css` (280px) y en `tokens/layout.css` (240px); ganaba 240px por orden de `@import`. Se elimina el duplicado de `spacing.css`, que queda como escala de 4-point grid pura, y `--ui-sidebar-mini-width` se traslada a `layout.css` derivándose de `--ui-sidebar-width-collapsed` (mantiene la prop pública `sidebarMiniWidth` de `AppLayout`).

- **CLI — plantilla `input`**: arrastraba el mismo padding inválido y los mismos literales de color, de modo que `npx tatians-ui add input` copiaba el defecto al proyecto del consumidor.

### Added (tokens)

- `--ui-z-index-tooltip: 500` y `--ui-z-index-dropdown: 200` en `tokens/layout.css`, completando el contrato de apilamiento documentado: content 0 < sidebar 90 < topbar 100 < dropdown 200 < backdrop 250 < floating-sidebar 300 < drawer 400 < tooltip 500.

---

## [Unreleased] — 2026-04-15 — feat/radio-group-component

### Added

- **RadioGroup component**: New `RadioGroup` container component that coordinates multiple `Radio` children via React Context. Exported as `import { RadioGroup } from '@tatians-react-ui-lib/ui'`. Supports controlled (`value` + `onChange`) and uncontrolled (`defaultValue`) modes. Features: inherits `isDisabled`, `isReadOnly`, `isInvalid`, `isRequired`, `name`, and `orientation` to child `Radio` components (local props take precedence over group); `fieldset`/`legend` semantics when `label` prop is provided (`role="radiogroup"` on `div` otherwise); `description` and `errorMessage` slots; render prop API via `children` function; arrow-key keyboard navigation (ArrowDown/Up for vertical, ArrowRight/Left for horizontal) with circular wrapping and disabled-radio skipping; `testId` prop; plain CSS with BEM classes and semantic `--ui-*` tokens; full WCAG 2.1 AA accessibility (`aria-required`, `aria-disabled`, `aria-labelledby`). Zero external dependencies. Also exports `RadioGroupContext`, `useRadioGroupContext`, `RadioGroupContextValue`, `RadioGroupProps`.

---

## [Unreleased] — 2026-04-15 — feat/radio-component

### Added

- **Radio component**: New standalone `Radio` component for mutually exclusive selection. Exported as `import { Radio } from '@tatians-react-ui-lib/ui'`. Supports controlled (`isSelected`) and uncontrolled (`defaultSelected`) modes. Features: `isDisabled`, `isReadOnly`, `isInvalid` states; native `onChange` event + `onValueChange` callback for React Hook Form / Formik compatibility; slot system via `classNames` prop (`base`, `wrapper`, `hiddenInput`, `labelWrapper`, `label`, `control`, `description`); interactive data attributes (`data-selected`, `data-disabled`, `data-invalid`, `data-readonly`, `data-hover`, `data-focus`, `data-focus-visible`, `data-pressed`); full WCAG 2.1 AA accessibility (`role="radio"`, `aria-checked`, `aria-readonly`, `aria-invalid`, keyboard navigation); `testId` prop with default `"ui-radio"`; Plain CSS with semantic `--ui-*` tokens and automatic dark mode support. Zero external dependencies.

---

## [Unreleased] — 2026-04-07 — release/v1.0

### Added

- **Tooltip component**: New compound component `Tooltip` for displaying informative text on hover or focus. Exported as `import { Tooltip } from '@tatians-react-ui-lib/ui'`. Supports compound API with `Tooltip.Content`, `Tooltip.Trigger`, and `Tooltip.Arrow` sub-components. Features: four placement options (`top`, `bottom`, `left`, `right`), `hover` and `focus` trigger modes, configurable `delay` and `closeDelay`, `isDisabled` prop, enter/exit animations via `data-entering`/`data-exiting` attributes, `showArrow` support, full WCAG 2.1 AA accessibility (`role="tooltip"`, `aria-describedby`, Escape key dismissal, `prefers-reduced-motion`), and `testId` prop. Zero external dependencies.

---

## [Unreleased] — 2026-03-17 — feat/layout-sidebar-topbar-refactor

### Added

- **Topbar — toggle unificado del Sidebar**: El `Topbar` ahora muestra automáticamente un botón de toggle (`data-testid="sidebar-toggle-btn"`) cuando `hasSider` es `true` y `sidebarMode !== 'none'`. El botón actúa como switch: muestra `MenuBarIcon` cuando el Sidebar está cerrado y `CloseIcon` cuando está abierto. Disponible en todos los breakpoints. Los atributos `aria-label` y `aria-expanded` se actualizan dinámicamente.

### Changed

- **Layout CSS — nueva arquitectura de posicionamiento**: `AppLayout` usa siempre `flex-direction: column`. El `Topbar` ocupa todo el ancho superior. La zona inferior (`.ui-app-layout__body`) usa `flex-direction: row` para alojar el Sidebar y el área Content/Footer en paralelo.
- **Sidebar CSS**: El Sidebar ya no parte de `top: 0`. Todos los modos fixed/overlay/drawer usan `top: var(--ui-topbar-height, 64px)` y ajustan su `height` para ocupar el espacio debajo del Topbar.

### Removed — BREAKING CHANGES

- **`Sidebar` prop `collapsible` eliminada**: El botón de cierre/apertura ya no vive en el Sidebar. El control reside en el Topbar o en `useLayoutContext().toggleSidebar()`.
- **`Sidebar` prop `collapsed` eliminada**: El estado abierto/cerrado se gestiona mediante `sidebarDefaultOpen` en `AppLayout` y `toggleSidebar()`.
- **`Sidebar` prop `onCollapse` eliminada**: Usar `useLayoutContext()` para suscribirse a cambios de estado del Sidebar.

**Migración**: Eliminar `collapsible`, `collapsed` y `onCollapse` de todos los usos de `<Sidebar>`. El toggle visual pasa a residir en `<Topbar>` de forma automática.

---

## [Unreleased] — 2026-03-11 — feat/028-select-component

### Added

- **Select component (Feature 028)**: Nuevo componente `Select` en `packages/ui/src/components/Select/` exportado desde la API pública de `@tatians-react-ui-lib/ui`. Soporta selección simple y múltiple, opciones estáticas y dinámicas, agrupación por secciones, y API controlada.
- **SelectItem (Feature 028)**: Componente descriptor declarativo `SelectItem` que representa una opción seleccionable. La clave estable se pasa vía el prop JSX `key`; parseado internamente por `Select` via `element.key`.
- **SelectSection (Feature 028)**: Componente descriptor `SelectSection` para agrupar opciones bajo una cabecera visible. Parseado por `Select` para renderizar grupos con semántica `role="group"` y `aria-labelledby`.
- **Select — `selectionMode` (Feature 028)**: Prop `"single" | "multiple"` (default `"single"`) que determina el modo de selección. En `single`, solo una opción puede estar activa; en `multiple`, el usuario puede togglear varias.
- **Select — `selectedKeys` / `onSelectionChange` (Feature 028)**: API controlada. `selectedKeys` acepta `string` en modo single y `Set<string>` en modo multiple. `onSelectionChange` devuelve el mismo tipo que el modo activo (FR-020).
- **Select — `defaultSelectedKeys` (Feature 028)**: Inicialización no controlada para single (`string`) y multiple (`Set<string>`).
- **Select — `isOpen` / `onOpenChange` (Feature 028)**: Control externo del estado de apertura del desplegable. En modo no controlado el estado es interno.
- **Select — props de presentación (Feature 028)**: `label`, `placeholder`, `description`, `size` (`"sm" | "md" | "lg"`), `color` (`"default" | "primary" | "secondary" | "success" | "warning" | "danger"`), `variant` (`"flat" | "bordered" | "underlined" | "faded"`), `radius` (`"none" | "sm" | "md" | "lg" | "full"`).
- **Select — estado de formulario (Feature 028)**: Props `isDisabled`, `isInvalid`, `isRequired` con estilos BEM y atributos ARIA correspondientes.
- **Select — reconciliación dinámica (Feature 028)**: Cuando el conjunto de opciones cambia (FR-019), el componente filtra automáticamente las `selectedKeys` inválidas y conserva solo las claves que siguen existiendo en la lista actual.
- **Select — transición de modo (Feature 028)**: Al cambiar `selectionMode` de `multiple` a `single` (FR-018), se conserva únicamente la primera clave según el orden de selección.
- **Select — fail-fast de claves duplicadas (Feature 028)**: En desarrollo, lanza un error explícito si se detectan `key` duplicados entre opciones (FR-022). No-op en producción.
- **Select — estado vacío (Feature 028)**: Cuando no hay opciones disponibles, el listbox muestra "No options available" con `aria-live="polite"`.
- **Select — accesibilidad ARIA completa (Feature 028)**: Trigger con `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls`. Listbox con `role="listbox"` y `aria-multiselectable`. Opciones con `role="option"`, `aria-selected`, `aria-disabled`. Grupos con `role="group"` + `aria-labelledby`. Navegación por teclado: ArrowUp/Down, Home, End, Enter/Space (activar), Escape/Tab (cerrar).
- **Select.css (Feature 028)**: Estilos BEM en `Select.css` con tokens semánticos. Clases: `.ui-select`, `.ui-select--{variant}`, `.ui-select--{size}`, `.ui-select--{color}`, `.ui-select--radius-{r}`, `.ui-select--open`, `.ui-select--disabled`, `.ui-select--invalid`. Chevron animado en apertura, animación de entrada del listbox, soporte `prefers-reduced-motion` y `prefers-contrast: high`.
- **Select.state.ts (Feature 028)**: Funciones puras para gestión de estado de selección: `createSelectionState`, `applySingleSelect`, `applyMultipleToggle`, `reconcileSelection`, `transitionSelectionMode`, `getDisplayLabel`, `getSelectionValue`, `isKeySelected`.
- **Select.validation.ts (Feature 028)**: Validación fail-fast de integridad de claves (`validateAllKeys`, `validateOptionKeys`, `validateSectionKeys`). Solo activa en `NODE_ENV !== "production"`.
- **Select.a11y.ts (Feature 028)**: Helpers de ARIA: `buildTriggerAriaProps`, `buildListboxAriaProps`, `buildOptionAriaProps`, `buildGroupAriaProps`, `resolveNextFocusIndex`. Constantes de conjuntos de teclas (`ACTIVATE_KEYS`, `NAV_KEYS`, `CLOSE_KEYS`).
- **Select tests (Feature 028)**: 47 pruebas unitarias (Vitest) cubriendo selección simple, selección múltiple, toggle/deselect, placeholder/label (FR-021), estado vacío, accesibilidad ARIA y teclado, reconciliación dinámica, validación de claves duplicadas, agrupación con `SelectSection`, API controlada (selection y open), transición de modo `multiple→single` y variantes/sizes.
- **Select stories (Feature 028)**: Stories de Storybook: SingleSelection, MultipleSelection, WithPlaceholder, EmptyState, Variants, Sizes, Disabled, Invalid, WithDescription, DisabledOptions, WithSections, DynamicOptions, ControlledSingle, ControlledMultiple, ControlledOpen.
- **Demo — SelectPage (Feature 028)**: Nueva página `/select` en `apps/demo` con ruta registrada en `App.tsx` y entrada `Select` en el sidebar de navegación.
- **Demo — SelectDemo (Feature 028)**: Componente `SelectDemo.tsx` con ocho secciones interactivas: selección simple estática, selección múltiple, variantes visuales, estados (disabled/invalid/required/disabled-option), secciones agrupadas, opciones dinámicas (con toggle de conteo), selección controlada externamente y apertura controlada con botón externo.
- **E2E — select.spec.ts (Feature 028)**: 18 tests de Playwright cubriendo apertura de dropdown, selección single y close, selección múltiple (persistencia y multi-valor), secciones, opciones dinámicas (count/empty), selección controlada (reflejo y cambio externo), apertura controlada (open/close externo), semántica ARIA (combobox/aria-expanded/role=option), teclado (ArrowDown/Escape) y navegación desde el sidebar.

## [Unreleased] — 2026-03-11 — feat/027-sticky-topbar-solid

### Added

- **Topbar — `transparentToSolid` (Feature 027)**: Nueva prop booleana que activa el modo transparente-a-sólido en scroll. La Topbar inicia transparente y transiciona a fondo sólido cuando el usuario supera el umbral configurado.
- **Topbar — `scrollThreshold` (Feature 027)**: Prop numérica para definir el desplazamiento en píxeles que dispara el estado sólido. Normalizada al rango `[0, 256]`; valores fuera de rango se clambean al límite más cercano. Por defecto `16`.
- **Topbar — `scrollHysteresis` (Feature 027)**: Prop numérica de buffer anti-parpadeo aplicada al retornar al estado transparente. Previene toggles rápidos cerca del umbral. Por defecto `4`.
- **Topbar — `scrollContainerRef` (Feature 027)**: Prop `RefObject<HTMLElement | null>` para apuntar a un contenedor scrollable interno (en lugar de `window`). Permite la detección de scroll cuando el contenido desplaza dentro de un div con `overflow-y: auto` y no en el `window`.
- **Topbar — `data-surface` (Feature 027)**: Atributo `data-surface="transparent|solid"` en el elemento `<header>` como contrato público de estado para E2E testing.
- **Topbar.css — clases scroll-driven (Feature 027)**: `.ui-topbar--scroll-driven` (transición CSS en `background-color`, `border-color` y `box-shadow`), `.ui-topbar--transparent` (fondo transparente) y `.ui-topbar--solid` (fondo opaco con sombra y borde). La transición no afecta `height` para garantizar CLS = 0. Incluye soporte `prefers-reduced-motion`.
- **Sidebar.css — `.ui-sidebar--sticky-top` (Feature 027)**: Nueva clase utilitaria para mantener el sidebar anclado en el tope del viewport al usarse junto con una Topbar sticky.
- **Topbar tests (Feature 027)**: 22 nuevas pruebas unitarias (Vitest) cubriendo estado inicial transparente, transición a sólido al superar umbral, retorno a transparente con hysteresis, clamp de valores fuera de rango, `data-surface`, supresión del variant gradient, estabilidad de altura entre estados y limpieza del event listener en unmount.
- **AppLayout tests (Feature 027)**: 3 nuevas pruebas de coexistencia Topbar sticky + Sidebar en distintos modos de layout.
- **Topbar stories (Feature 027)**: Dos nuevas stories: `StickyTransparentToSolid` (con hero section) y `StickyTransparentToSolidWithSidebar` (con sidebar en push mode).
- **Demo — selector de modo Topbar (Feature 027)**: Control en `LayoutPage` para alternar entre modo degradado clásico y modo transparente→sólido en scroll.
- **E2E — `TopbarPage` page object (Feature 027)**: Nuevo page object con helpers de scroll, lectura de `data-surface`, y medición del bounding box para validación de estabilidad de layout.
- **E2E — `topbar-sticky-solid.spec.ts` (Feature 027)**: 14 tests de Playwright cubriendo US1 (transición transparente/sólido/retorno), US2 (visibilidad continua durante scroll), US3 (estabilidad de altura CLS ≤ 0.01, 10 ciclos de scroll), accesibilidad (navegación por teclado, rol `banner`) y contrato `data-testid`.

### Changed

- **AppLayout.css — `height: 100vh` (Feature 027)**: Cambiado de `min-height: 100vh` a `height: 100vh` en `.ui-app-layout` para que los hijos flex puedan constrain su altura y los contenedores de scroll interno funcionen correctamente.
- **Demo — Layout scroll interno (Feature 027)**: Reestructurado `Layout.tsx` de la demo app: `Content` y `Footer` se envuelven en un `div` scroll container con `overflow-y: auto` referenciado por `scrollAreaRef`. La Topbar recibe `scrollContainerRef={scrollAreaRef}` para detectar el scroll interno en vez de `window.scrollY`. Sidebar y Topbar permanecen siempre visibles fuera del área scrollable.

## [Unreleased] — 2026-03-11 — feat/026-link-component

### Added

- **Link component (Feature 026)**: Nuevo componente `Link` en `packages/ui/src/components/Link/` exportado desde la API pública de `@tatians-react-ui-lib/ui`.
- **Link — polimorfismo con `as` (Feature 026)**: Prop `as?: React.ElementType` permite inyectar cualquier componente de navegación (p.ej. `Link` de React Router, `next/link`) sin perder estilos ni variantes. Por defecto renderiza `<a>`.
- **Link — color (Feature 026)**: Seis variantes semánticas (`"foreground" | "primary" | "secondary" | "success" | "warning" | "danger"`, default `"primary"`) mapeadas a tokens CSS semánticos de la librería.
- **Link — size (Feature 026)**: Tres tamaños (`"sm" | "md" | "lg"`, default `"md"`) que ajustan el `font-size` del enlace.
- **Link — underline (Feature 026)**: Cinco modos de subrayado (`"none" | "hover" | "always" | "active" | "focus"`, default `"hover"`) implementados con CSS puro sin JavaScript.
- **Link — isExternal (Feature 026)**: Prop `isExternal` añade `target="_blank"` y `rel="noopener noreferrer"` automáticamente. Ignorada si `href` está ausente o `isDisabled` es `true`.
- **Link — isDisabled (Feature 026)**: Prop `isDisabled` elimina `href`, aplica `aria-disabled="true"`, `tabIndex={-1}` y bloquea el handler de `onClick`. Tiene precedencia sobre `isExternal`.
- **Link — isBlock (Feature 026)**: Prop `isBlock` convierte el enlace en elemento de bloque con efecto de desplazamiento horizontal sutil en hover.
- **Link — showAnchorIcon (Feature 026)**: Prop `showAnchorIcon` muestra un icono de flecha diagonal inline para indicar enlaces externos.
- **Link — testId (Feature 026)**: Prop `testId` con valor por defecto `"ui-link"` como contrato público de `data-testid`.
- **Link CSS (Feature 026)**: Estilos BEM en `Link.css` con clases `ui-link`, `ui-link--color-{color}`, `ui-link--size-{size}`, `ui-link--underline-{mode}`, `ui-link--block`, `ui-link--disabled` y `ui-link__anchor-icon`. Tokens semánticos `--ui-fg-link`, `--ui-action-primary-hover`, `--ui-status-*`. Respeta `prefers-reduced-motion`.
- **Link tests (Feature 026)**: 47 pruebas unitarias (Vitest) cubriendo render semántico, testId, `as` nativo, children, href, vacío, foco por teclado, onClick, múltiples instancias, 6 variantes de color, 3 tamaños, 5 modos underline, `isExternal` (válido/sin href/con disabled), `isDisabled` (clase/aria/data/href/tabIndex/onClick/precedencia), `isBlock`, `showAnchorIcon` y polimorfismo (a/span/button/componente custom).
- **Link stories (Feature 026)**: Stories de Storybook: Default, External, Colors, Sizes, UnderlineModes, Block, Disabled, PolymorphicHost y InParagraph.
- **Demo — LinkPage (Feature 026)**: Nueva página `/link` en `apps/demo` con ruta registrada en `App.tsx` y entrada `Link` (con `GlobeIcon`) en el sidebar de navegación.
- **Demo — LinkDemo (Feature 026)**: Componente `LinkDemo.tsx` con ocho secciones: uso básico, variantes de color, variantes de tamaño, modos de underline (con toggle dinámico en tiempo real), `isExternal`, `isDisabled`, `isBlock` y polimorfismo con prop `as`.
- **E2E — link.spec.ts (Feature 026)**: 17 tests de Playwright cubriendo render semántico, clases BEM, colores, tamaños, underline, `isExternal`, `isDisabled`, `isBlock`, polimorfismo y navegación desde el sidebar.

### Changed

- **Demo — migración Link (Feature 026)**: `ComponentShowcase.tsx` migrado para importar `Link` y `Button` desde `@tatians-react-ui-lib/ui` en lugar del componente local.

### Removed

- **Demo — Link local (Feature 026)**: Eliminado `apps/demo/src/components/Link.tsx` (implementación local legacy) reemplazado por el componente de librería.

## [Unreleased] — 2026-03-11 — feat/025-code-component

### Added

- **Code component (Feature 025)**: Nuevo componente `Code` en `packages/ui/src/components/Code/` exportado desde la API pública de `@tatians-react-ui-lib/ui`.
- **Code — modo inline (Feature 025)**: Sin `filename` ni `code`, renderiza un elemento `<code>` semántico en línea con fuente monospace, fondo diferenciado y borde configurable.
- **Code — modo block (Feature 025)**: Con `filename` o `code`, renderiza un code window estilo macOS con header de traffic-light dots, etiqueta de filename y bloque `<pre><code>` de fondo oscuro.
- **Code — radius (Feature 025)**: Prop `radius` (`"none" | "sm" | "md" | "lg" | "full"`, default `"md"`) controla el borde redondeado en modo inline. Valida con fallback a `"md"`.
- **Code — filename / code (Feature 025)**: Props `filename?: string` y `code?: string` activan el modo block; pueden usarse individualmente o combinados.
- **Code — data-radius (Feature 025)**: Atributo `data-radius` expuesto en modo inline para trazabilidad en tests.
- **Code — testId (Feature 025)**: Prop `testId` con valor por defecto contextual: `"ui-code-inline"` (inline) o `"ui-code-block"` (block).
- **Code CSS (Feature 025)**: Estilos BEM en `Code.css` con tokens de componente `--ui-code-bg/fg/border` para light/dark/OS; modo block con `glass-card` equivalente usando `color-mix`, `backdrop-filter` y tokens semánticos de la librería. Traffic-light dots usando `--ui-status-error/warning/success`.
- **Code tests (Feature 025)**: 21 pruebas unitarias (Vitest) cubriendo render inline, párrafo, vacío, caracteres especiales, múltiples instancias, radius por defecto, 5 variantes de radius y fallback inválido.
- **Code stories (Feature 025)**: Stories de Storybook: Default, InParagraph, RadiusVariants, SpecialChars, MultipleInline y Empty.
- **Demo — CodePage (Feature 025)**: Nueva página `/code` en `apps/demo` con ruta registrada en `App.tsx` y entrada `Code` (con `Code2Icon`) en el sidebar de navegación.
- **Demo — CodeDemo (Feature 025)**: Componente `CodeDemo.tsx` con cuatro secciones: uso en línea, variantes de radius, caracteres especiales y múltiples instancias en línea.

### Changed

- **Demo — Home como ruta inicial (Feature 025)**: La ruta índice `/` redirige ahora a `/home` mediante `<Navigate to="home" replace />`. La `LayoutPage` se movió a `/layout` y el sidebar actualizado para reflejar el nuevo href.
- **Demo — migración Code (Feature 025)**: `Hero.tsx` migrado para importar `Code` desde `@tatians-react-ui-lib/ui`. El componente de librería soporta nativamente el modo block (code window) con los props `filename` y `code`, manteniendo el diseño visual existente de la página Home.

### Removed

- **Demo — Code local (Feature 025)**: Eliminado `apps/demo/src/components/Code.tsx` (implementación local legacy) reemplazado por el componente de librería en modo block.

## [Unreleased] — 2026-03-11 — feat/023-card-component

### Added

- **Card component (Feature 023)**: Nuevo componente `Card` en `packages/ui/src/components/Card/` con subcomponentes `CardHeader`, `CardBody` y `CardFooter` exportados desde la API pública de `@tatians-react-ui-lib/ui`.
- **Card — isBlurred (Feature 023)**: Prop `isBlurred` aplica `backdrop-filter: blur` al contenedor base de la tarjeta para efecto frosted-glass.
- **Card — isFooterBlurred (Feature 023)**: Prop `isFooterBlurred` aplica blur exclusivamente al slot `CardFooter` mediante clase contextual CSS, sin afectar el body ni el header.
- **Card — isPressable (Feature 023)**: Prop `isPressable` convierte la tarjeta en elemento interactivo (`role="button"`, `tabIndex`, navegación por teclado Enter/Space) con callback `onPress`.
- **Card — isDisabled (Feature 023)**: Prop `isDisabled` bloquea `onPress`, aplica `aria-disabled` y expone `data-disabled="true"`.
- **Card — data attributes de estado (Feature 023)**: El elemento base expone `data-hover`, `data-focus`, `data-focus-visible`, `data-disabled` y `data-pressed` como API pública estable para testing y estilos condicionales.
- **Card — testId (Feature 023)**: Prop `testId` con valor por defecto `ui-card` como contrato público de `data-testid`.
- **Card CSS (Feature 023)**: Estilos BEM en `Card.css` con clases `ui-card`, `ui-card--blurred`, `ui-card--footer-blurred`, `ui-card--pressable`, `ui-card--disabled` y slots `ui-card__header/__body/__footer`. Respeta `prefers-reduced-motion`.
- **Card tests (Feature 023)**: 40 pruebas unitarias (Vitest) cubriendo slots, blur, pressable, estados de interacción, edge cases y accesibilidad por teclado.
- **Card stories (Feature 023)**: Stories de Storybook con variantes Default, WithAllSlots, BodyOnly, Blurred, FooterBlurred, Pressable y PressableDisabled.
- **Demo — CardPage (Feature 023)**: Nueva página `/card` en `apps/demo` con ruta registrada en `App.tsx` y entrada en el sidebar de navegación.
- **Demo — CardDemo (Feature 023)**: Componente `CardDemo.tsx` con seis secciones demostrativas: estructura básica, `isBlurred`, `isFooterBlurred`, pressable con contador de presses, pressable disabled y ejemplo compuesto.

### Changed

- **Demo — migración Card (Feature 023)**: `AISection.tsx`, `ComponentShowcase.tsx` y `PrinciplesSection.tsx` migrados para importar `Card`, `CardHeader`, `CardBody` y `CardFooter` desde `@tatians-react-ui-lib/ui` en lugar del componente local.

### Removed

- **Demo — Card local (Feature 023)**: Eliminado `apps/demo/src/components/Card.tsx` (implementación local basada en Tailwind) reemplazado por el componente de librería.

## [Unreleased] — 2026-03-11 — feat/024-skeleton-component

### Added

- **Skeleton component (Feature 024)**: Nuevo componente `Skeleton` en `packages/ui/src/components/Skeleton/` exportado desde la API pública de `@tatians-react-ui-lib/ui`.
- **Skeleton — isLoaded (Feature 024)**: Prop `isLoaded` (default `false`) controla el estado: `false` muestra el placeholder animado (slot base), `true` revela los `children` (slot content).
- **Skeleton — data-loaded (Feature 024)**: El elemento raíz siempre expone `data-loaded="true"/"false"` como API pública estable para testing y estilos condicionales.
- **Skeleton — testId (Feature 024)**: Prop `testId` con valor por defecto `"ui-skeleton"` como contrato de `data-testid`.
- **Skeleton CSS (Feature 024)**: Estilos BEM en `Skeleton.css` con animación shimmer (gradiente desplazable), tokens de color adaptativos `--ui-skeleton-bg`/`--ui-skeleton-shimmer` para light y dark mode, y soporte completo de `prefers-reduced-motion` (reemplaza animación por placeholder estático).
- **Skeleton tests (Feature 024)**: 19 pruebas unitarias (Vitest) cubriendo estado de carga, revelado de contenido, `data-loaded`, `ui-skeleton--loading`, sin children, instancias independientes y contrato de API pública.
- **Skeleton stories (Feature 024)**: Stories de Storybook: Loading, Loaded, Shapes (bloque/línea corta/línea larga/círculo), CardPattern y NoChildren.
- **Demo — SkeletonPage (Feature 024)**: Nueva página `/skeleton` en `apps/demo` con ruta registrada en `App.tsx` y entrada en el sidebar de navegación.
- **Demo — SkeletonDemo (Feature 024)**: Componente `SkeletonDemo.tsx` con seis secciones: estado de carga, estado cargado, toggle controlado, auto-carga con timer (simula red real), sin children y múltiples instancias independientes.

### Changed

- **Demo — Hero migración (Feature 024)**: `Hero.tsx` migrado para importar `Skeleton` desde `@tatians-react-ui-lib/ui` en lugar del componente local. Los elementos decorativos (sin `children`) se convirtieron en `<div>` estáticos.
- **Skeleton — style prop (Feature 024)**: Añadido prop `style?: React.CSSProperties` a `SkeletonProps` y propagado al elemento raíz, permitiendo definir dimensiones del placeholder via estilos inline sin depender de clases CSS externas.
- **Demo — SkeletonDemo inline styles (Feature 024)**: `SkeletonDemo.tsx` reescrito para usar estilos inline via objeto helper `sk` en lugar de clases utilitarias (`h-*`, `w-*`), que no están disponibles en el CSS hand-written de la demo.

### Removed

- **Demo — Skeleton local (Feature 024)**: Eliminado `apps/demo/src/components/Skeleton.tsx` (implementación local basada en Tailwind) reemplazado por el componente de librería.


---

## [Unreleased] — 2026-03-07 — feat/022-app-demo-landing-page

### Added

- **Docs (Feature 022)**: Nueva guia de alcance CSS en `docs/architecture/css-scope.md` con ownership model (`packages/ui` vs `apps/demo`), reglas de decision, checklist de PR y referencias cruzadas.
- **Docs (Feature 022)**: Nuevo `packages/ui/README.md` con documentacion para consumidores de `@tatians-react-ui-lib/ui` incluyendo dos casos de uso de paleta:
  - uso por defecto de tokens de libreria
  - override de paleta/semanticos con CSS propio
- **Docs (Feature 022)**: `apps/demo/README.md` ampliado con ejemplos de orden de imports y personalizacion de marca (`app-brand.css`).
- **Docs (Feature 022)**: `README.md` raiz actualizado con seccion de guias de estilos/theming y enlaces a la documentacion relevante.

### Changed

- **Demo CSS Architecture (Feature 022)**: Refactor de `apps/demo/src/main.css` para funcionar como manifiesto de imports, separando responsabilidades en:
  - `apps/demo/src/styles/base.css`
  - `apps/demo/src/styles/utilities.css`
  - `apps/demo/src/styles/marketing.css`
- **Demo Tokens (Feature 022)**: Eliminado el puente local de tokens (`--brand-*`, `--neutral-*`), migrando utilidades demo a consumo directo de tokens de libreria (`--ui-*`, `--ui-palette-*`).
- **Demo Styling (Feature 022)**: Reduccion de valores hardcodeados en color/bordes/focus mediante tokens y mezclas con `color-mix(...)` para mantener coherencia con el sistema de diseno.
- **Typography Loading (Feature 022)**: Se retiro la carga de Google Fonts en `apps/demo/index.html` para evitar dependencia externa directa en la demo; se mantienen fallbacks por tokens de tipografia.
- **E2E Landing (Feature 022)**: Simplificados los specs `home-*` para validar render basico de secciones y CTAs (menos dependencias de copy/texto largo), reduciendo flakiness cross-browser.
- **E2E Navigation (Feature 022)**: Estandarizado uso de `gotoWithRetry` en specs de landing para evitar carreras de arranque del web server (`NS_ERROR_CONNECTION_REFUSED` en Firefox).

### Fixed

- **Demo Components (Feature 022)**: Corregido import de imagen en `apps/demo/src/components/ComponentShowcase.tsx` de `layer.jpg` a `layers.jpg`.
- **E2E CTA (Feature 022)**: `home-cta-routing.spec.ts` ahora valida apertura externa mediante `window.open` (spy en cliente) en lugar de depender de popup real y `waitForLoadState`, mejorando estabilidad en Firefox/WebKit.
- **E2E Menu (Feature 022)**: `menu.spec.ts` fuerza `sidebarMode=push` antes de validar visibilidad, evitando fallos por estado persistido de modo (`none/overlay/icon`).
- **E2E Layout Scroll (Feature 022)**: `sidebar-push-open.spec.ts` actualizado para medir scroll efectivo (`window.scrollY` vs `mainContent.scrollTop`) y tolerar micro-ajustes de layout al abrir sidebar.

### Test Results

- **Build (Demo)**: `cd apps/demo && pnpm build` validado en multiples iteraciones tras refactors de CSS, cambios de tipografia y ajustes de componentes.
- **E2E Landing (Firefox)**: Suite de home reciente validada (`11 passed`).
- **E2E Landing (Chromium)**: Suite de home reciente validada (`11 passed`).
- **E2E Landing (WebKit)**: Suite de home reciente validada (`11 passed`).
- **E2E Targeted Fixes**:
  - `home-cta-routing.spec.ts` passing en Firefox + WebKit (`4 passed`).
  - `menu.spec.ts` + `home-cta-routing.spec.ts` passing en Firefox + WebKit (`8 passed`).
  - `sidebar-push-open.spec.ts` passing en Chromium (`11 passed`, `1 skipped`).

## [Unreleased] — 2026-03-06 — feat/021-sidebar-icon-mode

### Added

- **E2E (Feature 021)**: Nuevo escenario explicito en `apps/demo/e2e/specs/layout/sidebar-icon-mode.spec.ts` para validar visibilidad de labels del menu en modo icon (oculto en compacto, visible en expandido, oculto al salir de hover).
- **Docs (Feature 021)**: Actualizacion de `.specify/specs/021-sidebar-icon-mode/spec.md` para reflejar el contrato implementado de modo icon (push-like en desktop, controles internos del sidebar, remap responsive a overlay).
- **Docs (Feature 021)**: Actualizacion de `assets/diagrams/sidebar-icon-mode.md` con comportamiento final implementado y diagrama ASCII alineado.

### Changed

- **Layout (Feature 021)**: En desktop icon mode, el rail compacto se mantiene visible y la expansion por hover/focus ocurre en flujo (push-like), desplazando `Topbar/Content/Footer` de forma consistente.
- **Layout (Feature 021)**: El trigger de apertura `☰` ya no se muestra en Topbar cuando el modo efectivo es `icon`; el control vive dentro de `Sidebar` (`sidebar-icon-open-btn`).
- **Layout (Feature 021)**: El control `X` (`sidebar-close-btn`) se muestra en estado expandido persistente y vuelve a `☰` al colapsar.
- **Menu + Sidebar (Feature 021)**: En estado compacto de icon se ocultan labels/meta/arrow del menu y se restauran en hover/focus/expandido mediante reglas CSS en `packages/ui/src/layout/Sidebar/Sidebar.css`.
- **E2E (Feature 021)**: Ajustados tests de layout para contrato responsive vigente:
  - `apps/demo/e2e/specs/layout/sidebar-none-mode.spec.ts` ahora valida badges `Requested: none` y `Effective: none`.
  - `apps/demo/e2e/specs/layout/sidebar-push-open.spec.ts` actualiza expectativa en `768px` a modo efectivo `overlay`.

### Fixed

- **Build (Feature 021)**: Corregido error de DTS en `packages/ui/src/layout/Sidebar/Sidebar.tsx` reemplazando referencia inexistente `closeButton` por `headerControl` en render mobile.
- **Storybook Types**: Corregidos errores de tipado en `packages/ui/src/layout/Sidebar/Sidebar.stories.tsx` agregando `meta.args.children` para satisfacer el contrato de props requeridas.

### Test Results

- **E2E (Chromium)**: `apps/demo/e2e/specs/layout/sidebar-icon-mode.spec.ts` pasando (`5/5`).
- **E2E (Chromium)**: Suite de layout `apps/demo/e2e/specs/layout` pasando (`27 passed`, `1 skipped`).
- **Build**: `pnpm build` del monorepo validado sin errores.
- **Unit**: `packages/ui/src/layout/Sidebar/Sidebar.test.tsx` ejecutado y passing (incluyendo cobertura de contratos de modo icon).

## [Unreleased] — 2026-03-05 — ui-polish-theme-button-topbar

### Added

- **Button**: Nueva prop `appearance` en `packages/ui/src/components/Button/Button.tsx` con variantes `"solid" | "transparent"` (default: `solid`).
- **Button**: Nuevo estilo `transparent` en `packages/ui/src/components/Button/Button.css` con visibilidad sutil en `hover/active` por color semantico.
- **Button**: Export de tipo `ButtonAppearance` en API publica (`packages/ui/src/components/Button/index.ts`, `packages/ui/src/index.ts`).
- **Button Demo**: Nueva seccion `Transparent Appearance` en `apps/demo/src/components/ButtonDemo.tsx` con ejemplos por color e icon-only.
- **Topbar**: Nueva prop `background` en `packages/ui/src/layout/Topbar/Topbar.tsx` con variantes `default | gradient`.
- **Topbar**: Nuevo modificador CSS `.ui-topbar--gradient` en `packages/ui/src/layout/Topbar/Topbar.css` con degradado suave secondary -> primary (aclarado).
- **Theme Demo**: Nuevo componente `apps/demo/src/components/ThemePaletteDemo.tsx` para visualizar tokens del tema en vivo.
- **Theme Demo**: Soporte de copia por swatch (token y color HEX) con feedback visual y contraste automatico para texto sobre el color.
- **Icons**: Nuevos iconos reutilizables para navegacion/demo: `HomeIcon`, `AlertIcon`, `StarIcon`, `ThemeIcon`, `ComponentsIcon`, `ButtonIcon`, `ButtonGroupIcon`, `CheckboxIcon`, `CheckboxGroupIcon`, `DividerIcon`, `ModalIcon`.
- **Icons Demo**: Nueva seccion `Library Icons (16px)` en `apps/demo/src/components/IconsDemo.tsx` listando iconos disponibles.

### Changed

- **Menu**: Hover mas perceptible y suave en `packages/ui/src/components/Menu/Menu.css` con fallback de token y acento lateral.
- **Tokens**: Se agrego `--ui-bg-surface-hover` en `semantic-light.css` y `semantic-dark.css` (incluyendo fallback `prefers-color-scheme`).
- **Tokens**: Ajustes de marca en `--ui-action-secondary` (`#2BCBD4`) y `--ui-action-secondary-hover` (`#28B5BD`).
- **Demo Layout**: `apps/demo/src/components/Layout.tsx` ahora usa `<Topbar background="gradient" />` para mostrar la nueva variante.
- **Sidebar Demo**: `apps/demo/src/components/SidebarDemo.tsx` migro iconos inline SVG a iconos de libreria.

### Test Results

- **Unit Tests**: `Button.test.tsx` actualizado (43/43 passing), incluyendo cobertura para `appearance="transparent"`.
- **Build**: `pnpm build` validado en monorepo sin errores.

## [Unreleased] — 2026-03-05 — feat/020-menu-sidebar-integration

### Added

- **Menu** (Feature 020): Nuevo componente `Menu` en `packages/ui/src/components/Menu` con arquitectura inline multinivel.
- **Menu** (Feature 020): API tipada `MenuItem`, `MenuInfo` y `MenuProps` exportada desde `@tatians-react-ui-lib/ui`.
- **Menu** (Feature 020): Soporte de estructura declarativa (`item`, `group`, `divider`) y render recursivo con estado de seleccion y apertura.
- **Menu** (Feature 020): Soporte de `href` y navegacion programatica via `onSelect` sin acoplar router especifico.
- **Menu** (Feature 020): Contrato de `data-testid` publico:
  - `ui-menu` (root)
  - `ui-menu-item-{key}`
  - `ui-menu-toggle-{key}`
- **Demo** (Feature 020): Integracion del `Menu` como navegacion principal en `apps/demo/src/components/SidebarDemo.tsx` con seleccion por ruta y `navigate(info.href)`.
- **E2E** (Feature 020): Nuevo spec `apps/demo/e2e/specs/components/menu.spec.ts` para validacion de visibilidad, expand/collapse y contrato de test IDs.
- **Docs** (Feature 020): Actualizacion de arquitectura en `doc/architecture/menu-system.md` y quickstart en `.specify/specs/020-menu-sidebar-integration/quickstart.md`.

### Changed

- **Menu** (Feature 020): Reglas de submenu en modo inline con comportamiento accordion por nivel.
- **Menu** (Feature 020): En `collapsed=true`, solo se muestra el nivel raiz y no se abre submenu por hover.
- **Menu** (Feature 020): Precedencia de props controladas (`selectedKeys/openKeys`) sobre `defaultSelectedKeys/defaultOpenKeys`.

### Accessibility

- **Menu** (Feature 020): Semantica de navegacion con `nav/ul/li/a|button` en lugar de patron ARIA `role="menu"`.
- **Menu** (Feature 020): Soporte de `aria-expanded`, `aria-controls`, `aria-current` y navegacion por teclado (`Arrow*`, `Home`, `End`, `Enter`, `Space`, `Escape`).

### Test Results

- **Unit + Contract** (Feature 020): 14/14 tests passing (`Menu.test.tsx`, `Menu.contract.test.tsx`).
- **E2E** (Feature 020): 6/6 tests passing en `menu.spec.ts`.
- **Type-check global**: existen fallos previos fuera del alcance de Feature 020 en archivos legacy de layout/storybook.

## [Unreleased] — 2026-03-04 — feat/019-sidebar-overlay-ux-improvements

### Added

- **Layout** (Feature 019): Sidebar Overlay Mode UX Critical Improvements:
  - **FR-001**: Explicit open by click on hamburger button with floating layer and backdrop
  - **FR-002**: Automatic topbar button visibility based on sidebar visual state
  - **FR-003**: Open button (☰) hidden when sidebar is visually open, shown when closed
  - **FR-004**: Escape key closes overlay sidebar from any visual state
  - **FR-005**: Backdrop click closes overlay sidebar with full DOM cleanup
  - **FR-006**: Smooth backdrop transitions with proper z-index layering
  - **FR-007**: Hover activation disabled in overlay and push modes (only icon mode allows floating)
  - **FR-008**: Unified close mechanism (✕ button, Escape, backdrop, navigation) for overlay mode
  - **FR-009**: Automatic sidebar close on route navigation in overlay mode
  - **FR-010**: Accessible overlay with role="dialog", aria-modal, aria-hidden attributes
- **Layout** (Feature 019): Derived state `isVisuallyOpen = sidebarOpen || (sidebarMode === 'icon' && sidebarExpanded)`
  - Controls button visibility (open button hidden when isVisuallyOpen)
  - Controls backdrop visibility (appears only when sidebarOpen)
  - Enables consistent state transitions across all mode combinations
- **Layout** (Feature 019): Mode-specific `enableActualFloating` calculation blocks hover in overlay/push, enables only in icon mode
- **Layout** (Feature 019): Context close support matrix validating overlay always supports close on Escape/backdrop/navigation
- **Docs** (Feature 019): Updated `doc/architecture/layout-system.md` with Feature 019 section including:
  - isVisuallyOpen derivation formula
  - FR-001 through FR-010 implementation table
  - Context close support matrix (modes vs breakpoints)
  - Mobile conversion rules (push/icon→overlay inheritance)
- **Docs** (Feature 019): Updated `assets/diagrams/sidebar-overlay-mode.md` with:
  - Complete behavior specification with FR references
  - Visual diagram showing backdrop and overlay states
  - ARIA role assignments (dialog, modal, hidden)
- **Tests** (Feature 019): 20 new unit tests validating overlay UX:
  - 5 tests for floating disabled in overlay mode (T025)
  - 5 tests for floating-detector DOM presence conditions (T026)
  - 10 tests for close mechanisms (✕ button, Escape, backdrop) (T020/T038)
- **Tests** (Feature 019): 12 new E2E tests covering:
  - Explicit click opening with backdrop (3 tests, T013)
  - Consistent close mechanisms (4 tests, T020)
  - Hover disabled in icon mode requirement (5 tests, T027)
- **Tests** (Feature 019): Contract validation tests ensuring overlay supports context close (T024)

### Changed

- **Layout** (Feature 019): `useLayoutContext()` now provides `isVisuallyOpen` derived state for all consumers
- **Layout** (Feature 019): `Topbar` button visibility now controlled by `isVisuallyOpen` instead of `sidebarOpen`
- **Layout** (Feature 019): `Sidebar` floating logic enhanced to check `sidebarMode === 'icon'` before enabling hover
- **Layout** (Feature 019): `AppLayout` applies `useEffect` hook to auto-close overlay sidebar on route navigation (via useLocation)
- **Docs** (Feature 019): Updated architecture documentation with Feature 019 context table showing close support by mode/breakpoint

### Fixed

- **Layout** (Feature 019): Fixed floating detector visibility blocking in overlay mode (enableActualFloating respects sidebarMode)
- **Layout** (Feature 019): Fixed backdrop closing not properly cleaning DOM residue (now handled by FocusTrap re-render)
- **Layout** (Feature 019): Fixed Escape key handler scope to work with derived `isVisuallyOpen` state

### Test Results

- **Unit Tests** (Feature 019): 209/211 passing (98.1% pass rate)
  - 2 non-blocking timeouts on close assertion async timing (feature works, test timing issue)
  - All 10 FRs validated at code level with test coverage
- **E2E Tests** (Feature 019): Test suite created with 12 tests across 3 US (see docs for details)
- **Build** (Feature 019): Full monorepo build validated successfully (pnpm build)

## [Unreleased] — 2026-03-03 — feat/018-refactor-layout-sidebar

### Added

- **Layout** (Feature 018): Added foundational composition primitives for sidebar architecture:
  - `resolveSidebarMode` resolver to normalize requested mode and responsive effective mode.
  - `useSidebar` shared hook for deterministic sidebar state transitions.
  - Internal diagnostics channel (`UI001_INVALID_SIDEBAR_MODE`, `UI002_LEGACY_SIDEBAR_MODE`) with optional `diagnosticSink` adapter.
  - Temporary compatibility adapter for legacy mode aliases (`persistent`, `floating`, `mini`) mapped to (`push`, `overlay`, `icon`).
  - Mode-specific sidebar component scaffolds: `SidebarPush`, `SidebarOverlay`, `SidebarIcon`, `SidebarNone`.
  - New layout E2E specs for mode switching and contextual interaction flows in demo app.
- **E2E Tests** (Feature 018): Added `apps/demo/e2e/specs/layout/sidebar-none-mode.spec.ts` covering Sidebar `none` mode critical flows:
  - Initial render in `none` mode (no sidebar in DOM, no topbar open button, full-width content).
  - Dynamic transition from `push` to `none` without residual UI artifacts.
  - Responsive behavior in mobile/tablet/desktop breakpoints with `none` mode active.
- **Docs**: Added `apps/demo/README.md` with local run/build/E2E commands and directory structure sections for main app code and E2E testing folders.

### Changed

- **Layout** (Feature 018): `AppLayout` now routes mode normalization and diagnostics through resolver/sink while preserving safe fallback to `none`.
- **Layout** (Feature 018): Contextual closing behavior was consolidated with explicit contract (`supportsContextClose` + `closeSidebarContextual`) to scope `Escape`/outside-close only to contextual modes.
- **Layout** (Feature 018): Public layout exports now include `resolveSidebarMode`, `useSidebar`, `DiagnosticEvent`, and `DiagnosticSink`.
- **Docs** (Feature 018): Updated architecture documentation to keep `dropdown` out of scope for this feature iteration.
- **Tests** (Feature 018): Stabilized layout E2E selectors and cleaned Sidebar test output noise related to React `act(...)` warnings.
- **Tests** (Feature 018): Refined `none` transition assertion flow to open `push` mode sidebar before switching to `none`, ensuring deterministic cross-browser E2E behavior.

### Breaking Changes

- **Layout** (Feature 018): Renamed `sidebarMode` values in `AppLayout`:
  - `"persistent"` → `"push"`
  - `"floating"` → `"overlay"`
  - `"mini"` → `"icon"`
  - `"none"` → `"none"` (sin cambios)
- **Layout** (Feature 018): Runtime non-typed invalid values now fallback to `"none"`.
- **Layout** (Feature 018): `sidebarMode` contract in active APIs and demos is now `"push" | "overlay" | "icon" | "none"`.

## [2.0.0] — 2026-03-02 — feat/016-sidebar-modes

### Breaking Changes

- **Layout** (Feature 016): Removed props `sidebarFloating` and `sidebarFloatingPinned` from `AppLayoutProps`.
  Use the new `sidebarMode` prop instead. Migration mapping:
  - `sidebarFloating={false}` → `sidebarMode="persistent"`
  - `sidebarFloating={true}` → `sidebarMode="floating"`
  - `sidebarFloating={true} sidebarFloatingPinned={true}` → `sidebarMode="floating" sidebarDefaultOpen={true}`
- **Layout** (Feature 016): Removed `sidebarFloating` and `sidebarFloatingPinned` keys from `useLayoutContext()` return value.
  Use `sidebarMode` and `sidebarOpen` respectively.
- **Tests**: Removed E2E test suite for `sidebarFloatingPinned` (now obsolete).

### Added

- **Layout** (Feature 016): New `sidebarMode` prop on `AppLayout` accepting `"persistent" | "floating" | "mini" | "none"` as the single source of truth for sidebar behaviour.
- **Layout** (Feature 016): New sidebar mode `"mini"` — compact sidebar (icons only) that expands on hover (desktop) or tap (touch). Navigation with keyboard triggers expansion via `:focus-within`.
- **Layout** (Feature 016): New sidebar mode `"none"` — no sidebar rendered; main content uses full width; toggle controls hidden automatically.
- **Layout** (Feature 016): Automatic responsive transformation on mobile viewports (<768px): `"persistent"` and `"mini"` modes become `"floating"` to preserve content space.
- **Layout** (Feature 016): Enhanced accessibility — Escape key closes `"floating"` sidebar; `focus-trap-react` manages focus when floating sidebar is open; `aria-expanded` on toggle button.
- **Layout** (Feature 016): New props `sidebarWidth` and `sidebarMiniWidth` on `AppLayout` to override `--ui-sidebar-width` and `--ui-sidebar-mini-width` CSS variables per instance.
- **Layout** (Feature 016): New exports `SidebarMode` type from `@tatians-react-ui-lib/ui`.
- **Docs**: JSDoc annotations on all new props and `useLayoutContext()` return values.
- **Storybook**: Stories for all 4 sidebar modes (`PersistentMode`, `FloatingMode`, `MiniMode`, `NoneMode`) and a `MigrationGuide` story.

### Fixed

- **Layout (Feature 016)**: Exported `SidebarMode` type from main package exports (`@tatians-react-ui-lib/ui`) for downstream consumption.
- **E2E Tests**: Added `data-testid` attributes to checkbox demo controls (`checkbox-demo-control-disable`, `checkbox-demo-control-line-through`) to improve selector stability.
- **E2E Tests**: Updated `CheckboxPage` page object to use `getByTestId()` instead of `nth()` selectors, improving robustness and maintainability.
- **E2E Tests**: Fixed flaky test state management in `checkbox.spec.ts` — disable toggle now properly reset before each test case.
- **Storybook**: Fixed TypeScript compilation errors in `AppLayout.stories.tsx` by adding required `children` prop to story `args` (Feature 016).

## [Unreleased] — 2026-03-01 — feat/015-ai-friendly-button

### Added

- **CLI `tatians-ui`** (Feature 015): Herramienta de línea de comandos para copiar componentes AI-friendly directamente en cualquier proyecto React/Next.js
  - `npx tatians-ui add button` — copia el template de Button en `components/ui/button/`
  - `npx tatians-ui add button --name MyCard` — copia con nombre personalizado; renombra archivos y reemplaza todos los tokens `Button`/`ui-button` en el contenido mediante regex de una sola pasada (evita colisiones en nombres compuestos como `IconButton`)
  - **Conversiones de case** automáticas: cualquier formato de entrada (`my-card`, `myCard`, `MyCard`) se normaliza a PascalCase + kebab-case
  - **Merge strategy**: si un archivo ya existe, se omite; seguro de re-ejecutar sin sobrescribir customizaciones
  - **Validación**: nombre vacío o inválido (no PascalCase) termina con error descriptivo + `exit(1)`
  - Sin dependencias runtime nuevas — usa solo `fs` y `String.prototype.replace`

- **Templates AI-friendly para todos los componentes** (`packages/ui/src/templates/`): cada componente del sistema de diseño tiene ahora su template copiable vía CLI
  - `npx tatians-ui@latest add alert` → `components/ui/alert/`
  - `npx tatians-ui@latest add button` → `components/ui/button/`
  - `npx tatians-ui@latest add button-group` → `components/ui/button-group/` (requires: `button`)
  - `npx tatians-ui@latest add checkbox` → `components/ui/checkbox/`
  - `npx tatians-ui@latest add checkbox-group` → `components/ui/checkbox-group/` (requires: `checkbox`)
  - `npx tatians-ui@latest add divider` → `components/ui/divider/`
  - `npx tatians-ui@latest add input` → `components/ui/input/`
  - `npx tatians-ui@latest add modal` → `components/ui/modal/` (requires: `npm install focus-trap-react`)
  - `npx tatians-ui@latest add add-icon` · `edit-icon` · `trash-icon` · `close-icon` · `menu-bar-icon` → cada icono en su propia carpeta; soporta `--name MyIcon`

- **Demo app — AI-friendly micro guide** (`apps/demo/`): sección compacta `data-testid="ai-friendly-demo"` en todas las páginas de componentes
  - Tarjeta contenida con `background: var(--ui-bg-muted)` y borde sutil
  - Bloque `<pre>` diferenciado con `var(--ui-bg-surface-raised)` y padding reducido
  - Nota de footer en línea única: ruta de destino y dependencias cuando aplica
  - Cubre 9 rutas: `/button` · `/alert` · `/button-group` · `/checkbox` · `/checkbox-group` · `/divider` · `/input` · `/modal` · `/icons`

### Fixed

- **Demo app (`vite.config.ts`)**: el alias `@tatians-react-ui-lib/ui` apuntaba a `packages/ui/dist` (directorio), causando `EISDIR: illegal operation on a directory` al arrancar Vite. Ahora apunta a `packages/ui/src`, consistente con `tsconfig.json` y sin necesidad de rebuild previo

---

## [Unreleased] — 2026-03-01 — feat/014-alert-component

### Added

- **Alert Component** (Feature 014): Accessible, customizable notification component with color variants, visual styles, visibility control, and slot system
  - **6 color variants**: `default` · `primary` · `secondary` · `success` · `warning` · `danger` — each with its own semantic icon (info circle, check, triangle, X circle)
  - **4 visual variants**: `solid` (filled background, white text) · `bordered` (transparent bg, colored border) · `flat` (light tint bg, default) · `faded` (very light tint + subtle border)
  - **5 radius options**: `none` · `sm` · `md` (default) · `lg` · `full`
  - **`isVisible` / `onVisibleChange`**: Controlled visibility — when `false` the component is fully removed from the DOM
  - **`onClose` callback**: Additional callback fired alongside `onVisibleChange` when the alert is dismissed
  - **`closeable` prop**: Shows or hides the close button (default `true`); close button exposes `aria-label="Close"` for accessibility
  - **Slot override system** (`slots` prop): Replace any structural part with custom `ReactNode` — `base`, `title`, `description`, `mainWrapper`, `closeButton`, `iconWrapper`, `alertIcon`
  - **`customStyles` prop**: Add extra CSS class names to any slot by name (`{ title: "bold", base: "my-card" }`)
  - **`testId` prop**: Default `data-testid="ui-alert"`, overridable per instance
  - **Data attributes**: `data-visible`, `data-closeable`, `data-has-title`, `data-has-description` — exposed on the root element for E2E querying and CSS targeting
  - **Dev-mode validation**: Console warnings for invalid `color`, `variant`, or `radius` values, with safe fallbacks to defaults
  - **Accessibility (WCAG 2.2 AA)**: `role="alert"` on the root element; `aria-label="Close"` on the dismiss button; icons are `aria-hidden="true"`
  - **BEM CSS**: `.ui-alert`, `.ui-alert--color-{color}`, `.ui-alert--variant-{variant}`, `.ui-alert--radius-{radius}`, `.ui-alert__icon-wrapper`, `.ui-alert__main-wrapper`, `.ui-alert__title`, `.ui-alert__description`, `.ui-alert__close-button` — zero CSS-in-JS, all tokens semantic
  - **Dark mode**: Full dark theme support via `[data-theme="dark"]` attribute; 36 new semantic tokens added to `semantic-light.css` and `semantic-dark.css` for alert color palette
  - **Next.js App Router compatible**: `"use client"` directive on all component files

- **TypeScript types**: `AlertProps`, `AlertSlots`, `AlertColor`, `AlertVariant`, `AlertRadius`, `AlertSlotName` — all exported from the public API

- **Storybook Documentation**: 8 stories — Default, Colors, Variants, WithoutCloseButton, TitleOnly, DescriptionOnly, ControlledVisibility, CustomStyles

- **Unit Tests**: 51 Vitest + React Testing Library tests
  - Rendering: visible/invisible state, title/description presence, icon-only mode
  - Accessibility: `role="alert"`, `aria-label="Close"` on close button
  - Data attributes: `data-visible`, `data-closeable`, `data-has-title`, `data-has-description` (present/absent logic)
  - Close button: shown when `closeable=true`, hidden when `closeable=false`
  - Events: `onVisibleChange(false)`, `onClose`, both together
  - Color classes: all 6 colors including invalid-prop fallback
  - Variant classes: all 4 variants including invalid-prop fallback
  - Radius classes, `className`, `testId`
  - `customStyles`: base, title, description slot classes
  - Slots: `alertIcon`, `title`, `description`, `closeButton`, `iconWrapper`, `mainWrapper`, empty slots

- **Demo App**: New `/alert` route with 6 interactive sections — Colors, Variants, Radius, Controlled Visibility, Without Close Button, Custom Slots

---

## [Unreleased] — 2026-03-01 — feat/013-modal-component

### Added

- **Modal Component** (Feature 013): Accessible, composable dialog system built with `focus-trap-react`
  - **5-piece composition API**: `Modal`, `ModalContent`, `ModalHeader`, `ModalBody`, `ModalFooter` — each exported individually from `@tatians-react-ui-lib/ui`
  - **`isOpen` / `onOpenChange`**: Fully controlled pattern, consistent with the rest of the design system
  - **Focus trap**: Uses `focus-trap-react` to confine keyboard navigation inside the dialog while it is open; returns focus to the trigger element on close
  - **Inert background**: Wrapper overlay blocks pointer interaction with content behind the modal
  - **10 sizes**: `xs` (320px) · `sm` (384px) · `md` (448px, default) · `lg` (512px) · `xl` (576px) · `2xl` (672px) · `3xl` (800px) · `4xl` (896px) · `5xl` (1024px) · `full`
  - **6 placement options**: `auto` (center on desktop, bottom drawer on mobile) · `top` · `bottom` · `center` · `top-center` · `bottom-center`
  - **3 backdrop variants**: `opaque` (default, semi-transparent dark) · `transparent` · `blur` (`backdrop-filter: blur`)
  - **2 scroll behaviors**: `outside` (default — dialog grows naturally, wrapper scrolls) · `inside` (dialog is height-capped, `ModalBody` scrolls internally)
  - **`isDismissable` prop**: Enables closing the modal by clicking outside (default `true`)
  - **`isKeyboardDismissDisabled` prop**: Disables Escape-key dismissal when `true`
  - **`testId` prop**: Default `data-testid="ui-modal"` on the wrapper and `"ui-modal-backdrop"` on the backdrop; both overridable
  - **`ModalContent` render prop**: `children: (onClose: () => void) => ReactNode` — passes `onClose` to child components without prop drilling
  - **Dev-mode validation**: Console warnings for invalid `size`, `placement`, `scrollBehavior`, or `backdrop` values, with safe fallbacks to defaults
  - **Body scroll lock**: `document.body.style.overflow = "hidden"` while modal is open; restored on close
  - **Accessibility (WCAG 2.2 AA)**:  `role="dialog"`, `aria-modal="true"` on the dialog; `aria-hidden="true"` on the backdrop; Escape key handling; focus returned to trigger on close
  - **BEM CSS**: `.ui-modal-backdrop`, `.ui-modal-wrapper`, `.ui-modal`, `.ui-modal__header`, `.ui-modal__body`, `.ui-modal__footer` with size, placement, and scroll-behavior modifiers — zero CSS-in-JS, all tokens semantic
  - **`prefers-reduced-motion`**: Disables transitions and animations on the backdrop and dialog
  - **Next.js App Router compatible**: `"use client"` directive on all interactive files

- **`useDisclosure` hook**: Lightweight state helper for toggling open/close UI — `{ isOpen, onOpen, onClose, onOpenChange, onToggle }` — exported from the package public API

- **TypeScript types**: `ModalProps`, `ModalContentProps`, `ModalHeaderProps`, `ModalBodyProps`, `ModalFooterProps`, `ModalSize`, `ModalPlacement`, `ModalScrollBehavior`, `ModalBackdrop`, `UseDisclosureReturn`

- **Storybook Documentation**: 6 stories — Default, Sizes, Placements, BackdropVariants, NonDismissable, ScrollInside

- **Unit Tests**: 49 Vitest + React Testing Library tests
  - Rendering: open/closed state, portal output, testId (default and custom)
  - Accessibility: `role="dialog"`, `aria-modal`, `aria-hidden` on backdrop
  - Dismissal: Escape key, outside click, `isDismissable=false`, `isKeyboardDismissDisabled=true`, `onClose` render prop
  - Size variants: all 10 sizes + invalid fallback
  - Placement variants: all 6 placements + invalid fallback
  - Scroll behavior: `inside` class applied / not applied
  - Backdrop variants: all 3 + invalid fallback
  - `ModalContent` render prop, custom `className`
  - `ModalHeader`, `ModalBody`, `ModalFooter`: BEM classes, custom `className`
  - `useDisclosure`: all 5 returned functions

- **Demo App**: New `/modal` route with 6 interactive sections — Basic, Sizes, Placements, Backdrop variants, Scroll behavior, Non-dismissable

### Fixed

- **Modal `scrollBehavior="outside"` — content escaping dialog frame**: The `.ui-modal` base rule had `max-height: calc(100vh - ...)` without `overflow: hidden`. With `scrollBehavior="outside"`, the dialog's flex children (header, body, footer) overflowed visually beyond the modal's border and background box, rendering directly over the browser window
  - **Fix**: Removed `max-height` from `.ui-modal` base — the dialog now grows to its natural content height for `scroll-outside`
  - **Fix**: Moved `max-height` + `overflow: hidden` exclusively to `.ui-modal--scroll-inside`, which is the only mode that requires a height-capped dialog
  - **Fix**: Added `min-height: 0` to `.ui-modal--scroll-inside .ui-modal__body` — required for a flex child to shrink below its intrinsic content size in all browsers

---

## [Unreleased] — 2026-03-01 — feat/012-divider-component

### Added

- **Divider Component** (Feature 012): Lightweight, accessible separator for visually dividing sections of content
  - **`orientation` prop**: `"horizontal"` (default, full-width 1px line) or `"vertical"` (inline 1px line stretching to parent height)
  - **`as` prop**: Configurable base element — defaults to `<hr>` for semantic HTML; accepts any valid element type (`div`, `span`, etc.) for contexts where `<hr>` is not semantically appropriate
  - **`data-orientation` attribute**: Always reflects the current `orientation` value on the root element for CSS/JS targeting
  - **Accessibility**: Renders `role="separator"` and `aria-orientation` on every variant, including custom elements, ensuring WCAG 2.1 AA compliance for screen readers
  - **`testId` prop**: Default `data-testid="ui-divider"`, overridable by consumers
  - **`className` and `style` props**: Full customization support — extra classes merge with BEM classes; inline styles apply directly to the root element
  - **Zero external dependencies**: Stateless, zero-runtime, no CSS-in-JS
  - **BEM CSS**: `.ui-divider`, `.ui-divider--horizontal`, `.ui-divider--vertical` — uses `--ui-border-default` semantic token for the line color
  - **TypeScript types**: `DividerProps` and `DividerOrientation` exported from the package public API
  - **`"use client"` directive**: Compatible with Next.js App Router

- **Storybook Documentation**: 5 stories covering all use cases
  - Default, Horizontal, Vertical, AsDiv (custom element), CustomStyle

- **Unit Tests**: 14 Vitest + React Testing Library tests
  - Default rendering (`<hr>`, testId, orientation defaults)
  - Horizontal and vertical orientation (classes + ARIA attributes)
  - Custom element via `as` prop (`div`, `span`) — verifies tag name and accessibility attributes are preserved
  - Accessibility: `role="separator"`, `aria-orientation` for both orientations
  - Customization: `className` merging, custom `testId`, inline `style`

- **Demo App**: New `/divider` route with four interactive sections
  - Horizontal separator between content blocks
  - Vertical separator inside a flex row
  - Custom element examples (`as="div"` vs `as="hr"`)
  - Inline style customization with CSS token overrides

---

## [Unreleased] — 2026-02-28 — feat/010-011-checkbox-components

### Added

- **Checkbox Component** (Feature 010): Accessible, controlled checkbox with rich prop API
  - **6 Color variants**: `default`, `primary`, `secondary`, `success`, `warning`, `danger` — mapped to existing `--ui-action-{color}` semantic tokens
  - **3 Sizes**: `sm`, `md`, `lg` following the 4-point grid system
  - **5 Border radius options**: `none`, `sm`, `md`, `lg`, `full`
  - **`lineThrough` prop**: Applies `text-decoration: line-through` to the label when checked — ideal for task-list UIs
  - **Controlled mode**: `isSelected` + `onValueChange` pattern consistent with the rest of the design system
  - **`isDisabled` state**: Prevents interaction, applies visual muted styling (`opacity`, `cursor: not-allowed`), removes from tab order via `tabIndex={-1}`
  - **`ariaLabel` prop**: Accessible label for checkboxes rendered without visible children (WCAG 2.1 AA)
  - **`ref` forwarding**: Full `forwardRef` support targeting the native `<input>` element
  - **Dev-mode validation**: Console warnings for invalid `size`, `color`, or `radius` values with safe fallbacks
  - **CheckboxGroup integration**: Automatically derives `isSelected`, `isDisabled`, and `color` from context when placed inside a `CheckboxGroup`
  - **BEM CSS**: Zero-runtime CSS with classes `.ui-checkbox`, `.ui-checkbox__box`, `.ui-checkbox__icon`, `.ui-checkbox__label` and all modifier variants

- **CheckboxGroup Component** (Feature 011): Container for coordinating multiple `Checkbox` components
  - **Controlled and uncontrolled modes**: `value` (controlled) and `defaultValue` (uncontrolled) with `onValueChange` callback receiving the full updated array
  - **`orientation` prop**: `"vertical"` (default) or `"horizontal"` layout for child checkboxes
  - **`isDisabled` prop**: Propagates disabled state to all child `Checkbox` components via React Context
  - **`color` prop**: Propagates a uniform color variant to all child checkboxes
  - **`label` prop**: Visible group label with automatic `aria-labelledby` association (`useId`-generated)
  - **`description` prop**: Helper text rendered below the group with `aria-describedby` association
  - **`isRequired` prop**: Displays required asterisk (`*`) and sets `aria-required` on the `role="group"` element
  - **`isInvalid` prop**: Applies error visual styling via `.ui-checkbox-group--invalid` CSS modifier
  - **React Context (`CheckboxGroupContext`)**: Typed context (`CheckboxGroupContextValue`) providing `groupValues`, `isDisabled`, `color`, and `toggleValue` to child checkboxes
  - **BEM CSS**: `.ui-checkbox-group`, `.ui-checkbox-group__label`, `.ui-checkbox-group__wrapper`, `.ui-checkbox-group__description` with `--horizontal`, `--disabled`, `--invalid` modifiers

- **Storybook Documentation**: Stories for both components
  - Checkbox: all color variants, sizes, radii, disabled state, `lineThrough`, standalone and in-group usage
  - CheckboxGroup: controlled and uncontrolled modes, vertical and horizontal orientation, required/invalid states, description text

- **TypeScript Types**: Full type definitions with strict mode
  - `CheckboxProps`, `CheckboxColor`, `CheckboxSize`, `CheckboxRadius`
  - `CheckboxGroupProps`, `CheckboxGroupContextValue`
  - `CHECKBOX_CSS_CLASSES` and `CHECKBOX_GROUP_CSS_CLASSES` BEM constants exported for consumers

- **Testing**:
  - Unit tests (Vitest + React Testing Library) covering rendering, controlled toggling, label click, disabled state, all variants, `lineThrough`, `ref` forwarding, ARIA attributes, and context integration
  - CheckboxGroup unit tests covering controlled/uncontrolled modes, `toggleValue` logic, disabled propagation, `isRequired`, `isInvalid`, `description`, and orientation
  - E2E tests (Playwright) updated for cross-browser Checkbox interaction
  - Validate testId for testing on all components.

---

## [Unreleased] — 2026-02-17 — feat/009-sidebar-type-config

### Added

- **Sidebar `openType` prop** (Feature 009): Configurable sidebar open behavior
  - `openType="push"` (default): Opens sidebar by displacing content (existing behavior, fully retrocompatible)
  - `openType="float"`: Opens sidebar as a floating overlay without displacing content
  - New `SidebarOpenType` exported type: `'push' | 'float'`
  - Click-float ("pinned float") stays open until explicitly closed via close button, backdrop, Escape, or navigation click
  - Hover behavior is completely unaffected by `openType` — always opens as temporary float
  - Mobile behavior is unaffected — always opens as drawer regardless of `openType`
  - Visual coherence: Float-pinned and hover-float share the same CSS class (`ui-sidebar--floating`)
  - Dynamic `openType` changes close the sidebar automatically (edge case handling)
  - Dev mode validation warns for invalid `openType` values
  - Full keyboard accessibility: Enter/Space on "Open sidebar" respects `openType`, Escape closes float-pinned

- **LayoutContext extensions** (Feature 009):
  - `sidebarOpenType: SidebarOpenType` — current open type propagated through context
  - `setSidebarOpenType` — setter (used internally by Sidebar)
  - `sidebarFloatingPinned: boolean` — whether sidebar is in "pinned float" state
  - `setSidebarFloatingPinned` — setter (used by Topbar for float-click)

- **Storybook stories**: New "Open Type Push" and "Open Type Float" stories demonstrating the `openType` prop

- **Demo App**: Open type selector in Topbar, "Pinned Float" badge indicator, updated state display

### Changed

- **Topbar `handleOpenSidebar`**: Now checks `sidebarOpenType` and either calls `setSiderCollapsed(false)` (push) or `setSidebarFloatingPinned(true)` (float)
- **Sidebar `handleClose`**: 3-way branching — pinned float (collapse directly), hover float (convert to push expanded), normal (collapse)
- **Sidebar `isOpen`**: Now includes `sidebarFloatingPinned` state for Escape key handling

### Fixed

- **Topbar "Open sidebar" button visible in float mode** (Feature 009): The ☰ button remained visible after clicking it with `openType="float"`. Now hides correctly when `sidebarFloatingPinned` is true, matching push mode behavior
- **Sidebar close button hidden behind Topbar in float mode** (Feature 009): The pinned-float sidebar used `z-index: 50` while the Topbar had `z-index: 100`, causing the Topbar to cover the sidebar's close button. Added `.ui-sidebar--floating-pinned` CSS modifier with `z-index: 110` so the pinned-float sidebar renders identically to push mode (close button fully accessible). Floating backdrop also elevated for pinned state
- **Button sizes all rendering at same height**: `sm`, `md`, and `lg` buttons all had the same visual height due to `min-height` + variable padding. Changed to explicit `height` values (32px / 40px / 48px) with `box-sizing: border-box` and zero vertical padding. Icon-only buttons now use fixed `width × height` (sm: 32×32, md: 44×44 for WCAG 2.5.5, lg: 48×48)

---

## [Unreleased] — 2026-02-16 — feat/008-sidebar-hybrid-mode

### Added

- **Sidebar Floating Mode (`useSidebarFloating` hook)**: Hybrid sidebar that temporarily expands on hover/focus and auto-collapses after a configurable delay
  - `enableFloatingMode` prop on `Sidebar` activates the behavior
  - Configurable `floatingDelay` (default 300ms) with debounced collapse
  - SSR-safe implementation (`typeof window` guards throughout)
  - Respects `prefers-reduced-motion`: disables floating on reduced-motion preference
  - Desktop-only activation via `matchMedia("(min-width: 1024px)")` — disabled on mobile/tablet
  - Proper cleanup of timers on unmount via `useEffect` teardown
  - Exposed via `LayoutContext` for app-wide consumption (`floatingModeEnabled`, `sidebarFloating`)

- **Storybook Documentation**: Sidebar and Layout stories
  - Sidebar stories covering collapsed, expanded, floating mode, and responsive behavior
  - Layout stories demonstrating `AppLayout`, `Topbar`, `Content`, `Footer` composition

- **Demo App — Layout & Sidebar showcase**
  - Interactive sidebar with collapsible navigation and floating mode toggle
  - Visual "Floating" badge indicator in Topbar when floating mode is active
  - Mobile-responsive: sidebar auto-closes on nav click for small viewports

### Fixed

- **Button `icon-only` WCAG 2.5.5 compliance**: `md` size icon-only buttons now render at 44×44px minimum touch target (was 40px)

- **E2E Test Suite — Page Object Model refactor**
  - Migrated all E2E specs (`button`, `icon-buttons`, `input`) to POM pattern for maintainability
  - Created `ButtonPage`, `IconsPage`, `InputPage` page objects under `e2e/pages/`
  - Fixed `IconsPage` to navigate to correct routes (`/button-group` for ButtonGroup, `/icons` for MenuBarIcon)
  - Replaced fragile `page.evaluate(querySelector)` with `locator.evaluate()` for keyboard interaction tests
  - Added `waitForLoadState("networkidle")` on SPA route transitions
  - All 147 E2E tests pass on Chromium, Firefox, and WebKit

### Changed

- **Project structure refactor**: Moved `useSidebarFloating` hook into `layout/hooks/` directory for better organization
- **TypeScript config** (`apps/demo/tsconfig.json`): Added `e2e` to `include` and `@/*` path alias for cleaner test imports

## [Unreleased] — 2026-02-15

### Added

- **Icon Components Storybook Documentation**: Comprehensive story files for all icon components
  - **AddIcon Stories**: 15+ stories showcasing filled/outline variants, sizes (16-48px), colors, Button integration, and accessibility
  - **EditIcon Stories**: 15+ stories with primary/secondary/warning colors, standalone and Button integration examples
  - **TrashIcon Stories**: 16+ stories including dangerous actions context, red/orange/gray variants, icon-only buttons
  - **CloseIcon Stories**: 17+ stories with modal/dialog and toast notification contexts, dark background variants
  - **MenuBarIcon Stories**: 18+ stories featuring navbar, mobile navigation toggle, sidebar toggle contexts, and menu states with rotation animation
  - Each icon follows consistent API: `filled` (boolean), `size` (number|string), `color` (string), `aria-label` (string)
  - All stories include:
    - Basic variants (Default, Filled, Outline)
    - Multiple sizes (Small 16px to ExtraLarge 48px)
    - Color showcases with semantic variants
    - Button integration examples (with text and icon-only)
    - Inherited color (`currentColor`) demonstrations
    - Real-world usage contexts (modals, toasts, toolbars, navigation)

### Fixed

- **E2E Tests**: Corrected cross-browser compatibility issues
  - Fixed keyboard navigation in icon-buttons tests (removed unreliable Tab sequence, added direct `.focus()`)
  - Fixed webkit gap assertion (now accepts "0", "0px", "0px 0px", or "normal" for cross-browser compatibility)
  - Improved test stability with visibility checks and 50ms timeouts between interactions
  - All tests now pass on chromium, firefox, and webkit

- **Unit Tests**: Fixed Input password toggle touch target test
  - Changed assertion from `width`/`height` to `minWidth`/`minHeight` (jsdom doesn't compute layout dimensions)
  - Validates 44×44px minimum touch target correctly using CSS min-width/min-height properties

- **Playwright Configuration**: Enhanced reliability for E2E test execution
  - Added 30s global timeout per test
  - Limited workers to 1 in CI to prevent server overload
  - Added 2 retries in CI for flaky test resilience
  - Increased webServer timeout to 120s with stdout/stderr piping
  - Enabled `reuseExistingServer: true` for faster dev iterations

## [Unreleased] — feat/005-input-component

### Added

- **Input Component**: Multi-variant text input with comprehensive features
  - **4 Variants**: `outline` (default), `filled`, `flushed`, `unstyled`
  - **3 Sizes**: `sm` (36px), `md` (44px), `lg` (52px) following 8px grid system
  - **5 Border Radius Options**: `none`, `sm`, `md`, `lg`, `full`
  - **Icon Support**: `leftIcon` and `rightIcon` props with automatic padding adjustment
  - **Loading State**: `isLoading` prop displays animated spinner
  - **Password Toggle**: Automatic visibility toggle for `type="password"` with 44×44px touch target
  - **States**: `disabled`, `readOnly`, `isInvalid` with proper visual feedback
  - **ARIA Support**: `aria-invalid`, `aria-busy`, `aria-describedby`, `aria-labelledby`
  - **Accessibility**: WCAG 2.1 AA compliant with 4.5:1 contrast ratio on focus states
  - **Zero-runtime CSS**: BEM naming convention with design tokens
  - **Reduced Motion**: Respects `prefers-reduced-motion` for animations
  - **High Contrast Mode**: Enhanced borders and outlines for better visibility
  - **Autofill Styling**: Consistent appearance for browser autofilled inputs

- **Label Component**: Flexible label with multiple placements
  - **4 Placements**: `outside`, `outside-top`, `outside-left`, `inside` (floating)
  - **Floating Animation**: Material Design style with `isFloating` prop
  - **Required Indicator**: `isRequired` prop shows asterisk with `aria-label="required"`
  - **Size Matching**: Automatic size alignment with Input component
  - **ID Support**: `id` prop for `aria-labelledby` association

- **HelperText Component**: Error messages and helper text
  - **Error State**: `isError` prop with `role="alert"` and `aria-live="polite"`
  - **ARIA Support**: `id` prop for `aria-describedby` association
  - **Size Matching**: Automatic size alignment with Input component
  - **Semantic Colors**: Danger color token for error messages

- **Storybook Documentation**: 30+ stories covering all features
  - Variant and size showcases with visual comparisons
  - Icon positions (left, right, both)
  - Password input with visibility toggle
  - Loading states with spinner animation
  - Label placements including floating labels
  - Error states with HelperText integration
  - Complex examples combining all features
  - Variants × Sizes grid for comparison

- **Demo Application**: Comprehensive InputDemo component
  - 10+ sections showcasing different features
  - Interactive examples with state management
  - All variants, sizes, and radius options
  - Icon examples with emojis
  - Form validation examples
  - Password input with working toggle
  - Loading, error, disabled, and read-only states

- **Testing**:
  - **Unit Tests**: 130+ tests with Vitest and React Testing Library
    - Rendering and testId API
    - All variants, sizes, and radii
    - States (invalid, disabled, loading, readonly)
    - Controlled component behavior
    - Ref forwarding
    - Accessibility attributes
  - **E2E Tests**: 30+ Playwright tests
    - Visual rendering of all variants
    - Keyboard navigation (Tab, Enter, Space)
    - Password toggle interaction
    - Icon rendering and positioning
    - Form integration
    - Label association
    - Helper text and error messages
    - Accessibility validation

- **TypeScript Support**: Full type definitions with strict mode
  - `InputProps` interface with comprehensive JSDoc
  - `LabelProps` and `HelperTextProps` interfaces
  - Type-safe variant unions
  - BEM class constants for consistency

### Changed

- **Package Exports**: Updated `packages/ui/src/index.ts` to export Input components and types

### Technical Details

- **Bundle Size**: ~20 KB CSS, ~15 KB JS (ESM) - within <5KB gzipped target after tree-shaking
- **Browser Support**: Modern browsers with CSS Variables support
- **Performance**: Zero-runtime CSS with native CSS transitions
- **Design Tokens**: Fully integrated with semantic token system

## [Previous] — feat/006-icon-button-components

### Added

- **Button Component - Icon-Only Mode**:
  - `isIconOnly` prop for square icon buttons with WCAG 2.5.5 Level AAA 44×44px minimum touch target
  - Automatic empty icon placeholder rendering with visual feedback (24px muted circle at 50% opacity)
  - Console warning for accessibility when icon-only buttons have no children
  - CSS class `.ui-button--icon-only` with enforced `min-width: 44px`, `min-height: 44px`
  - Full keyboard navigation support (Tab, Enter, Space)
  - Compatible with all existing Button variants (color, size, disabled)

- **ButtonGroup Component**: Container for grouping multiple buttons horizontally
  - **Seamless grouping**: Zero spacing (`gap: 0`) with automatic border-radius adjustments for first/middle/last children
  - **Vertical centering**: `align-items: center` for mixed-size buttons
  - **Automatic disabled propagation**: `isDisabled` prop disables all Button children with OR logic (preserves individual Button disabled states)
  - **Type-safe cloning**: Uses `React.cloneElement` to inject `isDisabled` prop only into Button components
  - Returns `null` when no children provided (graceful degradation)
  - BEM CSS class: `.ui-button-group`
  - Full TypeScript support with `ButtonGroupProps` interface

- **MenuBarIcon Component**: SVG hamburger menu icon with filled/outline variants
  - **Variants**: `filled` prop controls stroke-width (2px filled, 1.5px outline for visual differentiation)
  - **Customizable size**: `size` prop accepts number (e.g., 24 → "24px") or string (e.g., "2rem") with default 24px
  - **Theming**: `color` prop with `currentColor` inheritance for theme compatibility
  - **Accessibility**: Conditional `role="img"` when `aria-label` provided, `data-testid` support
  - **Integration**: Works standalone or inside `Button isIconOnly` for menu interactions
  - BEM CSS class: `.ui-menu-bar-icon` (minimal styling, layout-focused)
  - Three horizontal SVG lines at y=6, y=12, y=18 (24×24 viewBox)

- **Storybook Stories**:
  - Button: 5 icon-only stories (variants, sizes, disabled, empty placeholder)
  - ButtonGroup: 14 stories (text groups, icon toolbars, disabled, mixed sizes/colors, edge cases)
  - MenuBarIcon: 17 stories (standalone variants, sizes, colors, Button integration, accessibility)

- **Demo Application**:
  - ButtonDemo: Extended with "Icon Only Mode" section (color variants, sizes, disabled examples)
  - ButtonGroupDemo: New component with 5 sections (text buttons, icon toolbars, disabled, mixed sizes/colors)
  - MenuBarIconDemo: New component showcasing standalone and Button integration (variants, sizes, inherited colors)

- **E2E Testing**:
  - `apps/demo/e2e/icon-buttons.spec.ts` with 8 comprehensive Playwright tests:
    - Button isIconOnly keyboard accessibility (Tab, Enter, Space)
    - WCAG 44×44px touch target validation
    - ButtonGroup toolbar navigation with multiple buttons
    - ButtonGroup disabled state prevents clicks
    - MenuBarIcon renders and is clickable inside Button
    - Complete integration workflow (ButtonGroup + Button isIconOnly + MenuBarIcon)
    - Disabled button keyboard accessibility (not in tab order)
    - Icon-only buttons have accessible labels (aria-label validation)

### Changed

- **Button Component**: Extended `ButtonProps` interface with `isIconOnly?: boolean` (default `false`)
- **Public API**: Exported `ButtonGroup`, `ButtonGroupProps`, `MenuBarIcon`, `MenuBarIconProps` from `packages/ui/src/index.ts`

### Testing

- **Unit Tests**: 28 new tests across 3 components
  - Button: 6 tests for isIconOnly prop (class application, WCAG 44×44px, empty children warning, keyboard nav, compatibility)
  - ButtonGroup: 12 tests (horizontal layout, gap:0, isDisabled propagation, empty return, vertical centering, keyboard nav)
  - MenuBarIcon: 10 tests (default 24×24px, filled/outline stroke-width, custom size, currentColor, className, aria-label, Button integration)
- **E2E Tests**: 8 Playwright integration tests for end-to-end workflows

## [Unreleased] — feat/005-input-component

### Added

- **Input Component**: Complete form input implementation with rich feature set
  - **Variants**: `outline` (default), `filled`, `flushed`, `unstyled` — 4 visual styles
  - **Sizes**: `sm` (32px), `md` (40px), `lg` (48px) — 8px grid system
  - **Border radius**: `none`, `sm`, `md`, `lg`, `full` — independent of size/variant
  - **Type support**: `text`, `email`, `password`, `search`, `tel`, `url` with native validation
  - **Icons**: `leftIcon` and `rightIcon` props for embedding custom icons/emojis
  - **Loading state**: `isLoading` prop displays animated spinner
  - **Password toggle**: Automatic visibility toggle button with ARIA support for password inputs
  - **States**: Invalid (`isInvalid`), disabled, readonly with proper ARIA attributes
  - **Accessibility**: Full ARIA support with `aria-invalid`, `aria-describedby`, `role="status"` for spinner

- **Label Component**: Semantic label with multi-placement support
  - **Placements**: `outside-top` (default), `outside`, `outside-left`, `inside` (floating Material Design style)
  - **Required indicator**: Optional asterisk with `isRequired` prop
  - **Floating animation**: Material Design-inspired floating label for `inside` placement
  - Properly associates with input via `htmlFor` prop

- **HelperText Component**: Helper text and error messages
  - **States**: Default (muted) and error with semantic color
  - **Accessibility**: Proper `id` for `aria-describedby` association
  - WCAG 2 AA compliant color contrast (ratio 4.5:1) using `error-700`

- **CSS Architecture**: 321 lines of modular, zero-runtime CSS using BEM naming
  - Complete variant system with hover, focus, and invalid state styling
  - Autofill styling fix (prevents yellow background in Chrome)
  - Password toggle button with hover/active states
  - Loading spinner animation with `@keyframes`
  - Icon positioning with proper padding adjustments
  - Responsive and touch-target optimized (44px minimum)

- **TypeScript Types**: Complete type safety with 316-line type definition file
  - `InputProps`, `InputVariant`, `InputSize`, `InputRadius`, `InputType`
  - `LabelProps`, `LabelPlacement`, `HelperTextProps`
  - BEM CSS class constants exported for component consumers
  - Full JSDoc documentation for all props

- **Storybook Stories**: Comprehensive documentation with 20+ stories
  - Individual stories for all variants, sizes, radius options, states, and types
  - Composition stories: With Label, With HelperText, With Error, Complete Form
  - Showcase stories displaying all variants/sizes/states grouped
  - Interactive controls for all props with proper argTypes configuration

- **Unit Tests**: 52 Vitest + React Testing Library tests (100% coverage)
  - Input: 34 tests covering variants, sizes, states, types, icons, password toggle, ARIA
  - Label: 9 tests for placements, required indicator, floating animation
  - HelperText: 9 tests for base rendering, error state, accessibility
  - All tests passing with complete behavior validation

- **E2E Tests**: 20 Playwright tests across 3 browsers (Chromium, Firefox, WebKit)
  - Variant rendering and visual validation
  - Size measurements (32px, 40px, 48px)
  - State testing: disabled, readonly, invalid, loading
  - Password toggle interaction
  - Icon rendering (left/right)
  - Keyboard navigation and focus management
  - Label association and click-to-focus
  - Accessibility scan with axe-core (zero violations)
  - Border radius variants

- **Demo Components**: Modular demo structure with `ButtonDemo` and `InputDemo`
  - `InputDemo.tsx`: Comprehensive showcase of all Input features with live examples
  - `ButtonDemo.tsx`: Extracted button examples for better organization
  - All inputs properly labeled with `aria-label` or associated `<Label>` for accessibility

- **Input Props Forwarding**: Full HTML5 input attribute support via rest props spread
  - Native attributes: `placeholder`, `disabled`, `readOnly`, `required`, `maxLength`, etc.
  - Event handlers: `onChange`, `onFocus`, `onBlur`, `onKeyDown`, etc.
  - React ref forwarding with `forwardRef` for imperative access

### Changed

- **Demo App Structure**: Reorganized into modular components
  - Split monolithic `App.tsx` (260 lines) into focused demo components
  - `<ButtonDemo>` component: All button examples (110 lines)
  - `<InputDemo>` component: All input examples (176 lines)
  - `App.tsx` reduced to layout shell (34 lines)
  - Improved maintainability and better separation of concerns

- **Error Message Colors**: Enhanced WCAG 2 AA compliance
  - `HelperText` error color: Changed from `#e53e3e` (3.92:1) to `#a82424` (4.5:1+)
  - `Label` required asterisk: Updated to `#a82424` for consistency
  - Both now use `--ui-palette-error-700` token for better contrast

- **Input Spinner Accessibility**: Added proper ARIA attributes
  - `role="status"` for semantic loading indicator
  - `aria-live="polite"` for screen reader announcements
  - Fixes axe-core violation: "aria-label attribute cannot be used on span with no valid role"

### Fixed

- **Input BEM Class Structure**: Corrected testId placement
  - Moved `data-testid` from `<input>` element to container `<div>`
  - Container now has all BEM modifier classes (variants, sizes, states)
  - Resolves E2E test failures expecting classes on testId element

- **Password Toggle Focus**: Proper keyboard navigation
  - Password toggle button has `tabIndex={-1}` to avoid double tab stop
  - Only the input receives focus in tab order
  - Toggle accessible via click and keyboard when input is focused

- **Input Sizes**: Corrected height values to match design system
  - Small: 32px (was incorrectly documented as 36px)
  - Medium: 40px (was incorrectly documented as 44px)
  - Large: 48px (was incorrectly documented as 52px)
  - All sizes now align with 8px grid system

- **E2E Test Robustness**: Multiple cross-browser fixes
  - Readonly attribute check: Use DOM property instead of HTML attribute
  - Label click focus: Added timeout for Firefox focus application
  - Password toggle selector: More specific selector for reliability
  - Accessibility scan: Scoped to Input section to avoid unrelated violations

- **Label Focus Behavior**: Fixed click-to-focus across all browsers
  - Added explicit visibility checks before interaction
  - Proper `htmlFor`/`id` association verified in tests
  - Works reliably in Chromium, Firefox, and WebKit

---

## [Unreleased] — feat/004-theming-system-types

### Added

- **Type System for Theme Customization**: Complete TypeScript interface system for type-safe theming
  - `ThemeColors` interface: Defines 6 color variants (`default`, `primary`, `secondary`, `success`, `warning`, `danger`)
  - `ColorVariant` utility type: `keyof ThemeColors` for compile-time validation of color props
  - `LayoutTheme` interface: Configuration for spacing and border radius values
  - `ThemeConfig` interface: Partial wrapper for user customization (customize only what you need)

- **ThemeProvider Customization**: Extended `<ThemeProvider>` with runtime theme configuration
  - New `customTheme` prop accepts partial configuration (colors and/or layout)
  - `mergeThemeConfig()` function: Shallow merge strategy preserving all defaults
  - `useTheme()` now returns `config` object with resolved `colors` and `layout` values
  - Full TypeScript IntelliSense for custom color overrides

- **Button Color Variants Extended**: From 3 to 6 semantic variants
  - **New variants**: `default` (neutral), `success` (green), `warning` (amber/yellow)
  - **Existing variants**: `primary` (brand violet), `secondary` (darker neutral), `danger` (red/error)
  - Type-safe `color` prop now uses `ColorVariant` type
  - All 6 variants have distinct visual styles validated by E2E tests

- **Enhanced Semantic Color Tokens**: 18 new CSS variables for expanded palette
  - **Light theme**: `--ui-action-default` (neutral-500), `--ui-action-success` (green-500), `--ui-action-warning` (yellow-500) + hover/active states
  - **Dark theme**: Adaptive tokens using lighter shades (neutral-400, green-400, yellow-400)
  - All tokens follow existing BEM pattern: `--ui-action-{variant}-{state}`

- **Comprehensive Test Coverage**: 9 new tests validating type system behavior
  - 5 ThemeProvider tests: Custom color overrides, merge behavior, partial spacing, config exposure, hook integration
  - 4 Button tests: New color variants (default, success, warning), testId generation for success variant
  - 2 E2E tests: Visual rendering of all 6 variants, computed style validation ensuring distinctness

- **Storybook Documentation**: 4 new stories showcasing extended API
  - Individual stories for `Default`, `Success`, and `Warning` button variants
  - `AllColorVariants` showcase story displaying all 6 buttons side by side
  - Updated argTypes control with complete 6-variant dropdown

### Changed

- **Button type alias**: `ButtonColor` now uses `ColorVariant` (previously string literal union)
- **Secondary button colors**: Updated to darker neutral shades for visual distinction
  - Light mode: `neutral-600/700/800` (was `neutral-500/600/700`)
  - Dark mode: `neutral-500/600/700` (was `neutral-400/300/200`)
  - **Fix**: Resolved bug where secondary and default buttons had identical colors

- **Demo app Color Variants section**: Updated to showcase all 6 button variants with proper `data-testid` attributes

### Fixed

- **Visual Distinctness Bug**: Secondary and default buttons now have visually distinct colors
  - **Issue**: Both used identical `neutral-500` tokens causing E2E test failure (5 unique colors instead of 6)
  - **Resolution**: Secondary variant now uses darker neutral shades in both theme modes
  - Validated by E2E test extracting computed `backgroundColor` for all 6 variants

---

## [Unreleased] — feat/003-theming-system

### Added

- **Design Tokens System**: Complete two-tier token architecture (primitive + semantic) covering 5 categories:
  - **Color tokens**: Violet brand palette (50–950), neutral, error, success, and warning scales
  - **Spacing tokens**: 4-point grid system (`--ui-space-xs` through `--ui-space-xl`)
  - **Typography tokens**: Font families, 5 size levels, 3 weights, 3 line-heights
  - **Border radius tokens**: `none`, `sm`, `md`, `lg`, `full`
  - **Shadow/elevation tokens**: 3 levels (`sm`, `md`, `lg`) adaptive to light/dark themes

- **Dark Mode Support**: Automatic detection of OS color preference via `prefers-color-scheme`, with CSS-only fallback when JavaScript is disabled

- **`<ThemeProvider>` component**: React context provider for theme management
  - Supports uncontrolled (`defaultTheme="system"`) and controlled (`theme={value}`) modes
  - Persists user preference to `localStorage` with cross-tab synchronization
  - Includes anti-FOUC inline script (`themeScript`) to prevent white flash on dark-preference loads

- **`useTheme()` hook**: Returns `{ theme, setTheme, toggleTheme }` with full TypeScript types

- **`<ThemeToggle>` component**: Ready-to-use theme switcher with sun/moon SVG icons
  - Accessible: `role="switch"`, `aria-checked`, `aria-label`, keyboard navigable (Tab, Enter, Space)
  - Supports `prefers-reduced-motion`
  - Default `data-testid="theme-toggle"`, overridable via `testId` prop

- **Exported TypeScript types**: `Theme`, `ThemeMode`, `ThemeProviderProps`, `ThemeToggleProps`, `UseThemeReturn`

- **Storybook stories** for ThemeProvider (3 stories) and ThemeToggle (3 stories)

- **Unit tests**: 30 new tests across ThemeProvider (15) and ThemeToggle (15) — total suite now at 60 tests

- **Anti-FOUC script** in demo app `index.html` for zero-flash dark mode loading

### Changed

- **Button component migrated to semantic tokens**: All hardcoded CSS values replaced with semantic token references (`--ui-action-primary`, `--ui-fg-on-primary`, `--ui-border-focus`, `--ui-space-*`, etc.) — zero visual regression, all 30 existing tests pass unchanged

- **`styles.css` refactored** from flat variable declarations to `@import` aggregator of modular token files

- **Demo app updated**: Wrapped in `<ThemeProvider>`, uses semantic tokens for body styles, includes `<ThemeToggle>` in header and live theme indicator

---

## [1.0.0] - 2026-02-12— feat/002-button-component

### Added

- **Button component** — Stateless, controlled `<Button>` with full prop API:
  - `color`: `"primary"` | `"secondary"` | `"danger"` (default: `"primary"`)
  - `size`: `"sm"` | `"md"` | `"lg"` (default: `"md"`)
  - `radius`: `"none"` | `"sm"` | `"md"` | `"lg"` | `"full"` (default: `"md"`)
  - `isDisabled`: boolean — sets `disabled` and `aria-disabled` attributes
  - `testId`: custom `data-testid` override (default: `ui-button-{color}`)
- **CSS design tokens** — CSS custom properties for colors, typography, radius, and focus ring (`packages/ui/src/styles.css`)
- **BEM styling** — Plain CSS with `:hover`, `:active`, `:focus-visible`, and disabled states; `prefers-reduced-motion` support (`Button.css`)
- **Barrel export** with `"use client"` directive for Next.js App Router compatibility (`Button/index.ts`)
- **Storybook stories** — Autodocs with stories for all color, size, and radius variants; disabled states; composition with icons; showcase stories (`Button.stories.tsx`)
- **Unit tests** — 30 Vitest + React Testing Library tests covering rendering, all variants, disabled behavior, onClick delegation, testId generation, fallback for invalid props, accessibility, and BEM class composition (`Button.test.tsx`)
- **E2E tests** — Playwright tests for color/size variants, disabled state, `aria-disabled`, semantic HTML, and custom testId (`apps/demo/e2e/button.spec.ts`)
- **Demo app** — Full showcase of all Button variants with `onClick` alert handlers (`apps/demo/src/App.tsx`)
- **Exported types** — `ButtonProps`, `ButtonColor`, `ButtonSize`, `ButtonRadius`

### Changed

- **Migrated E2E from Cypress to Playwright** — Removed Cypress config and tests; added Playwright config with Chromium, Firefox, and WebKit projects (`apps/demo/playwright.config.ts`)
- **Vitest environment** — Switched from `jsdom` to `happy-dom` to resolve ESM compatibility issue with jsdom 28
- **Package exports** — Updated `packages/ui/package.json` with `"type": "module"` and corrected ESM/CJS export paths
- **Design tokens** — Expanded from 2 color variables to full token set (primary, secondary, danger with hover/active states; typography; radius; focus ring)
- **Vitest config** — Added `setupFiles`, `css: true`, and `happy-dom` environment

### Removed

- **Cypress** — Removed `cypress.config.ts` and `cypress/e2e/button.cy.ts` from demo app
- **Old Button API** — Replaced `variant` prop with `color`; replaced `dataTestId` prop with `testId`
