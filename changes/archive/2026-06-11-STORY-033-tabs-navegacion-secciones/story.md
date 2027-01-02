---
alwaysApply: false
type: story
id: STORY-033
slug: STORY-033-tabs-navegacion-secciones
title: "Tabs — navegación entre secciones con variantes, selección y accesibilidad"
status: CANCELED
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

# 📖 Historia: Tabs — navegación entre secciones con variantes, selección y accesibilidad

**Como** desarrollador que organiza contenido en una misma página con `@tatians-react-ui-lib/ui`  
**Quiero** un componente `<Tabs>` compuesto (lista de pestañas + paneles) con variantes visuales, tamaños, colores semánticos, orientación y selección controlada o no controlada  
**Para** permitir al usuario alternar entre secciones relacionadas sin recargar la página y de forma accesible, sin construir la gestión de foco ni el ARIA desde cero

## ✅ Criterios de aceptación

### Escenario principal – Cambiar de pestaña muestra el panel correspondiente

```gherkin
Dado que renderizo <Tabs> con las pestañas "Resumen", "Detalles" y "Reseñas" y la primera seleccionada por defecto
Cuando el usuario hace clic en la pestaña "Detalles"
Entonces la pestaña "Detalles" queda seleccionada con aria-selected="true"
  Y se muestra el panel asociado (role="tabpanel") y se ocultan los demás
```

### Escenario alternativo – Pestaña deshabilitada no es seleccionable

```gherkin
Dado que renderizo <Tabs> donde la pestaña "Reseñas" tiene isDisabled=true
Cuando el usuario intenta activar la pestaña "Reseñas" con clic o Enter
Entonces no cambia la selección y la pestaña expone aria-disabled="true"
  Pero la selección y el panel visible permanecen sin cambios
```

### Escenario con datos – Navegación por teclado entre pestañas

```gherkin
Escenario: La tecla "<tecla>" mueve el foco/selección a la pestaña esperada
  Dado que el foco está sobre la lista de pestañas (role="tablist") con "Resumen" seleccionada
  Cuando el usuario presiona la tecla "<tecla>"
  Entonces la pestaña enfocada y seleccionada es "<resultado>"
Ejemplos:
  | tecla         | resultado |
  | Flecha Derecha| Detalles  |
  | End           | Reseñas   |
  | Home          | Resumen   |
```

### Requerimiento: anatomía y API

El componente DEBE renderizar `data-testid` por defecto (`ui-tabs`) y aceptar la prop `testId`. Anatomía compuesta: `Tabs` (contenedor), `Tab` (pestaña) y `TabPanel` (contenido). Soporta `variant` visual (`underlined`, `solid`, `bordered`, `light`), `size` (`sm`, `md`, `lg`), `color` semántico, `orientation` (`horizontal`, `vertical`), selección controlada (`selectedKey` + `onSelectionChange`) y no controlada (`defaultSelectedKey`), y `isDisabled` por pestaña.

### Requerimiento: componente en la demo

DEBE incluir ejemplos en la app demo (`TabsDemo.tsx` + `TabsPage.tsx` + Route en `App.tsx` + entrada en `SidebarDemo.tsx`) cubriendo variantes, tamaños, orientación y pestaña deshabilitada.

### Requerimiento: componente en Storybook

DEBE incluir stories (`Tabs.stories.tsx`) para variantes, tamaños, colores y orientación.

## ⚙️ Criterios no funcionales

* Accesibilidad (WCAG 2.1 AA): la lista usa `role="tablist"`, cada pestaña `role="tab"` con `aria-selected` y el contenido `role="tabpanel"` vinculado vía `aria-controls`/`aria-labelledby`; navegación por teclado con flechas, `Home` y `End`; solo la pestaña activa es tabbable (patrón roving tabindex); respeta `prefers-reduced-motion`.
* Estilo: todos los colores, tamaños, radios e indicadores provienen de tokens semánticos `--ui-*` (sin valores hardcodeados); soporta tema claro y oscuro.
* Tipado: componentes como funciones puras (no `React.FC`), props tipadas con `interface`; valores inválidos de `variant`, `size`, `color` u `orientation` producen error de compilación TypeScript en modo strict.
* Valor observable: el usuario alterna entre secciones relacionadas sin recargar la página ni perder contexto, reduciendo la navegación a un solo clic por sección.

## 📎 Notas / contexto adicional

- El inventario de props/variantes y la nomenclatura de clases CSS (BEM) son **intención de producto**; su contrato definitivo se cierra en `design.md`, no en los criterios de aceptación.
- Inspirado en el componente Tabs de HeroUI (variantes underlined/solid/bordered/light, color, size, orientación, selección controlada/no controlada, disabledKeys).
- **Fuera de scope (futuras historias):** generación dinámica de pestañas a partir de una colección de datos, scroll/overflow con botones de desplazamiento, lazy mount/desmontaje de paneles, pestañas cerrables, íconos/badges dentro de la pestaña e indicador deslizante animado. Esta historia se acota a anatomía + variantes/tamaños/colores + selección + navegación por teclado + accesibilidad para cumplir INVEST "Small".
- CANCELED: fue cancelada por haber sido implementada por changes\add-tabs usando specagile.