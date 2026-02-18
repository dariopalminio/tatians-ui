# Implementation Plan: Configuración de Tipo de Apertura del Sidebar

**Branch**: `feat/009-sidebar-type-config` | **Date**: 2026-02-17 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `.specify/specs/009-sidebar-type-config/spec.md`

## Summary

Agregar una prop `openType: 'push' | 'float'` al componente Sidebar que determina cómo se abre al hacer clic en el botón "Open sidebar" del Topbar. El tipo "push" (valor por defecto) mantiene el comportamiento actual — desplaza el contenido. El tipo "float" abre el sidebar como overlay flotante sin desplazar nada, reutilizando los estilos CSS y la apariencia visual del modo flotante por hover existente (spec 008). Se introduce un nuevo estado `isFloatingPinned` para distinguir la apertura flotante por clic (permanente hasta cierre explícito) del modo flotante por hover (temporal, se cierra al salir el mouse). El comportamiento de hover y mobile NO se modifica.

## Technical Context

**Language/Version**: TypeScript 5.x + React 18.2+
**Primary Dependencies**: React (peer), focus-trap-react (excepción ZED)
**Storage**: N/A (estado en React — no persiste)
**Testing**: Vitest (unit) + Playwright (e2e)
**Target Platform**: Navegadores modernos (desktop + mobile), Next.js 13.4+ compatible
**Project Type**: Monorepo (Turborepo) — librería UI (`packages/ui/`) + demo (`apps/demo/`)
**Performance Goals**: Transiciones < 300ms, sin re-renders innecesarios en componentes no afectados
**Constraints**: Zero-runtime CSS, sin dependencias externas, retrocompatibilidad total
**Scale/Scope**: 4 archivos core a modificar, 0 archivos nuevos, ~150 líneas de cambio estimadas

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Notas |
|------|--------|-------|
| TypeScript Strict Mode | ✅ PASS | Props tipadas con union type `'push' \| 'float'`, sin `any` |
| Accessibility WCAG 2.1 AA | ✅ PASS | Keyboard: Enter/Space respeta openType. Escape cierra floating pinned. Focus management idéntico |
| CSS Zero-Runtime | ✅ PASS | Sin nuevas clases CSS. Reutiliza `ui-sidebar--floating` existente |
| Controlled Component | ✅ PASS | `openType` es prop controlada, no estado interno |
| Stateless by default | ✅ PASS | `openType` default `'push'` preserva comportamiento actual |
| Extensible Styles | ✅ PASS | `className` prop sin cambios |
| Design Tokens | ✅ PASS | Reutiliza tokens existentes (`--ui-shadow-lg`, `--ui-sidebar-floating-z`) |
| BEM Naming | ✅ PASS | Sin clases nuevas, reutiliza `ui-sidebar--floating` |
| Tests Obligatorios | ✅ PASS | Unit tests nuevos para `openType`, e2e tests actualizados |
| data-testid | ✅ PASS | `testId` prop sin cambios |
| Next.js Compatibility | ✅ PASS | `"use client"` ya presente en archivos afectados |
| Zero External Dependencies | ✅ PASS | Sin dependencias nuevas |
| Semver | ✅ PASS | MINOR — nueva prop backward-compatible, sin breaking changes |
| Code/Props en inglés | ✅ PASS | `openType`, `SidebarOpenType`, `isFloatingPinned` — todo en inglés |
| Specs en español | ✅ PASS | Spec y plan en español |

**Gate result**: ✅ ALL PASS — No hay violaciones. Se puede proceder.

### Post-Design Re-check

| Gate | Status | Notas |
|------|--------|-------|
| Todos los gates | ✅ PASS | El diseño no introduce violaciones. Se reutilizan clases CSS existentes, lógica del hook de floating no se modifica, contrato de props es additive-only |

## Project Structure

### Documentation (this feature)

```text
.specify/specs/009-sidebar-type-config/
├── plan.md              # This file
├── spec.md              # Feature specification
├── research.md          # Phase 0: research findings
├── data-model.md        # Phase 1: state model and transitions
├── quickstart.md        # Phase 1: usage examples
├── contracts/           # Phase 1: TypeScript interfaces
│   ├── ComponentProps.ts
│   └── ComponentClasses.ts
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (archivos afectados)

```text
packages/ui/src/
├── layout/
│   ├── AppLayout/
│   │   ├── AppLayout.tsx        # MODIFY: add sidebarOpenType + sidebarFloatingPinned state
│   │   └── LayoutContext.tsx     # MODIFY: extend LayoutContextValue interface
│   ├── Sidebar/
│   │   ├── Sidebar.tsx           # MODIFY: add openType prop, isFloatingPinned logic, update handleClose
│   │   ├── Sidebar.test.tsx      # MODIFY: add tests for openType prop
│   │   └── Sidebar.css           # NO CHANGE: reuses existing floating classes
│   ├── Topbar/
│   │   └── Topbar.tsx            # MODIFY: read openType from context, bifurcate handleOpenSidebar
│   └── hooks/
│       └── useSidebarFloating.ts # NO CHANGE: hover behavior untouched
└── index.ts                      # MODIFY: export SidebarOpenType type

apps/demo/src/components/
└── Layout.tsx                    # MODIFY: add openType demo control

apps/demo/e2e/
├── pages/
│   └── LayoutPage.ts             # MODIFY: add methods for openType testing
└── specs/layout/
    └── sidebar-floating.spec.ts  # MODIFY: add openType float tests
