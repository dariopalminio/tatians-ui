# Implementation Plan: Reusable Checkbox Component

**Branch**: `feat/010-checkbox-component` | **Date**: 2026-02-18 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `.specify/specs/010-checkbox-component/spec.md`

---

## Summary

Implementar un componente `Checkbox` reutilizable, accesible (WCAG 2.1 AA) y controlado para la librería UI. El componente permite personalización visual (size, color, radius, lineThrough) usando exclusivamente tokens semánticos CSS existentes, sin dependencias externas. Sigue el patrón de visually hidden native input + BEM styling con CSS puro, consistente con los componentes Button e Input ya existentes.

---

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), React 18.2+  
**Primary Dependencies**: React (peer dependency), ninguna runtime dependency nueva (ZED)  
**Storage**: N/A  
**Testing**: Vitest + @testing-library/react + @testing-library/user-event (unitarios), Playwright (E2E)  
**Target Platform**: Web — browsers modernos, compatible con Next.js 13.4+ App Router  
**Project Type**: Monorepo workspace (`packages/ui`)  
**Performance Goals**: Zero re-renders innecesarios, zero runtime CSS  
**Constraints**: Solo tokens semánticos CSS (`--ui-*`), sin CSS-in-JS, sin dependencias externas  
**Scale/Scope**: 1 componente, ~6 archivos, ~300 líneas de CSS, ~150 líneas de TSX

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| # | Principio | Estado | Evidencia |
|---|-----------|--------|-----------|
| I | Clean Code (DRY, KISS, YAGNI) | ✅ PASS | Componente simple, sin lógica duplicada, sin estado interno innecesario |
| II | Coding Standards (BEM, PascalCase, TypeScript) | ✅ PASS | BEM classes definidas en contracts/CheckboxClasses.ts, tipos explícitos en contracts/CheckboxProps.ts |
| III | Accessibility-First (WCAG 2.1 AA) | ✅ PASS | Native `<input type="checkbox">` visualmente oculto, keyboard nav (Tab/Space), focus-visible, aria-disabled |
| IV | TypeScript Strict Mode | ✅ PASS | Tipos explícitos para todas las props, validation arrays con runtime fallback |
| V | Test Obligatorio | ✅ PASS | Vitest + RTL planificado, ≥60% coverage target, incluye a11y tests |
| VI | Testing IDs como API pública | ✅ PASS | `data-testid="ui-checkbox"` por defecto, sobrescribible via `testId` prop |
| VII | CSS plano + Zero-Runtime Styling | ✅ PASS | Solo CSS puro con tokens `--ui-*`, BEM naming, checkmark con border trick CSS |
| VIII | Compatibilidad Next.js | ✅ PASS | `"use client"` en index.ts, dual export ESM+CJS via tsup |
| IX | Design Token Architecture | ✅ PASS | Solo tokens semánticos: `--ui-action-*`, `--ui-border-*`, `--ui-radius-*`, `--ui-space-*` |
| X | Idioma (ES specs, EN code) | ✅ PASS | Spec en español, código y props en inglés |
| XI | Zero External Dependencies | ✅ PASS | Sin dependencias nuevas |
| XII | Conventional Commits/Branches | ✅ PASS | Branch: `feat/010-checkbox-component` |

**Gate Result**: ✅ ALL PASS — No violations. Proceed.

---

## Project Structure

### Documentation (this feature)

```text
.specify/specs/010-checkbox-component/
├── spec.md              # Requirements and user stories
├── plan.md              # This file
├── research.md          # Phase 0 technical research
├── data-model.md        # Entity model
├── quickstart.md        # Usage examples
├── contracts/           # TypeScript interfaces
│   ├── CheckboxProps.ts
│   └── CheckboxClasses.ts
├── checklists/
│   └── requirements.md
└── tasks.md             # Phase 2 output (created by /speckit.tasks)
```

### Source Code (repository)

```text
packages/ui/src/
├── components/
│   └── Checkbox/
│       ├── Checkbox.tsx          # Component implementation
│       ├── Checkbox.css          # BEM styles with design tokens
│       ├── Checkbox.test.tsx     # Vitest + RTL unit tests
│       ├── Checkbox.stories.tsx  # Storybook documentation
│       ├── types.ts              # Types + CSS class constants
│       └── index.ts              # "use client" + barrel exports
├── index.ts                      # Add Checkbox export
└── styles.css                    # Add Checkbox.css import

apps/demo/src/
├── components/
│   └── CheckboxDemo.tsx          # Demo page component
└── pages/
    └── CheckboxPage.tsx          # Demo route page
```

**Structure Decision**: Follows the established `components/ComponentName/` pattern from constitution. Checkbox is a simple component (not layout), so it lives under `components/`. Types warrant a separate `types.ts` due to 3 union types + CSS class constants (same as Input pattern).

---

## Architecture & Design Decisions

### AD-001: Component HTML Structure

