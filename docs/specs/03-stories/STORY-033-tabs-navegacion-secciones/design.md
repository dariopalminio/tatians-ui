---
alwaysApply: false
type: design
id: STORY-033
slug: STORY-033-tabs-navegacion-secciones-design
title: "Design: Tabs — navegación entre secciones con variantes, selección y accesibilidad"
story: STORY-033
created: 2026-06-11
updated: 2026-06-11
status: PLANNING
substatus: IN-PROGRESS
related:
  - STORY-033-tabs-navegacion-secciones
---

[[STORY-033-tabs-navegacion-secciones]]

## Context

El proyecto necesita un componente `<Tabs>` compuesto con patrón compound component (similar a `Switch`). La librería ya tiene `Switch` con `Object.assign` + context, y `Alert` con variantes de color. El patrón de roving tabindex (solo la pestaña activa tiene `tabIndex=0`) es el estándar ARIA para `tablist`. // satisface: AC-1, AC-2, AC-3.

## Goals / Non-Goals

**Goals:**
- Compound component: `Tabs` + `Tab` + `TabPanel` vía dot notation // satisface: AC-1
- Selección controlada (`selectedKey`/`onSelectionChange`) y no controlada (`defaultSelectedKey`) // satisface: AC-1
- Props de variante visual: `variant` (`underlined|solid|bordered|light`), `size` (`sm|md|lg`), `color`, `orientation` (`horizontal|vertical`) // satisface: AC-1
- `isDisabled` por pestaña — tab no seleccionable, `aria-disabled="true"` // satisface: AC-2
- Teclado: flechas, Home, End con roving tabindex // satisface: AC-3
- ARIA: `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby` // satisface: AC-1, AC-2, AC-3
- `data-testid` por defecto `"ui-tabs"` y prop `testId`

**Non-Goals:**
- Scroll/overflow con botones, lazy mount de paneles, pestañas cerrables, íconos/badges dentro del tab, indicador deslizante animado.

## Components Affected

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| `Tabs` (root) | crear | `packages/ui/src/components/Tabs/Tabs.tsx` | AC-1, AC-2, AC-3 |
| `TabsTab` | crear | `packages/ui/src/components/Tabs/TabsTab.tsx` | AC-1, AC-2, AC-3 |
| `TabsPanel` | crear | `packages/ui/src/components/Tabs/TabsPanel.tsx` | AC-1 |
| `TabsContext` | crear | `packages/ui/src/components/Tabs/TabsContext.tsx` | AC-1, AC-2, AC-3 |
| `types.ts` | crear | `packages/ui/src/components/Tabs/types.ts` | — |
| `Tabs.css` | crear | `packages/ui/src/components/Tabs/Tabs.css` | criterios no funcionales |
| `Tabs/index.ts` | crear | `packages/ui/src/components/Tabs/index.ts` | — |
| `Tabs.stories.tsx` | crear | `packages/ui/src/components/Tabs/Tabs.stories.tsx` | requerimiento Storybook |
| `Tabs.test.tsx` | crear | `packages/ui/src/components/Tabs/Tabs.test.tsx` | todos los ACs |
| `packages/ui/src/index.ts` | modificar | exportar `Tabs`, `TabsProps` | — |
| `TabsDemo.tsx` | crear | `apps/react-demo/src/components/TabsDemo.tsx` | requerimiento demo |
| `TabsPage.tsx` | crear | `apps/react-demo/src/pages/TabsPage.tsx` | requerimiento demo |
| `App.tsx` | modificar | añadir `<Route path="/tabs">` | requerimiento demo |
| `SidebarDemo.tsx` | modificar | añadir entrada Tabs | requerimiento demo |

## Interfaces