```

**Structure Decision**: Monorepo existente. No se crean archivos nuevos en `packages/ui/` — solo modificaciones a archivos existentes. El tipo `SidebarOpenType` se define en `LayoutContext.tsx` (junto a la interfaz que lo consume) y se re-exporta desde `index.ts`.

## Implementation Design

### 1. Nuevo tipo: `SidebarOpenType`

```typescript
export type SidebarOpenType = 'push' | 'float';
```

Definido en `LayoutContext.tsx` (co-localizado con `LayoutContextValue` que lo consume), re-exportado desde `index.ts`.

### 2. Nueva prop en SidebarProps

```typescript
export interface SidebarProps {
  // ... existing props ...

  /**
   * How the sidebar opens when clicking "Open sidebar" (Feature 009)
   * - 'push': expands displacing content (default, current behavior)
   * - 'float': opens as floating overlay without displacing content
   * @default 'push'
   */
  openType?: SidebarOpenType;
}
```

### 3. LayoutContext extension

```typescript
export interface LayoutContextValue {
  // ... existing fields ...

  /** Sidebar's configured open type */
  sidebarOpenType: SidebarOpenType;
  setSidebarOpenType: (type: SidebarOpenType) => void;

  /** Whether sidebar is in pinned floating state (opened via click with openType='float') */
  sidebarFloatingPinned: boolean;
  setSidebarFloatingPinned: (pinned: boolean) => void;
}
```

### 4. AppLayout state additions

```typescript
const [sidebarOpenType, setSidebarOpenTypeRaw] = useState<SidebarOpenType>('push');
const [sidebarFloatingPinned, setSidebarFloatingPinnedRaw] = useState(false);
const setSidebarOpenType = useCallback((t: SidebarOpenType) => setSidebarOpenTypeRaw(t), []);
const setSidebarFloatingPinned = useCallback((p: boolean) => setSidebarFloatingPinnedRaw(p), []);
```

### 5. Sidebar: propagate openType → context

```typescript
useEffect(() => {
  setSidebarOpenType(openType);
}, [openType, setSidebarOpenType]);
```

### 6. Sidebar: handle floatingPinned in CSS classes

```typescript
const sidebarClasses = [
  'ui-sidebar',
  collapsed && !isMobile && !sidebarFloatingPinned && 'ui-sidebar--collapsed',
  (isFloating || sidebarFloatingPinned) && 'ui-sidebar--floating',
  // ... rest unchanged
].filter(Boolean).join(' ');
```

### 7. Sidebar: update handleClose

```typescript
const handleClose = () => {
  if (sidebarFloatingPinned) {
    // Close pinned float → collapse directly
    setSidebarFloatingPinned(false);
    onCollapse?.(true);
  } else if (isFloating) {
    // Current behavior: convert hover-float to persistent expand
    onCollapse?.(false);
  } else {
    // Current behavior: collapse expanded sidebar
    onCollapse?.(true);
  }
};
```

### 8. Sidebar: floating backdrop shows for pinned too

```typescript
{(isFloating || sidebarFloatingPinned) && (
  <div className="ui-sidebar__floating-backdrop" onClick={handleBackdropClick} />
)}
```

### 9. Sidebar: ignore mouse leave when pinned

```typescript
onMouseEnter={(collapsed && enableFloatingMode && isDesktop && !sidebarFloatingPinned) ? handleMouseEnter : undefined}
onMouseLeave={(collapsed && enableFloatingMode && isDesktop && !sidebarFloatingPinned) ? handleMouseLeave : undefined}
```

### 10. Topbar: bifurcate handleOpenSidebar

```typescript
const { sidebarOpenType, setSidebarFloatingPinned } = useLayoutContext();

const handleOpenSidebar = () => {
  if (sidebarOpenType === 'float') {
    setSidebarFloatingPinned(true);
  } else {
    setSiderCollapsed(false);
  }
};
```

### 11. Reset floatingPinned on persistent expand

```typescript
// In Sidebar:
useEffect(() => {
  if (!collapsed && sidebarFloatingPinned) {
    setSidebarFloatingPinned(false);
  }
}, [collapsed, sidebarFloatingPinned, setSidebarFloatingPinned]);
```

### 12. Validate openType in development

```typescript
useEffect(() => {
  if (process.env.NODE_ENV === 'development') {
    if (openType && openType !== 'push' && openType !== 'float') {
      console.warn(
        `Sidebar: Invalid openType "${openType}". ` +
        'Supported values are "push" and "float". Falling back to "push".'
      );
    }
  }
}, [openType]);
```

## State Machine Summary

```
States: Collapsed | Push-Expanded | Float-Hover | Float-Pinned | Mobile-Drawer

Collapsed + click(push)    → Push-Expanded     [setSiderCollapsed(false)]
Collapsed + click(float)   → Float-Pinned      [setSidebarFloatingPinned(true)]
Collapsed + hover          → Float-Hover        [useSidebarFloating]
Float-Hover + mouse-leave  → Collapsed          [useSidebarFloating]
Float-Hover + click(push)  → Push-Expanded      [setSiderCollapsed(false)]
Float-Hover + click(float) → Float-Pinned       [setSidebarFloatingPinned(true)]
Float-Pinned + close       → Collapsed          [setSidebarFloatingPinned(false) + onCollapse(true)]
Float-Pinned + backdrop    → Collapsed          [same as close]
Float-Pinned + escape      → Collapsed          [same as close]
Float-Pinned + nav-click   → Collapsed          [same as close]
Push-Expanded + close      → Collapsed          [onCollapse(true)]
```

## Complexity Tracking

> Sin violaciones — no aplica.
