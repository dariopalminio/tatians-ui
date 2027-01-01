# Proposal

## Why

Quien construye listas, tablas o menús con la librería no tiene cómo mostrar un contador o un punto de estado sobre un ícono, un avatar o un botón. Hoy debe resolver a mano el posicionamiento, el tope de conteo y el texto para lectores de pantalla. Un componente `Badge` cubre ese hueco (FR-044; origen: STORY-037) y permite ver de un vistazo los elementos pendientes o un estado activo sin abrir el elemento.

## What Changes

- Nuevo componente público `Badge` en `@tatians-react-ui-lib/ui`, con sus tipos exportados.
- Envuelve a su hijo y superpone un indicador en una de sus esquinas con `placement`: `top-right` (por defecto), `top-left`, `bottom-right` o `bottom-left`. Sin hijo, el indicador se muestra solo.
- Contador con `content` (número o texto corto) y tope con `maxCount`, que produce el sufijo `+` ("99+").
- Modo punto con `isDot`, sin número.
- Apariencia con `color` (`default`, `primary`, `secondary`, `success`, `warning`, `danger`), `variant` (`solid`, `flat`, `faded`) y `shape` (`circle`, `rectangle`).
- `isInvisible` oculta el indicador sin desmontar el hijo.
- Descripción accesible proporcionada por el consumidor, por ejemplo "5 notificaciones".
- `data-testid` por defecto `ui-badge`, sustituible con `testId`.
- Página de demo con contador, modo punto, tope y colores; stories de colores, variantes, posiciones y modo punto; escenarios E2E.

No hay cambios incompatibles: es un componente aditivo.

**Fuera de alcance** (historias futuras):

- Animación de aparición o de cambio del contador.
- `showOutline` configurable y tamaños múltiples del indicador.
- Badges arrastrables o interactivos.
- Anuncio en vivo de los cambios del contador a lectores de pantalla.

### Supuestos registrados

La historia no fija estos puntos. Se adoptan para cerrar el comportamiento observable y pueden revisarse:

1. **`shape` es la forma del indicador**, no la del hijo como en HeroUI. Vale `circle` por defecto y no afecta al punto, que siempre es redondo.
2. **Valores por defecto**: `color="default"`, `variant="solid"`, `maxCount=99`.
3. **El tope se aplica a contenidos numéricos**: números y textos formados solo por dígitos, como `"120"`. Un texto como `"Nuevo"` se muestra tal cual.
4. **`maxCount` es un número** (`maxCount={99}`). La historia lo escribe `maxCount="99"`, que se interpreta como notación abreviada.
5. **El cero se muestra.** `content={0}` presenta "0"; quien quiera ocultarlo usa `isInvisible`.
6. **Sin `content` ni `isDot` no hay indicador**, solo el hijo.
7. **`isDot` prevalece sobre `content`** cuando se pasan ambos.
8. **La descripción accesible la escribe el consumidor.** La librería no puede saber si "5" son notificaciones o mensajes, ni en qué idioma decirlo. Sin ella, el contador se lee con su texto visible y el punto se trata como decorativo.
9. **El indicador no estorba al hijo.** Un clic sobre el indicador llega al botón que tiene debajo.

### Puntos a resolver en el plan

- **Cómo exponer la descripción accesible.** El diseño de STORY-037 pone `aria-label` en un `<span>` sin rol, y ARIA no permite dar nombre a ese elemento. Además, si el hijo es un botón, la descripción queda fuera de su nombre y no se lee al llegar a él con Tab.
- **Contraste de los colores.** Los tokens de `Alert`, que STORY-037 tomaba como patrón, no alcanzan el 4.5:1 de WCAG AA en varios casos. En tema claro, el texto blanco sobre fondo sólido da 2.04:1 en `warning`, 2.38:1 en `success` y 4.13:1 en `danger`. También fallan `flat` en `success` (4.44:1) y `warning` (3.92:1). Además, `secondary` y `default` comparten casi todos sus valores y apenas se distinguen. Probablemente hagan falta tokens propios del Badge.

## Capabilities

### New Capabilities

- `content-and-feedback/communicate-with-users/badge`: indicador superpuesto a otro elemento que comunica un conteo, un texto corto o un estado, con tope, colores semánticos, posición y descripción accesible.

### Modified Capabilities

- Ninguna.

## Impact

- **Código nuevo**: `packages/ui/src/components/Badge/` (componente, tipos, CSS BEM, tests con Vitest y axe, stories).
- **API pública**: `packages/ui/src/index.ts` exporta `Badge` y sus tipos.
- **Tokens**: posibles tokens semánticos nuevos en tema claro y oscuro, según los puntos a resolver.
- **Demo**: `BadgeDemo.tsx`, `BadgePage.tsx`, ruta `/badge` en `App.tsx` y entrada en `apps/react-demo/src/layout/DemoSidebar.tsx` (la historia lo llama `SidebarDemo.tsx`).
- **Especificación viva y E2E**: `specs/features/content-and-feedback/communicate-with-users/badge.feature`, con sus pasos y Page Object en `apps/react-demo/tests/e2e/`.
- **Dependencias**: ninguna nueva en runtime.
- **Artefactos previos**: `changes/STORY-037-badge-indicadores-contadores/` contiene un diseño y casos de prueba anteriores a esta especificación. Sirven como referencia, con las salvedades de los puntos a resolver.
