# Proposal

## Why

La librería no tiene un menú de acciones. `Menu` es navegación de sidebar y renuncia a propósito a `role="menu"`; `Select` elige un valor. Quien necesita acciones de overflow en una navbar, una tabla o un listado debe construir a mano el panel flotante, la gestión del foco y la navegación por teclado. Un componente `Dropdown` cubre ese hueco (FR-016; origen: STORY-039) y concentra esas acciones en un solo punto accesible, sin llenar la interfaz de botones.

## What Changes

- Nuevo componente público `Dropdown` en `@tatians-react-ui-lib/ui`, con sus tipos exportados. Se compone de un trigger, normalmente un `Button`, y un menú de ítems: `Dropdown.Trigger`, `Dropdown.Menu` y `Dropdown.Item`.
- El trigger abre y cierra el menú. Al abrirse, el foco pasa al primer ítem accionable.
- Cada ítem tiene una etiqueta, un ícono opcional (`startIcon`), la acción `onAction`, el estado `isDisabled` y la variante destructiva `color="danger"`.
- El menú se cierra al elegir un ítem, con Escape, al hacer clic fuera y con Tab.
- Teclado: flechas Arriba y Abajo, Inicio y Fin, Enter o Espacio para activar, y búsqueda por el texto inicial (typeahead).
- Posición del panel con `placement`: `bottom-start` (por defecto), `bottom-end`, `top-start` o `top-end`.
- Semántica ARIA de botón de menú y respeto de `prefers-reduced-motion`.
- `data-testid` por defecto `ui-dropdown`, sustituible con `testId`.
- Página de demo, stories y escenarios E2E del componente.

No hay cambios incompatibles: es un componente aditivo. `Menu` y `Select` no se modifican.

**Fuera de alcance** (historias futuras):

- Selección con estado persistente (`selectionMode`).
- Secciones agrupadas y separadores entre grupos.
- Descripciones secundarias y atajos de teclado mostrados en el ítem.
- Posicionamiento avanzado: colisión, flip automático y salida de contenedores que recortan su contenido. Una tabla con scroll propio puede cortar el panel, como ocurre hoy con `Select`.
- Apertura controlada desde fuera (`isOpen`, `onOpenChange`), submenús e ítems que son enlaces.

### Supuestos registrados

La historia no fija estos puntos. Se adoptan para cerrar el comportamiento observable y pueden revisarse:

1. **Tab cierra el menú** y el foco sigue su orden normal en la página, como indica el patrón de menú de la WAI-ARIA. El diseño previo de STORY-039 atrapaba el foco dentro del menú.
2. **Las flechas dan la vuelta.** Abajo en el último ítem accionable lleva al primero, y Arriba en el primero lleva al último, igual que en `Select`. Inicio y Fin vienen del diseño previo.
3. **Typeahead.** Las letras tecleadas con menos de un segundo entre una y otra forman un mismo texto. Repetir una letra recorre los ítems que empiezan por ella. No distingue mayúsculas de minúsculas.
4. **Un segundo clic en el trigger cierra el menú.**
5. **El clic fuera no roba el foco.** Si cae en un elemento que recibe el foco, el foco se queda allí; si no, vuelve al trigger. El elemento pulsado responde con normalidad.
6. **Una acción puede llevarse el foco.** Si abre un `Modal`, por ejemplo para confirmar un borrado, el foco se queda en él en lugar de volver al trigger.
7. **Escape cierra solo el menú** cuando el Dropdown está dentro de un `Modal`.
8. **Sin ítems accionables**, el foco pasa al panel, para que el menú se pueda cerrar con el teclado.
9. **Cada Dropdown gestiona su propia apertura.** La historia lo llama "controlado por composición", que se interpreta como que el consumidor aporta el trigger, los ítems y sus acciones.
10. **Identificadores internos.** El panel usa `{testId}-menu` y cada ítem `{testId}-item`, este último sustituible con su propio `testId`.

### Puntos a resolver en el plan

- **Etiqueta del ítem.** La historia habla de una `label`, pero su ejemplo pasa el texto como hijo (`<Dropdown.Item>Editar</Dropdown.Item>`) y el diseño previo lo pedía como prop. El plan fija el contrato, que también determina de dónde sale el texto del typeahead.
- **Contraste del ítem destructivo.** En tema oscuro, `--ui-status-error` sobre `--ui-bg-surface-hover` da 4.49:1, por debajo del 4.5:1 de WCAG AA. Afecta al ítem destructivo cuando está resaltado. En tema claro da 4.70:1.
- **Gestión del foco.** El diseño previo usaba `focus-trap-react`, que retiene Tab y devuelve el foco al desactivarse. Hay que comprobar si es compatible con los supuestos 1, 5 y 6.

## Capabilities

### New Capabilities

- `actions-and-dialogs/trigger-actions/dropdown`: menú contextual que un trigger abre y cierra para ofrecer acciones, con ítems deshabilitados y destructivos, navegación por teclado, gestión del foco y posición configurable.

### Modified Capabilities

- Ninguna.

## Impact

- **Código nuevo**: `packages/ui/src/components/Dropdown/` (componente, tipos, CSS BEM, tests con Vitest y axe, stories).
- **API pública**: `packages/ui/src/index.ts` exporta `Dropdown` y sus tipos.
- **Tokens**: ya existen los de superficie, borde, sombra y `--ui-z-index-dropdown`. Puede hacer falta uno para el ítem destructivo resaltado.
- **Demo**: `DropdownDemo.tsx`, `DropdownPage.tsx`, ruta `/dropdown` en `App.tsx` y entrada en `apps/react-demo/src/layout/DemoSidebar.tsx` (la historia lo llama `SidebarDemo.tsx`).
- **Storybook**: `Dropdown.stories.tsx`, visible en `apps/storybook`.
- **Especificación viva y E2E**: `specs/features/actions-and-dialogs/trigger-actions/dropdown.feature`, con sus pasos y Page Object en `apps/react-demo/tests/e2e/`.
- **Dependencias**: ninguna nueva en runtime.
- **Artefactos previos**: `changes/STORY-039-dropdown-menus-contextuales/` contiene un diseño y casos de prueba anteriores a esta especificación. Sirven como referencia, salvo en lo que contradicen los supuestos y los puntos a resolver.
