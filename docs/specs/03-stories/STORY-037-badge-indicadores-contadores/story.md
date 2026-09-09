---
alwaysApply: false
type: story
id: STORY-037
slug: STORY-037-badge-indicadores-contadores
title: "Badge — indicadores y contadores superpuestos"
status: READY-FOR-IMPLEMENT
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-11
updated: 2026-06-11
related:
  - EPIC-002-fundation
---
**FINVEST Score:** 4.50 / 5.0
**FINVEST Decisión:** APROBADA
---
[[EPIC-002-fundation]]

# 📖 Historia: Badge — indicadores y contadores superpuestos

**Como** desarrollador que construye listas, tablas y menús con `@tatians-react-ui-lib/ui`  
**Quiero** un componente `<Badge>` que superponga un contador o un punto de estado sobre otro elemento (un ícono, un avatar o un botón), con colores semánticos y un tope de conteo  
**Para** comunicar de un vistazo el número de elementos pendientes o un estado activo sin construir el posicionamiento ni el truncado del contador desde cero

## ✅ Criterios de aceptación

### Escenario principal – Contador superpuesto sobre un ícono

```gherkin
Dado que renderizo <Badge content="5" color="danger"> con un ícono de notificaciones como hijo
Cuando el componente se monta en el DOM
Entonces se muestra el ícono con un indicador "5" superpuesto en la esquina superior derecha por defecto
  Y el indicador aplica el color semántico danger mediante tokens "--ui-*"
```

### Escenario alternativo – Truncado por maxCount y modo punto

```gherkin
Dado que renderizo <Badge content="120" maxCount="99">
Cuando el componente se monta
Entonces el indicador muestra el texto "99+"
  Pero si se renderiza <Badge isDot> sin content, el indicador se muestra como un punto sin número
```

### Escenario con datos – El indicador aplica el color y la posición indicados

```gherkin
Escenario: Badge aplica el color "<color>" y la posición "<placement>" indicados
  Dado que renderizo <Badge content="3" color="<color>" placement="<placement>">
  Cuando el componente se monta en el DOM
  Entonces el indicador se muestra con el color semántico "<color>" en la posición "<placement>"
Ejemplos:
  | color   | placement    |
  | primary | top-right    |
  | success | bottom-right |
  | warning | top-left     |
```

### Requerimiento: anatomía y API

El componente DEBE renderizar `data-testid` por defecto (`ui-badge`) y aceptar la prop `testId`. Soporta `content` (número o texto corto), `isDot` (indicador sin contenido), `maxCount` (tope que produce el sufijo `+`, p. ej. "99+"), `color` semántico (`primary`, `secondary`, `success`, `warning`, `danger`, `default`), `variant` visual (`solid`, `flat`, `faded`), `placement` (`top-right`, `top-left`, `bottom-right`, `bottom-left`), `shape` (`circle`, `rectangle`) e `isInvisible` para ocultarlo sin desmontar el hijo.

### Requerimiento: componente en la demo

DEBE incluir ejemplos en la app demo (`BadgeDemo.tsx` + `BadgePage.tsx` + Route en `App.tsx` + entrada en `SidebarDemo.tsx`) cubriendo contador, modo punto, maxCount y colores.

### Requerimiento: componente en Storybook

DEBE incluir stories (`Badge.stories.tsx`) para colores, variantes, posiciones y modo punto.

## ⚙️ Criterios no funcionales

* Accesibilidad (WCAG 2.1 AA): el contador no se comunica solo por color; el indicador expone un nombre accesible del conteo (p. ej. `aria-label="5 notificaciones"`) o texto accesible equivalente; el modo punto incluye una descripción accesible cuando comunica estado.
* Estilo: todos los colores, tamaños, radios y offsets provienen de tokens semánticos `--ui-*` (sin valores hardcodeados); soporta tema claro y oscuro.
* Tipado: componente como función pura (no `React.FC`), props tipadas con `interface`; valores inválidos de `color`, `variant`, `placement` o `shape` producen error de compilación TypeScript en modo strict.
* Valor observable: el usuario percibe de un vistazo el número de elementos pendientes o el estado activo sobre el elemento sin abrirlo, reduciendo los pasos necesarios para detectar novedades en listas, tablas y menús.

## 📎 Notas / contexto adicional

- El inventario de props y la nomenclatura de clases CSS (BEM) son **intención de producto**; su contrato definitivo se cierra en `design.md`, no en los criterios de aceptación.
- El Badge envuelve a su hijo (`children`) y posiciona el indicador relativo a ese contenedor; si no recibe hijo, puede renderizar el indicador de forma independiente.
- Inspirado en el Badge de HeroUI (content, isDot, color, variant, placement, shape, isInvisible, showOutline).
- **Fuera de scope (futuras historias):** animación de aparición/cambio del contador, `showOutline` configurable, tamaños múltiples del indicador y badges arrastrables/interactivos. Esta historia se acota a contador/punto + colores/variantes + placement + maxCount + accesibilidad para cumplir INVEST "Small".
