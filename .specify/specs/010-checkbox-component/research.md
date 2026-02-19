# Research: Reusable Checkbox Component

**Feature**: 010-checkbox-component  
**Date**: 2026-02-18  
**Status**: Complete

---

## Research Tasks & Findings

### R-001: Existing Component Patterns in the Library

**Task**: Analyze Button and Input component implementations to ensure Checkbox follows established patterns.

**Findings**:
- **Button.tsx**: Types defined inline, named export (not default), BEM class composition via `array.filter(Boolean).join(" ")`, validation arrays with runtime fallback.
- **Input.tsx**: Uses `forwardRef`, has `"use client"` at top, types in separate `types.ts`, CSS class constants as frozen `as const` object.
- **index.ts exports**: Button uses `"use client"` in index.ts; Input does not (has it in component file).
- **Test patterns**: Vitest + @testing-library/react + user-event, organized describe blocks, tests rendering, variants, disabled state, keyboard navigation, BEM classes, data-testid.

**Decision**: Checkbox will follow **Input pattern** (types in separate `types.ts`, BEM constants frozen with `as const`, `forwardRef` optional since no imperative handle needed). The `"use client"` directive will be in `index.ts` per Button pattern (constitution mandates it in index.ts).

**Rationale**: Input is a more complex form component like Checkbox. The separate types.ts enables cleaner imports and better tree-shaking. Button's inline approach works for simpler components but Checkbox has enough type variants to warrant separation.

---

### R-002: CSS Checkmark Implementation with Border Trick

**Task**: Research CSS-only checkmark techniques for the checkbox indicator.

**Findings**:
- **Border trick**: A pseudo-element rotated 45° with `border-right` and `border-bottom` creates a checkmark. Widely used and browser-compatible.
  ```css
  .ui-checkbox__icon::after {
    content: "";
    width: 5px;
    height: 10px;
    border: solid white;
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }
  ```
- **Clip-path approach**: More complex, less browser-compatible, harder to animate.
- **SVG checkmark**: Offers stroke animation but violates "CSS pure" clarification.

**Decision**: Use the **CSS border trick** for the checkmark indicator.

**Rationale**: Most compatible across browsers, simplest to implement, easiest to scale with the 3 size variants, and follows the clarification decision. The border widths can scale proportionally with the 16/20/24px box sizes.

---

### R-003: Semantic Tokens Available for Checkbox

**Task**: Verify which existing tokens can be reused and if any new tokens are needed.

**Findings**:
- **Color actions** (already exist): `--ui-action-default`, `--ui-action-primary`, `--ui-action-secondary`, `--ui-action-success`, `--ui-action-warning`, `--ui-action-danger` — maps 1:1 to checkbox `color` prop values.
- **Hover/active states**: `--ui-action-{color}-hover`, `--ui-action-{color}-active` — available for all 6 colors.
- **Border**: `--ui-border-default` for unchecked state, `--ui-border-focus` for focus ring.
- **Foreground on primary**: `--ui-fg-on-primary` (#ffffff) — for checkmark color. Need to verify this works for all color variants.
- **Radius**: `--ui-radius-none`, `--ui-radius-sm`, `--ui-radius-md`, `--ui-radius-lg`, `--ui-radius-full` — maps 1:1 to checkbox `radius` prop.
- **Spacing**: `--ui-space-xs` (4px), `--ui-space-sm` (8px) — for gap between checkbox and label.
- **Typography**: `--ui-font-size-xs` (12px), `--ui-font-size-sm` (14px), `--ui-font-size-md` (16px) — for label text by size variant.

**Decision**: **No new tokens needed**. All required visual properties map to existing semantic tokens.

**Rationale**: The token architecture already covers actions (colors), borders, radius, spacing, and typography. The checkbox simply composes these existing tokens via BEM modifier classes.

**Note on foreground contrast**: For success/warning/danger colors, `--ui-fg-on-primary` (white) provides sufficient contrast on 500-level palette colors. If additional foreground tokens are needed per color (e.g., `--ui-fg-on-success`), they can be added later as a token system enhancement. For now white-on-500 provides sufficient WCAG AA contrast.

---

### R-004: Accessibility Best Practices for Custom Checkbox

**Task**: Research WCAG 2.1 AA requirements specific to checkbox components.

**Findings**:
- **Native `<input type="checkbox">`** provides: implicit `role="checkbox"`, keyboard navigation (Tab/Space), and screen reader announcements without additional ARIA.
- **Visually hidden input pattern**: Hide the native input visually (not with `display:none`) and style a sibling/pseudo-element as the visual checkbox. This preserves all native accessibility.
  ```css
  .ui-checkbox__input {
    position: absolute;
    width: 1px; height: 1px;
    padding: 0; margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    border: 0;
  }
  ```
- **`<label>` wrapping**: Wrapping both input and visual checkbox in a `<label>` provides the clickable area without `htmlFor` attribute.
- **Focus visible**: Use `:focus-visible` on the native input to show focus ring on the visual checkbox only for keyboard navigation (not mouse clicks).
- **`aria-checked`**: Not needed when using native `<input type="checkbox">` with `checked` attribute — the browser handles announcement.
- **`aria-disabled`**: Should be set alongside the `disabled` attribute for maximum compatibility.
- **`prefers-reduced-motion`**: Wrap checkmark animation (opacity/transform transition) in `@media` query.

**Decision**: Use **visually hidden native input + label wrapper pattern**. No additional ARIA attributes needed beyond what native `<input>` provides, except `aria-disabled` for explicit signaling.

**Rationale**: Native semantics are always preferred over ARIA. The visually hidden pattern is the industry standard for custom-styled checkboxes while maintaining full accessibility.

---

### R-005: Controlled Component Pattern for Checkbox

**Task**: Verify the controlled component pattern against existing library patterns.

**Findings**:
- The spec defines `isSelected` (boolean) + `onValueChange` (callback receiving new boolean) — this differs slightly from native React checkbox which uses `checked` + `onChange(event)`.
- HeroUI uses exactly this pattern: `isSelected` + `onValueChange(isSelected: boolean)`.
- The library's Input component uses native `onChange` event handler.

**Decision**: Follow the spec's API: `isSelected` + `onValueChange(isSelected: boolean)`. Internally, the native `<input>` will use `checked={isSelected}` and `onChange` will call `onValueChange(!isSelected)`.

**Rationale**: The spec explicitly defines this API and it matches the HeroUI reference. A simpler boolean callback is more ergonomic for checkbox consumers than extracting `e.target.checked` from a change event.

---

## Summary of Decisions

| # | Decision | Rationale |
|---|----------|-----------|
| R-001 | Follow Input pattern (separate types.ts, BEM constants) | Consistent with complex form components |
| R-002 | CSS border trick for checkmark | Browser-compatible, scalable, CSS-only |
| R-003 | No new tokens needed | Existing action/border/radius tokens cover all variants |
| R-004 | Visually hidden native input + label wrapper | Industry standard, preserves native a11y |
| R-005 | isSelected + onValueChange(boolean) API | Matches spec and HeroUI reference |