```html
<!-- Root: <label> wraps everything for native click delegation -->
<label class="ui-checkbox ui-checkbox--md ui-checkbox--primary ui-checkbox--radius-md"
       data-testid="ui-checkbox">
  
  <!-- Visually hidden native input for accessibility -->
  <input type="checkbox"
         class="ui-checkbox__input"
         checked
         disabled
         aria-disabled="true"
         aria-label="..." />
  
  <!-- Visual box replacement -->
  <span class="ui-checkbox__box">
    <!-- Checkmark via CSS ::after pseudo-element (border trick) -->
    <span class="ui-checkbox__icon"></span>
  </span>
  
  <!-- Label text (only if children provided) -->
  <span class="ui-checkbox__label">Subscribe</span>
</label>
```

**Rationale**: `<label>` wrapper provides click delegation to the input without `htmlFor`. Visually hidden input preserves all native accessibility (screen readers, form submission semantics). Separate `__box` and `__icon` elements give full CSS control over the visual indicator.

### AD-002: Visually Hidden Input Pattern

```css
.ui-checkbox__input {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

**Rationale**: Industry-standard technique. Unlike `display: none` or `visibility: hidden`, this keeps the input in the accessibility tree and tab order. Screen readers can still interact with it.

### AD-003: CSS Checkmark with Border Trick

The checkmark indicator uses a CSS pseudo-element with rotated borders:

```css
.ui-checkbox__icon::after {
  content: "";
  display: block;
  width: 30%;
  height: 60%;
  border: solid var(--ui-fg-on-primary);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 150ms ease;
}

.ui-checkbox--checked .ui-checkbox__icon::after {
  opacity: 1;
}
```

**Rationale**: CSS-only, no SVG or icon dependency (ZED compliant). Scales proportionally with percentage-based dimensions. The 150ms opacity transition provides subtle feedback while respecting `prefers-reduced-motion`.

### AD-004: Focus Ring Strategy

```css
.ui-checkbox__input:focus-visible ~ .ui-checkbox__box {
  outline: 2px solid var(--ui-border-focus);
  outline-offset: 2px;
}
```

**Rationale**: Using `:focus-visible` (not `:focus`) ensures the ring only shows for keyboard navigation, not mouse clicks. The `~` sibling selector targets the visual box when the hidden input receives focus. Consistent with Button component's focus style.

### AD-005: Color Token Mapping

| `color` prop | Checked BG token | Hover token | Checkmark FG |
|-------------|-------------------|-------------|--------------|
| `"default"` | `--ui-action-default` | `--ui-action-default-hover` | `--ui-fg-on-primary` |
| `"primary"` | `--ui-action-primary` | `--ui-action-primary-hover` | `--ui-fg-on-primary` |
| `"secondary"` | `--ui-action-secondary` | `--ui-action-secondary-hover` | `--ui-fg-on-primary` |
| `"success"` | `--ui-action-success` | `--ui-action-success-hover` | `--ui-fg-on-primary` |
| `"warning"` | `--ui-action-warning` | `--ui-action-warning-hover` | `--ui-fg-on-primary` |
| `"danger"` | `--ui-action-danger` | `--ui-action-danger-hover` | `--ui-fg-on-primary` |

Unchecked state uses `--ui-border-default` for all color variants. Dark mode is resolved automatically via semantic token reassignment.

### AD-006: Size Dimension Mapping

| `size` prop | Box dimensions | Checkmark border-width | Label font | Gap |
|-------------|---------------|----------------------|------------|-----|
| `"sm"` | 16×16px | 1.5px | `--ui-font-size-xs` (12px) | `--ui-space-xs` (4px) |
| `"md"` | 20×20px | 2px | `--ui-font-size-sm` (14px) | `--ui-space-sm` (8px) |
| `"lg"` | 24×24px | 2.5px | `--ui-font-size-md` (16px) | `--ui-space-sm` (8px) |

### AD-007: Runtime Validation with Fallback

Following Button component pattern, validation arrays ensure invalid prop values fall back gracefully:

```typescript
const VALID_SIZES: CheckboxSize[] = ["sm", "md", "lg"];
const VALID_COLORS: CheckboxColor[] = ["default", "primary", "secondary", "success", "warning", "danger"];
const VALID_RADII: CheckboxRadius[] = ["none", "sm", "md", "lg", "full"];

