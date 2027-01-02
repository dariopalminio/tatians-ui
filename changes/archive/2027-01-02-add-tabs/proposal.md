# Proposal

## Why

La librería no tiene pestañas. Quien quiere repartir el contenido de una página en secciones debe construir a mano la lista, los paneles, la gestión del foco y el ARIA. `Menu` y `Link` navegan entre páginas y no cubren este caso. Un componente `Tabs` (FR-017; origen: STORY-033) permite alternar entre secciones relacionadas con un solo clic, sin recargar la página ni perder lo que el usuario tenía a medias.

## What Changes

- Nuevo componente público `Tabs` en `@tatians-react-ui-lib/ui`, con sus tipos exportados. Se compone de un contenedor (`Tabs`), pestañas (`Tab`) y paneles (`TabPanel`), que se emparejan mediante una clave.
- Selección no controlada (`defaultSelectedKey`) o controlada (`selectedKey`), con aviso de los cambios en `onSelectionChange`.
- Apariencia configurable:
  - `variant`: `underlined` (por defecto), `solid`, `bordered` o `light`.
  - `size`: `sm`, `md` (por defecto) o `lg`.
  - `color`: `default`, `primary` (por defecto), `secondary`, `success`, `warning` o `danger`.
  - `orientation`: `horizontal` (por defecto) o `vertical`.
- Pestañas deshabilitadas con `isDisabled`.
- Teclado: flechas, Inicio y Fin. La lista es una sola parada de tabulación.
- Semántica ARIA de pestañas y respeto de `prefers-reduced-motion`.
- `data-testid` por defecto `ui-tabs`, sustituible con `testId`.
- Página de demo con variantes, tamaños, orientación y pestaña deshabilitada; stories de variantes, tamaños, colores y orientación; escenarios E2E del componente.

No hay cambios incompatibles: es un componente aditivo.

**Fuera de alcance** (historias futuras):

- Generación de pestañas a partir de una colección de datos.
- Scroll o botones de desplazamiento cuando las pestañas no caben.
- Montaje diferido o desmontaje de paneles.
- Pestañas cerrables, íconos o badges dentro de la pestaña e indicador deslizante animado.
- Activación manual, en la que las flechas solo mueven el foco y Enter selecciona.

### Supuestos registrados

La historia no fija estos puntos. Se adoptan para cerrar el comportamiento observable y pueden revisarse:

1. **Las flechas seleccionan al mover el foco.** Es lo que pide la tabla de ejemplos de la historia. El diseño previo de STORY-033 se contradice con ella: movía solo el foco y seleccionaba con Enter o Espacio.
2. **Las flechas dan la vuelta** en los extremos y omiten las pestañas deshabilitadas, igual que en `Dropdown`.
3. **Solo cuentan las flechas de la orientación**: Izquierda y Derecha en horizontal, Arriba y Abajo en vertical. Las demás conservan su efecto normal, como desplazar la página.
4. **Sin `defaultSelectedKey` ni `selectedKey`**, se selecciona la primera pestaña no deshabilitada.
5. **El consumidor puede seleccionar por código una pestaña deshabilitada.** Su panel se muestra. `isDisabled` solo impide que la elija el usuario.
6. **Una `selectedKey` que no corresponde a ninguna pestaña** deja la lista sin selección y sin panel visible. La lista sigue siendo accesible con el teclado.
7. **Los paneles ocultos siguen montados** y conservan su estado, porque el desmontaje queda fuera de alcance.
8. **Un panel sin elementos enfocables recibe el foco él mismo**, como recomienda el patrón de pestañas de la WAI-ARIA, para poder leerlo y desplazarlo con el teclado.
9. **La lista admite un nombre accesible** aportado por el consumidor. La historia no lo menciona, pero el patrón de la WAI-ARIA lo pide.
10. **Valores por defecto.** `underlined`, `md`, `primary` y `horizontal` vienen del diseño previo.
11. **Identificadores internos.** La lista usa `{testId}-list`, cada pestaña `{testId}-tab` y cada panel `{testId}-panel`. Los dos últimos se sustituyen con su propio `testId`.

### Puntos a resolver en el plan

- **Contraste de los colores.** Los tokens `--ui-action-*` no sirven tal cual. En tema claro, el texto blanco da 1.98:1 sobre `secondary`, 2.04:1 sobre `warning`, 2.38:1 sobre `success` y 4.13:1 sobre `danger`; WCAG AA exige 4.5:1. Como línea indicadora sobre `--ui-bg-surface`, los tres primeros quedan por debajo del 3:1 que pide a los elementos gráficos.
- **Texto de las pestañas no seleccionadas.** En tema claro, `--ui-fg-muted` sobre `--ui-bg-muted` da 4.35:1, también insuficiente. Afecta a cualquier variante que dé ese fondo a la lista.
- **Forma de la API compuesta.** La historia nombra `Tab` y `TabPanel`; el diseño previo usaba `Tabs.Tab` y `Tabs.Panel`. Un Server Component no puede acceder a las propiedades de un componente cliente, así que la notación con punto no le sirve. La historia tampoco incluye un componente para la lista: el plan decide cómo se agrupan las pestañas.

## Capabilities

### New Capabilities

- `layout-and-navigation/navigate-between-views/tabs`: pestañas que alternan entre secciones de una misma página, con selección controlada o no controlada, pestañas deshabilitadas, navegación por teclado, orientación y apariencia configurables.

### Modified Capabilities

- Ninguna.

## Impact

- **Código nuevo**: `packages/ui/src/components/Tabs/` (componente, tipos, CSS BEM, tests con Vitest y axe, stories).
- **API pública**: `packages/ui/src/index.ts` exporta `Tabs`, sus partes y sus tipos.
- **Tokens**: harán falta tokens semánticos nuevos para los colores de la pestaña seleccionada, en `semantic-light.css` y `semantic-dark.css`, como los que tiene `Badge`.
- **Demo**: `TabsDemo.tsx`, `TabsPage.tsx`, ruta `/tabs` en `App.tsx` y entrada en `apps/react-demo/src/layout/DemoSidebar.tsx` (la historia lo llama `SidebarDemo.tsx`).
- **Storybook**: `Tabs.stories.tsx`, visible en `apps/storybook`.
- **Especificación viva y E2E**: `specs/features/layout-and-navigation/navigate-between-views/tabs.feature`, con sus pasos y Page Object en `apps/react-demo/tests/e2e/`.
- **Dependencias**: ninguna nueva en runtime.
- **Artefactos previos**: `changes/STORY-033-tabs-navegacion-secciones/` contiene un diseño y casos de prueba anteriores a esta especificación. Sirven como referencia, salvo en lo que contradicen los supuestos y los puntos a resolver.