```ts
export type TabsVariant     = "underlined" | "solid" | "bordered" | "light";
export type TabsSize        = "sm" | "md" | "lg";
export type TabsColor       = "default" | "primary" | "secondary" | "warning" | "danger" | "success";
export type TabsOrientation = "horizontal" | "vertical";

export interface TabsProps {
  selectedKey?: string;
  defaultSelectedKey?: string;
  onSelectionChange?: (key: string) => void;
  variant?: TabsVariant;        // default: "underlined"
  size?: TabsSize;              // default: "md"
  color?: TabsColor;            // default: "primary"
  orientation?: TabsOrientation;// default: "horizontal"
  className?: string;
  testId?: string;
  children: React.ReactNode;
}

export interface TabProps {
  id: string;           // key único de la pestaña
  children: React.ReactNode;
  isDisabled?: boolean;
  className?: string;
}

export interface TabPanelProps {
  id: string;           // coincide con Tab.id
  children: React.ReactNode;
  className?: string;
}
```

## CSS — BEM y Tokens

```
ui-tabs                       — contenedor raíz
ui-tabs--horizontal/vertical  — orientación
ui-tabs--sm/md/lg             — tamaño
ui-tabs__list                 — tablist
ui-tabs__tab                  — tab individual
ui-tabs__tab--selected        — pestaña activa
ui-tabs__tab--disabled        — pestaña deshabilitada
ui-tabs__panel                — tabpanel (oculto con hidden attr o display:none)
ui-tabs--underlined/solid/bordered/light  — variante visual
```

Tokens: `--ui-action-primary`, `--ui-border-default`, `--ui-fg-default`, `--ui-bg-surface`, `--ui-fg-muted` (sin hardcodear).

## Flujos Clave

### Flujo 1: Cambiar pestaña (AC-1)
```
Clic en Tab "Detalles"
→ TabsRoot actualiza selectedKey = "details"
→ Tab "Detalles": aria-selected="true", tabIndex=0
→ TabPanel "details": visible; demás paneles: hidden
→ Tabs anteriores: aria-selected="false", tabIndex=-1
```

### Flujo 2: Pestaña deshabilitada (AC-2)
```
Clic en Tab isDisabled=true
→ onClick ignorado; selectedKey sin cambio
→ Tab: aria-disabled="true", tabIndex=-1 (excluido de roving tabindex)
```

### Flujo 3: Teclado ArrowRight/End/Home (AC-3)
```
ArrowRight → foco al siguiente tab no-disabled (circular)
End        → foco al último tab no-disabled
Home       → foco al primer tab no-disabled
Enter/Space → selecciona el tab enfocado
```

## Decisions

| Decisión | Opción elegida | Alternativas rechazadas | Justificación |
|---|---|---|---|
| Gestión de foco | Roving tabindex (solo tab activo con tabIndex=0) | Focus management con `useRef` directo | Patrón ARIA estándar para tablist; compatible con lectores de pantalla |
| Estado de selección | Context (como Switch) | Props drilling hasta Tab/TabPanel | Mantiene consistencia con el patrón de la librería |
| Panel oculto | atributo `hidden` o `display:none` CSS | `visibility:hidden` | `hidden` es semántico y suprime la navegación por teclado dentro del panel oculto |
| Compound notation | `Object.assign(TabsRoot, { Tab, Panel })` | Componentes separados | Consistencia con Switch y patrón HeroUI |

## Risks / Trade-offs

- El compound pattern requiere que el consumer arme `Tab` + `TabPanel` con IDs coincidentes; error de IDs resulta en panel no vinculado — documentar con JSDoc.
- El modo vertical requiere ajustes de layout CSS; se planifica pero los estilos se limitan a orientación básica.

## Open Questions

Sin preguntas abiertas.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| 1 | Clic en tab → panel visible, aria-selected="true" | CT + axe | AC-1 |
| 2 | Tab disabled no cambia selección, aria-disabled="true" | CT | AC-2 |
| 3 | ArrowRight/End/Home mueven el foco correctamente | CT con userEvent | AC-3 |
| 4 | data-testid="ui-tabs" por defecto | CT | API pública |

## Registro de Cambios (CR)

Sin CRs detectados.
