# Data Model: Reusable Checkbox Component

**Feature**: 010-checkbox-component  
**Date**: 2026-02-18

---

## Entities

### Checkbox (UI Component)

Single entity — a stateless, controlled checkbox that delegates state to the consumer.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `isSelected` | `boolean` | No | `false` | Whether the checkbox is checked |
| `onValueChange` | `(isSelected: boolean) => void` | No | — | Callback invoked when the user toggles the checkbox |
| `isDisabled` | `boolean` | No | `false` | Prevents interaction and applies disabled styling |
| `size` | `"sm" \| "md" \| "lg"` | No | `"md"` | Controls checkbox box dimensions and label font size |
| `color` | `CheckboxColor` | No | `"primary"` | Controls background color when checked |
| `radius` | `"none" \| "sm" \| "md" \| "lg" \| "full"` | No | `"md"` | Controls border radius of the checkbox box |
| `lineThrough` | `boolean` | No | `false` | Applies line-through to label text when checked |
| `children` | `React.ReactNode` | No | — | Label content (text or JSX) |
| `className` | `string` | No | — | Additional CSS class for style extension |
| `testId` | `string` | No | `"ui-checkbox"` | Custom data-testid attribute |

### Derived/Computed Values (not props)

| Value | Source | Description |
|-------|--------|-------------|
| `checked` (native) | `isSelected` | Maps to native `<input checked>` attribute |
| `disabled` (native) | `isDisabled` | Maps to native `<input disabled>` attribute |
| `aria-disabled` | `isDisabled` | Explicit ARIA for screen readers |
| CSS modifier classes | All variant props | BEM classes computed from size, color, radius, state |
| `text-decoration` | `lineThrough && isSelected` | Conditionally applies line-through on label |

---

## Relationships

- **Checkbox → Design Tokens**: Consumes existing semantic tokens from `packages/ui/src/tokens/`. No new tokens required.
- **Checkbox → Library barrel**: Exported from `packages/ui/src/index.ts`.
- **Checkbox → Consumer**: Consumer provides `isSelected` and `onValueChange` to control the component.

---

## State Transitions

```
                    click / Space
  ┌──────────┐  ──────────────────>  ┌──────────┐
  │ Unchecked │                      │  Checked  │
  │  (false)  │  <──────────────────  │  (true)  │
  └──────────┘    click / Space      └──────────┘
       │                                   │
       │  isDisabled=true                  │  isDisabled=true
       ▼                                   ▼
  ┌──────────┐                       ┌──────────┐
  │ Disabled  │                      │ Disabled  │
  │ Unchecked │                      │  Checked  │
  └──────────┘                       └──────────┘
  (no transitions)                   (no transitions)
```

---

## Validation Rules

1. `size` must be one of `"sm"`, `"md"`, `"lg"` — invalid values fall back to `"md"`.
2. `color` must be one of `"default"`, `"primary"`, `"secondary"`, `"success"`, `"warning"`, `"danger"` — invalid values fall back to `"primary"`.
3. `radius` must be one of `"none"`, `"sm"`, `"md"`, `"lg"`, `"full"` — invalid values fall back to `"md"`.
4. `isDisabled` takes precedence over all interactions — when true, `onValueChange` is never called.
5. `lineThrough` effect is only visual when `isSelected` is also true.
