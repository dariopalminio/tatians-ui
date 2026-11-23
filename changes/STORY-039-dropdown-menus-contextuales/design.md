---
alwaysApply: false
type: design
id: STORY-039
slug: STORY-039-dropdown-menus-contextuales-design
title: "Design: Dropdown — menús contextuales de acciones"
story: STORY-039
created: 2026-06-11
updated: 2026-06-11
status: PLANNING
substatus: IN-PROGRESS
related:
  - STORY-039-dropdown-menus-contextuales
---

[[STORY-039-dropdown-menus-contextuales]]

## Context

El Dropdown sigue el patrón compound component: `Dropdown` (root) + `Dropdown.Trigger` + `Dropdown.Menu` + `Dropdown.Item`, comunicados vía React Context. Usa `focus-trap-react` (excepción documentada a Zero External Dependencies) para confinar el foco dentro del menú mientras está abierto. `placement` configura la posición del panel usando CSS positioning. // satisface: AC-1, AC-2, AC-3.

## Goals / Non-Goals

**Goals:**
- Compound: `Dropdown.Trigger` abre/cierra, `Dropdown.Menu` contiene ítems, `Dropdown.Item` acciona // satisface: AC-1, AC-2, AC-3
- Trigger: `aria-haspopup="menu"`, `aria-expanded`, `aria-controls` // criterio no funcional
- Menu: `role="menu"`, `focus-trap-react` activo al abrir, foco al primer ítem accionable // AC-1
- Item: `role="menuitem"`, `isDisabled` → `aria-disabled="true"` + no acciona, `color="danger"` estilo destructivo // AC-2
- Teclado: ArrowDown/Up navega ítems, Enter/Space activa, Escape cierra, typeahead // AC-3, criterio no funcional
- Cierre: al activar ítem, al presionar Escape, al hacer clic fuera (click-outside handler) // AC-1, AC-2
- `placement`: `bottom-start` (default), `bottom-end`, `top-start`, `top-end` // criterio no funcional
- `data-testid="ui-dropdown"` por defecto; prop `testId`

**Non-Goals:**
- `selectionMode` single/multiple, `DropdownSection`, descripciones secundarias, atajos de teclado visuales, posicionamiento con colisión/flip automático.

## Components Affected

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| `DropdownRoot` + `Dropdown` | crear | `packages/ui/src/components/Dropdown/Dropdown.tsx` | AC-1, AC-2, AC-3 |
| `DropdownTrigger` | crear | `packages/ui/src/components/Dropdown/DropdownTrigger.tsx` | AC-1, AC-2 |
| `DropdownMenu` | crear | `packages/ui/src/components/Dropdown/DropdownMenu.tsx` | AC-1, AC-3 |
| `DropdownItem` | crear | `packages/ui/src/components/Dropdown/DropdownItem.tsx` | AC-1, AC-2, AC-3 |
| `DropdownContext` | crear | `packages/ui/src/components/Dropdown/DropdownContext.ts` | — |
| `useDropdown` hook | crear | `packages/ui/src/components/Dropdown/useDropdown.ts` | AC-1, AC-2 |
| `useDropdownKeyboard` hook | crear | `packages/ui/src/components/Dropdown/useDropdownKeyboard.ts` | AC-3 |
| `types.ts` | crear | `packages/ui/src/components/Dropdown/types.ts` | — |
| `Dropdown.css` | crear | `packages/ui/src/components/Dropdown/Dropdown.css` | criterios no funcionales |
| `Dropdown/index.ts` | crear | `packages/ui/src/components/Dropdown/index.ts` | — |
| `Dropdown.stories.tsx` | crear | Storybook | Storybook |
| `Dropdown.test.tsx` | crear | Vitest | todos los ACs |
| `packages/ui/src/index.ts` | modificar | exportar Dropdown, DropdownProps, etc. | — |
| `DropdownDemo.tsx` | crear | `apps/react-demo/src/components/` | demo |
| `DropdownPage.tsx` | crear | `apps/react-demo/src/pages/` | demo |
| `App.tsx` | modificar | `<Route path="/dropdown">` | demo |
| `SidebarDemo.tsx` | modificar | entrada | demo |

## Interfaces

```ts
export type DropdownPlacement = "bottom-start" | "bottom-end" | "top-start" | "top-end";

export interface DropdownProps {
  placement?: DropdownPlacement;  // default: "bottom-start"
  children: React.ReactNode;
  testId?: string;
}

export interface DropdownTriggerProps {
  children: React.ReactElement;   // debe ser un elemento con ref
}

export interface DropdownMenuProps {
  children: React.ReactNode;
  className?: string;
}

export interface DropdownItemProps {
  label: string;
  startIcon?: React.ReactNode;
  isDisabled?: boolean;           // default: false
  color?: "default" | "danger";   // default: "default"
  onAction?: () => void;
  className?: string;
}

// Context
interface DropdownContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  triggerId: string;   // generado con useId
  menuId: string;      // generado con useId
}
```

