# Implementation Plan: Tipos para Sistema de Theming

**Branch**: `feat/004-theming-system-types` | **Date**: 2026-02-13 | **Spec**: `.specify/specs/004-theming-system-types/spec.md`  
**Input**: Feature specification from `.specify/specs/004-theming-system-types/spec.md`

## Summary

Establecer una capa de tipado estricto TypeScript para el sistema de diseño existente, expandiendo las variantes semánticas de color del componente Button de 3 (`primary`, `secondary`, `danger`) a 6 (`default`, `primary`, `secondary`, `success`, `warning`, `danger`), con interfaces reutilizables (`ThemeColors`, `LayoutTheme`, `ColorVariant`) que garanticen autocompletado en IDE, prevención de errores en tiempo de compilación, y extensibilidad controlada del `ThemeProvider` mediante objetos parciales.

## Technical Context

**Language/Version**: TypeScript 5+ (Strict Mode), React 18.2+  
**Primary Dependencies**: React (existente), sin dependencias nuevas  
**Storage**: CSS Variables nativas (sin cambios en persistencia)  
**Testing**: Vitest + React Testing Library (unitarios), Playwright (E2E - demostración visual)  
**Target Platform**: Navegadores modernos, Next.js 13.4+ (App Router), Vite  
**Project Type**: Monorepo (Turborepo) — `packages/ui` (librería), `apps/demo`, `apps/storybook`  
**Performance Goals**: Zero overhead (solo tipos, eliminados en build). Sin impacto en bundle size.  
**Constraints**: TypeScript strict mode. Sin breaking changes en API existente. Tokens CSS ya definidos en spec 003.  
**Scale/Scope**: ~6 archivos TypeScript modificados, ~3 archivos CSS modificados/creados, ~10 tests nuevos/actualizados

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Estado | Notas |
|---|---|---|
| **I. Código limpio (DRY, KISS, YAGNI)** | ✅ OK | Tipos centralizados eliminan strings mágicos. Tipo `ColorVariant` reutilizable. |
| **II. Estándares de código** | ✅ OK | PascalCase para tipos/interfaces. Export explícito desde index. Documentación JSDoc obligatoria. |
| **III. Accessibility-First (WCAG 2.1 AA)** | ✅ OK | Variantes `success`, `warning`, `danger` mejoran comunicación de estados. Accesibilidad preservada de spec 003. |
| **IV. TypeScript Strict (NON-NEGOTIABLE)** | ✅ OK | Interfaces completas. Sin `any`. Partials con `Partial<T>`. Literal types para variantes. |
| **V. Test Obligatorio** | ✅ OK | Tests unitarios (ThemeProvider con custom colors). Tests E2E (6 botones visibles). Tests de tipos (validación TS). |
| **VI. Testing IDs como API pública** | ✅ OK | Botones actualizados usan `data-testid="ui-button-{color}"` incluyendo nuevas variantes. |
| **VII. CSS plano + Zero-Runtime** | ✅ OK | Solo agregar CSS variables. Sin lógica de runtime. Tokens definidos en archivos CSS nativos. |
| **VIII. Compatibilidad Next.js** | ✅ OK | Tipos no afectan compatibilidad. Componentes mantienen `"use client"`. |

## Project Structure

### Documentation (this feature)

```text
specs/feat/004-theming-system-types/
├── plan.md              # Este archivo (plan de implementación)
├── data-model.md        # Modelo de tipos TypeScript (Phase 1)
└── quickstart.md        # Guía de uso rápido (Phase 1)
```

### Source Code (repository root)

```text
packages/ui/src/
├── tokens/                          # MODIFICAR — Agregar tokens CSS faltantes
│   ├── primitives.css               # EXISTENTE — Sin cambios (ya tiene success/warning)
│   ├── semantic-light.css           # MODIFICAR — Agregar tokens default, success, warning
│   ├── semantic-dark.css            # MODIFICAR — Agregar tokens default, success, warning
│   ├── spacing.css                  # EXISTENTE — Sin cambios
│   ├── typography.css               # EXISTENTE — Sin cambios
│   ├── radius.css                   # EXISTENTE — Sin cambios
│   └── shadows.css                  # EXISTENTE — Sin cambios
│
├── components/
│   ├── ThemeProvider/               # MODIFICAR — Agregar tipos extensibles
│   │   ├── types.ts                 # MODIFICAR — Agregar ThemeColors, LayoutTheme, ColorVariant
│   │   ├── ThemeProvider.tsx        # MODIFICAR — Aceptar props colors/spacing/partials
│   │   ├── ThemeProvider.test.tsx   # MODIFICAR — Tests con custom colors
│   │   ├── ThemeProvider.stories.tsx # MODIFICAR — Story con customización
│   │   └── index.ts                 # MODIFICAR — Exportar nuevos tipos
│   │
│   ├── Button/                      # MODIFICAR — Extender a 6 variantes
│   │   ├── Button.tsx               # MODIFICAR — ButtonColor = ColorVariant
│   │   ├── Button.css               # MODIFICAR — Agregar clases default, success, warning
│   │   ├── Button.test.tsx          # MODIFICAR — Tests para 6 variantes
│   │   ├── Button.stories.tsx       # MODIFICAR — Story con 6 botones
│   │   └── index.ts                 # MODIFICAR — Re-exportar ButtonColor=ColorVariant
│   │
│   └── ThemeToggle/                 # EXISTENTE — Sin cambios
│
└── index.ts                         # MODIFICAR — Exportar ThemeColors, LayoutTheme, ColorVariant

apps/demo/src/
├── App.tsx                          # MODIFICAR — Demo con 6 botones en fila
└── e2e/
    └── button.spec.ts               # MODIFICAR — Validar 6 botones visibles
```