const validatedSize = VALID_SIZES.includes(size) ? size : "md";
```

**Rationale**: Prevents CSS class injection from invalid values. Consistent with existing Button component pattern. Console warning in development for invalid values.

---

## Implementation Phases

### Phase A: Core Component (P1 stories)

**Goal**: Functional checkbox with controlled state, disabled support, and accessibility.

**Files**:
1. `types.ts` — Types (`CheckboxProps`, `CheckboxColor`, `CheckboxSize`, `CheckboxRadius`) + `CHECKBOX_CSS_CLASSES` constant
2. `Checkbox.tsx` — Component implementation with visually hidden input, BEM class composition, runtime prop validation
3. `Checkbox.css` — Base styles: layout (flexbox label), visually hidden input, visual box, checkmark (border trick), checked/unchecked states, disabled state, focus-visible ring, prefers-reduced-motion
4. `index.ts` — `"use client"` directive + barrel exports
5. `Checkbox.test.tsx` — Tests for: rendering, controlled toggle, disabled state, keyboard nav (Tab/Space), ARIA attributes, data-testid

**Acceptance**: Stories 1, 2, 7 pass. Component renders, toggles, disables, and is keyboard-accessible.

### Phase B: Visual Variants (P2 stories)

**Goal**: Size, color, and all visual customization variants.

**Files** (additions to existing):
1. `Checkbox.css` — Size modifiers (sm/md/lg dimensions), color modifiers (6 colors with checked/hover states), radius modifiers
2. `Checkbox.test.tsx` — Tests for: size classes applied, color classes applied, invalid prop fallback with console warning

**Acceptance**: Stories 3, 4 pass. All 6 colors × 3 sizes × 5 radii render correctly with proper BEM classes.

### Phase C: Line-through & Polish (P3 stories)

**Goal**: lineThrough effect, className extension, edge cases.

**Files** (additions to existing):
1. `Checkbox.css` — line-through modifier (conditional on checked + lineThrough), hover states for unchecked
2. `Checkbox.test.tsx` — Tests for: lineThrough effect when checked/unchecked, className passthrough, rapid click handling

**Acceptance**: Stories 5, 6 pass. Edge cases handle correctly.

### Phase D: Integration & Documentation

**Goal**: Export from library, demo page, Storybook stories.

**Files**:
1. `packages/ui/src/index.ts` — Add Checkbox export
2. `Checkbox.stories.tsx` — Storybook stories for all variants
3. `apps/demo/src/components/CheckboxDemo.tsx` — Demo component
4. `apps/demo/src/pages/CheckboxPage.tsx` — Demo page
5. `apps/demo/src/App.tsx` — Add route

**Acceptance**: Storybook renders all stories. Demo page works. Library builds successfully with `pnpm build`.

---

## Testing Strategy

### Unit Tests (Vitest + RTL)

| Category | Test Cases | Priority |
|----------|-----------|----------|
| **Rendering** | Renders without crashing, renders with children, renders without children | P1 |
| **Controlled state** | Calls onValueChange(true) on click when unchecked, calls onValueChange(false) when checked | P1 |
| **Disabled** | Does not call onValueChange when disabled, has disabled attribute, has aria-disabled, has not-allowed cursor class, is not focusable | P1 |
| **Keyboard** | Toggles on Space key, receives focus via Tab, shows focus ring on focus-visible | P1 |
| **Accessibility** | Has role=checkbox (implicit), has checked attribute reflecting isSelected, label text is accessible | P1 |
| **Size variants** | Applies correct BEM class for sm/md/lg, fallback to md for invalid | P2 |
| **Color variants** | Applies correct BEM class for all 6 colors, fallback to primary for invalid | P2 |
| **Radius variants** | Applies correct BEM class for all 5 radii, fallback to md for invalid | P2 |
| **Line-through** | Applies line-through class when checked + lineThrough, no line-through when unchecked | P3 |
| **className** | Custom className is appended to root, does not replace base classes | P3 |
| **testId** | Default data-testid is "ui-checkbox", custom testId overrides it | P2 |
| **Edge cases** | Rapid clicks produce correct callbacks, same isSelected re-render is stable | P3 |

**Target coverage**: ≥60% (constitution minimum)

### E2E Tests (Playwright)

| Scenario | Location |
|----------|----------|
| Checkbox toggles on click in demo page | `apps/demo/e2e/specs/components/checkbox.spec.ts` |
| Checkbox keyboard navigation | `apps/demo/e2e/specs/components/checkbox.spec.ts` |
| Disabled checkbox does not toggle | `apps/demo/e2e/specs/components/checkbox.spec.ts` |

### Accessibility Tests

- axe-core integration in unit tests (via `vi-axe` or inline axe check)
- Screen reader verification of checked/unchecked/disabled states in E2E

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| CSS border trick checkmark may not scale well at very small sizes | Visual — checkmark could be hard to see at sm (16px) | Use percentage-based dimensions (30%/60%) that scale proportionally |
| `--ui-fg-on-primary` (white) may not pass WCAG AA contrast on warning color | Accessibility — insufficient contrast | Verify contrast ratio; if fails, add `--ui-fg-on-warning` token with dark text |
| No uncontrolled mode means consumers must always manage state | DX — more boilerplate for simple use cases | Document clearly in quickstart; plan uncontrolled mode as future enhancement |

---

## Dependencies on Existing Infrastructure

| Dependency | Status | Notes |
|------------|--------|-------|
| Semantic tokens (action, border, radius) | ✅ Available | All 6 color action tokens + hover/active exist |
| Build system (tsup) | ✅ Available | Single entry point, CSS included in bundle |
| Testing infra (Vitest + RTL) | ✅ Available | Same setup as Button/Input tests |
| Storybook | ✅ Available | Same config as existing stories |
| Demo app routing | ✅ Available | Same pattern as ButtonPage, InputPage |

**No new dependencies or infrastructure changes required.**

---

## Complexity Tracking

> No constitution violations found. Table not applicable.