**`useDropdown`** — gestiona `isOpen`, `open`, `close`, `toggle` y el click-outside handler (useEffect con `document.addEventListener("mousedown")`).

**`useDropdownKeyboard(items: HTMLElement[], isOpen: boolean, close: () => void)`** — gestiona ArrowDown/Up, Home/End, Escape, typeahead. Retorna `handleKeyDown` para el menú.

## Compound Pattern

```ts
// Object.assign (mismo patrón que Tabs)
export const Dropdown = Object.assign(DropdownRoot, {
  Trigger: DropdownTrigger,
  Menu: DropdownMenu,
  Item: DropdownItem,
});
```

## CSS — BEM

```
ui-dropdown                      — posición relativa (contiene trigger + menu)
ui-dropdown__menu                — panel flotante (position: absolute)
ui-dropdown__menu--open          — visible
ui-dropdown__menu--bottom-start/bottom-end/top-start/top-end — placement
ui-dropdown__item                — ítem del menú
ui-dropdown__item--disabled      — opacity reducida; pointer-events: none
ui-dropdown__item--danger        — color de texto en --ui-status-error
ui-dropdown__item-icon           — ícono opcional a la izquierda
```

Tokens: `--ui-surface-*`, `--ui-border-*`, `--ui-action-*`, `--ui-status-error`, `--ui-shadow-*`.

## Flujos Clave

### Flujo 1: Abrir y seleccionar ítem (AC-1)
```
Clic en Trigger:
→ toggle() → isOpen=true
→ Trigger: aria-expanded="true"
→ Menu: role="menu" visible, focus-trap activo
→ Foco al primer ítem accionable

Clic en "Editar":
→ onAction() invocado
→ close() → isOpen=false
→ focus-trap desactivado → foco regresa al Trigger
→ Trigger: aria-expanded="false"
```

### Flujo 2: Ítem deshabilitado + Escape (AC-2)
```
Menu abierto; "Duplicar" tiene isDisabled=true:
→ Clic/Enter en "Duplicar" → no invoca onAction (pointer-events:none; keydown ignorado)
→ aria-disabled="true"

Tecla Escape:
→ close() → isOpen=false → foco al Trigger
```

### Flujo 3: Navegación por teclado (AC-3)
```
ArrowDown: foco al siguiente ítem accionable (salta disabled)
ArrowUp:   foco al ítem anterior accionable
Home:      foco al primer ítem accionable
End:       foco al último ítem accionable
Enter/Space sobre ítem accionable: onAction() + close()
Typeahead: keydown de letra → primer ítem cuya label empieza por esa letra
```

## Decisions

| Decisión | Opción elegida | Alternativas rechazadas | Justificación |
|---|---|---|---|
| Gestión de foco | `focus-trap-react` | Loop manual con tabindex | `focus-trap-react` es la excepción documentada; evita reimplementar una librería bien probada |
| Click-outside | `useEffect` + `document.addEventListener("mousedown")` | Overlay invisible | Más limpio; no bloquea scroll ni clicks en el resto de la UI |
| Estado del menú | React state local en `useDropdown` | Estado global | El Dropdown es aislado; no necesita estado global |
| Compound pattern | `Object.assign` (igual que Tabs) | Children API sin estructura | Consistencia con el patrón ya establecido en la librería |

## Risks / Trade-offs

- `focus-trap-react` importa ~3 kB; es la única excepción a Zero External Dependencies — ya documentada en constitution.md.
- El consumer debe pasar un elemento con ref forwarding como hijo de `Dropdown.Trigger` (React.cloneElement con ref).
- El posicionamiento es CSS puro (position:absolute) — sin colisión/flip automático (fuera de scope).

## Open Questions

Sin preguntas abiertas.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| 1 | Clic en trigger → menu visible; aria-expanded="true" | CT | AC-1 |
| 2 | Clic en ítem → onAction invocado; menu cerrado; foco al trigger | CT | AC-1 |
| 3 | Ítem disabled no invoca onAction; aria-disabled="true" | CT | AC-2 |
| 4 | Escape → menu cerrado; foco al trigger; aria-expanded="false" | CT | AC-2 |
| 5 | ArrowDown/Up navegan ítems; Enter activa ítem | CT | AC-3 |

## Registro de Cambios (CR)

Sin CRs detectados.