**Structure Decision**: Se mantiene la estructura de monorepo existente. Los nuevos tipos se agregan a `ThemeProvider/types.ts` como single source of truth. Los componentes importan desde ahí para evitar duplicación.

---

## Phase 0: Research (SKIPPED - No Unknowns)

Esta feature no requiere research phase dado que:
- Los tokens CSS primitives ya existen (spec 003 completado)
- La arquitectura de ThemeProvider está establecida
- Los patrones de TypeScript son conocidos y documentados

**Decision**: Proceder directamente a Phase 1 (Design & Types).

---

## Phase 1: Design & Type System

### 1.1 Generate `data-model.md`

**Objetivo**: Documentar las entidades del sistema de tipos.

**Contenido**:

```markdown
# Data Model: Theming Type System

## Type Entities

### ThemeColors
**Purpose**: Contract for all semantic color variants
**Fields**:
- `default`: string - Neutral/fallback color
- `primary`: string - Brand color  
- `secondary`: string - Accent color
- `success`: string - Positive state
- `warning`: string - Caution state
- `danger`: string - Error/destructive state

**Relationships**: Referenced by `ColorVariant` type

### ColorVariant
**Purpose**: Union type for component color props
**Definition**: `keyof ThemeColors`
**Values**: `"default" | "primary" | "secondary" | "success" | "warning" | "danger"`

### LayoutTheme
**Purpose**: Layout-related design tokens
**Fields**:
- `spacingUnit`: number - Base spacing unit (0.25rem)
- `spacing`: object - Scale of spacing values (xs to xl)
- `radius`: object - Border radius scale (none to full)

### ThemeConfig
**Purpose**: Partial customization of theme
**Fields**:
- `colors`: Partial<ThemeColors> - Color overrides
- `spacing`: Partial<LayoutTheme['spacing']> - Spacing overrides
- `radius`: Partial<LayoutTheme['radius']> - Radius overrides

## State Transitions

N/A - These are static type definitions without runtime state.

## Validation Rules

1. All ThemeColors fields are required (enforced by TypeScript)
2. ColorVariant must be a valid key from ThemeColors
3. Custom theme values merge with defaults (not replace entirely)
```

### 1.2 Generate `quickstart.md`

**Objetivo**: Guía de uso rápido para consumidores de la librería.

**Contenido**:

```markdown
# Quickstart: Using Theming Types

## Basic Button Colors

```tsx
import { Button } from '@tatians-react-ui-lib/ui';

function App() {
  return (
    <>
      <Button color="default">Default</Button>
      <Button color="primary">Primary</Button>
      <Button color="success">Success</Button>
      <Button color="warning">Warning</Button>
      <Button color="danger">Danger</Button>
    </>
  );
}
```

## Creating Custom Components with ColorVariant

```tsx
import type { ColorVariant } from '@tatians-react-ui-lib/ui';

interface BadgeProps {
  color?: ColorVariant;
  children: React.ReactNode;
}

function Badge({ color = 'default', children }: BadgeProps) {
  return <span className={`badge badge--${color}`}>{children}</span>;
}
```

## Customizing Theme Colors

```tsx
import { ThemeProvider } from '@tatians-react-ui-lib/ui';

function App() {
  return (
    <ThemeProvider 
      customTheme={{
        colors: {
          primary: '#FF5733',
          success: '#00FF00'
        }
      }}
    >
      <YourApp />
    </ThemeProvider>
  );
}
```

## TypeScript Autocomplete

When using TypeScript, your IDE will autocomplete all 6 color variants:
- Type `<Button color="` and press Ctrl+Space
- You'll see: default, primary, secondary, success, warning, danger

## Type Safety

Invalid colors are caught at compile time:

```tsx
// ✅ Valid
<Button color="success">OK</Button>

// ❌ TypeScript Error
<Button color="fancy-purple">Error!</Button>
// Type '"fancy-purple"' is not assignable to type 'ColorVariant'
```
```

### 1.3 Update Agent Context

**Action**: Run the agent context update script

```powershell
.\.specify\scripts\powershell\update-agent-context.ps1 -AgentType copilot
```

**Expected Changes**:
- Add TypeScript types system to Copilot context
- Document ColorVariant pattern for future components

---

## Phase 2: Implementation Tasks

### Task Breakdown

#### 2.1 Type Definitions (Day 1)
- [ ] Add `ThemeColors` interface to `ThemeProvider/types.ts`
- [ ] Add `ColorVariant` type  
- [ ] Add `LayoutTheme` interface
- [ ] Add `ThemeConfig` interface
- [ ] Update `ThemeProviderProps` with `customTheme` prop
- [ ] Update `UseThemeReturn` with `config` field

#### 2.2 CSS Tokens (Day 1)
- [ ] Add default/success/warning action tokens to `semantic-light.css`
- [ ] Add default/success/warning action tokens to `semantic-dark.css`
- [ ] Add same tokens to @media fallback block

#### 2.3 Button Component Updates (Day 2)
- [ ] Import `ColorVariant` in `Button.tsx`
- [ ] Change `ButtonColor` to alias of `ColorVariant`
- [ ] Update `VALID_COLORS` array with 6 variants
- [ ] Add CSS classes for default/success/warning in `Button.css`

#### 2.4 ThemeProvider Logic (Day 2)
- [ ] Add `DEFAULT_COLORS` constant
- [ ] Add `DEFAULT_LAYOUT` constant
- [ ] Implement `mergeThemeConfig()` function
- [ ] Update ThemeProvider to accept `customTheme` prop
- [ ] Memoize theme config with `useMemo`
- [ ] Expose `config` in context value

#### 2.5 Exports (Day 3)
- [ ] Export new types from `ThemeProvider/index.ts`
- [ ] Export new types from `packages/ui/src/index.ts`

#### 2.6 Tests (Day 3-4)
- [ ] Add 3 Button color tests (default, success, warning)
- [ ] Add AllColorVariants Storybook story
- [ ] Update Button stories argTypes
- [ ] Add 4 ThemeProvider customization tests
- [ ] Update E2E test for 6 button variants
- [ ] Update demo App.tsx with 6 buttons

---

## Acceptance Criteria Validation

| Criterio | Método de Validación | Archivo de Prueba |
|----------|---------------------|-------------------|
| IDE autocompleta 6 variantes en Button color | Manual en VSCode + TSC compile | Button.tsx |
| 6 botones renderizados con estilos distintos | Playwright screenshot test | apps/demo/e2e/button.spec.ts |
| TypeScript rechaza colores inválidos | Compilación TSC --noEmit | N/A (compile-time) |
| ThemeProvider acepta customTheme parcial | Test unitario Vitest | ThemeProvider.test.tsx |
| Merge preserva defaults no sobrescritos | Test unitario Vitest | ThemeProvider.test.tsx |

---

## Implementation Sequence

**Sprint 1 (Days 1-2): Foundation**
1. Phase 1.1-1.3: Generate documentation + update agent context
2. Task 2.1: Type definitions in ThemeProvider/types.ts
3. Task 2.2: CSS tokens in semantic-light/dark.css

**Sprint 2 (Days 2-3): Components**
4. Task 2.3: Update Button component (types + CSS)
5. Task 2.4: ThemeProvider logic (merge + config)
6. Task 2.5: Export updates

**Sprint 3 (Days 3-4): Validation**
7. Task 2.6: All tests (unit + E2E + stories)
8. Acceptance criteria validation
9. Documentation review

---

## Risk Mitigation

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|------------|
| Breaking change en Button API | Baja | Alto | `ButtonColor` sigue siendo tipo compatible. Tests de regresión. |
| CSS tokens faltantes | Media | Alto | Validar que primitives existen (success-500, warning-500). Agregar si faltan. |
| Merge logic bugs | Media | Medio | Tests exhaustivos de partial overrides. Documentar limitaciones. |
| TypeScript compilation errors | Baja | Alto | TSC --noEmit en CI. Validar exports con consumer app. |

---

## Dependencies

**Blocking**:
- Spec 003 (Theming System) DEBE estar completado:
  - ✅ Primitive tokens (success, warning palettes)
  - ✅ Semantic tokens base (action-primary, action-secondary, action-danger)
  - ✅ ThemeProvider component
  - ✅ useTheme hook

**Non-Blocking**:
- Otros componentes pueden adoptar `ColorVariant` progresivamente

---

## Success Metrics

- [x] Constitution check passed (all 8 principles OK)
- [ ] 100% TypeScript strict mode compilation
- [ ] 100% test coverage on new functionality
- [ ] 6 button variants visually distinct in Storybook
- [ ] Zero bundle size increase (types erased)
- [ ] Playwright tests passing
- [ ] Documentation complete (data-model + quickstart)

---

**End of Plan** — Ready for Phase 2 execution via `/speckit.tasks`
