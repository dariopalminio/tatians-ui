---
version: alpha
name: Tatians UI
description: React and Next.js component library whose visual contract lives entirely in plain CSS custom properties.
colors:
  bg-surface: "#f9f9fc"
  bg-surface-raised: "#ffffff"
  bg-surface-hover: "#f2f1f7"
  bg-muted: "#f2f1f7"
  bg-primary: "#7f51d6"
  bg-danger: "#e53e3e"
  fg-default: "#1f1d31"
  fg-muted: "#716e8a"
  fg-on-primary: "#ffffff"
  fg-on-danger: "#ffffff"
  fg-link: "#6a3dbf"
  border-default: "#e5e3ee"
  border-subtle: "#f2f1f7"
  border-focus: "#7f51d6"
  border-danger: "#e53e3e"
  action-default: "#716e8a"
  action-default-hover: "#5a576f"
  action-default-active: "#46445a"
  action-primary: "#7f51d6"
  action-primary-hover: "#6a3dbf"
  action-primary-active: "#5530a0"
  action-secondary: "#2bcbd4"
  action-secondary-hover: "#28b5bd"
  action-secondary-active: "#323046"
  action-success: "#22c06c"
  action-success-hover: "#17a258"
  action-success-active: "#128247"
  action-warning: "#f0a800"
  action-warning-hover: "#d49000"
  action-warning-active: "#a87000"
  action-danger: "#e53e3e"
  action-danger-hover: "#cc2d2d"
  action-danger-active: "#a82424"
  status-success: "#22c06c"
  status-warning: "#f0a800"
  status-error: "#e53e3e"
  status-info: "#a078ec"
typography:
  xs:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: 0.75rem
  sm:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: 0.875rem
  md:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: 1rem
  lg:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: 1.25rem
  xl:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: 1.5rem
  mono:
    fontFamily: "ui-monospace, 'Cascadia Code', 'Fira Code', monospace"
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px
spacing:
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2rem
components:
  button-primary:
    backgroundColor: "{colors.action-primary}"
    textColor: "{colors.fg-on-primary}"
    rounded: "{rounded.md}"
  button-primary-hover:
    backgroundColor: "{colors.action-primary-hover}"
  button-primary-active:
    backgroundColor: "{colors.action-primary-active}"
  button-sm:
    height: 32px
    typography: "{typography.xs}"
    padding: "{spacing.sm}"
  button-md:
    height: 40px
    typography: "{typography.sm}"
    padding: "{spacing.md}"
  button-lg:
    height: 48px
    typography: "{typography.md}"
    padding: "{spacing.lg}"
  input-sm:
    height: 32px
    rounded: "{rounded.md}"
    padding: 8px
  input-md:
    height: 40px
    rounded: "{rounded.md}"
    padding: 12px
  input-lg:
    height: 48px
    rounded: "{rounded.md}"
    padding: 16px
  card:
    backgroundColor: "{colors.bg-surface-raised}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  tooltip:
    backgroundColor: "{colors.fg-default}"
    textColor: "{colors.bg-surface}"
    rounded: "{rounded.sm}"
---

## Overview

Tatians UI is a React and Next.js component library for enterprise web applications, built so that both developers and AI agents can read and edit the real implementation instead of overriding an opaque one. Its design direction is a modern, customizable system with native light and dark support driven by the operating system, deliberately simpler in surface area than the libraries it takes inspiration from. Every visual decision is expressed as a CSS custom property, so a consumer can retheme the whole product by reassigning tokens rather than by writing component overrides.

## Colors

- **bg-surface / bg-surface-raised:** Two-step surface model. `bg-surface` is the page ground; `bg-surface-raised` is the ground for any element that must read as lifted above it — cards, menus, popovers, modal panels.
- **bg-surface-hover / bg-muted:** `bg-surface-hover` is reserved for hover feedback on a surface; `bg-muted` is for permanently de-emphasized regions. Do not swap them — a resting muted region must not read as hovered.
- **fg-default / fg-muted:** The only two text colors on neutral surfaces. `fg-muted` carries secondary text, placeholders, and metadata; it is not a disabled state (disabling is expressed by opacity, not by color).
- **fg-on-primary / fg-on-danger:** Required whenever text sits on a filled action or status background. Never place `fg-default` on a filled action surface.
- **fg-link:** Inline navigation only. A link that triggers an action instead of navigating uses an action color.
- **border-default / border-subtle:** `border-default` delimits interactive containers and cards; `border-subtle` separates content inside an already-bounded surface (dividers, list rows).
- **border-focus:** The single source for the keyboard focus ring across every component. Never derive a focus color from an action token — focus must stay recognizable when the action color changes.
- **action-{default,primary,secondary,success,warning,danger}:** The interaction palette. Each role ships a resting, `-hover`, and `-active` value, and all three must be wired together; a component that styles hover without active breaks the contract. `action-primary` is the brand violet and is reserved for the single most important action on a screen.
- **status-{success,warning,error,info}:** Non-interactive signalling only — badges, inline validation text, indicators. Use the matching `action-*` token when the element is clickable.
- **bg-primary / bg-danger:** Filled emphasis surfaces outside the interaction palette; pair each with its `fg-on-*` counterpart.

## Themes

The frontmatter records the light theme, which is the default. Dark values are reassigned onto the same semantic tokens under `[data-theme="dark"]`, with a `@media (prefers-color-scheme: dark)` fallback scoped to `:root:not([data-theme])` so the theme still resolves without JavaScript. Tokens absent from this table are identical in both themes.

| Token | light | dark |
|-------|-------|------|
| bg-surface | #f9f9fc | #1f1d31 |
| bg-surface-raised | #ffffff | #323046 |
| bg-surface-hover | #f2f1f7 | #46445a |
| bg-muted | #f2f1f7 | #323046 |
| fg-default | #1f1d31 | #f9f9fc |
| fg-muted | #716e8a | #a09db5 |
| fg-link | #6a3dbf | #bca0f5 |
| border-default | #e5e3ee | #46445a |
| border-subtle | #f2f1f7 | #323046 |
| border-focus | #7f51d6 | #a078ec |
| border-danger | #e53e3e | #f06565 |
| action-default | #716e8a | #a09db5 |
| action-default-hover | #5a576f | #d0cedd |
| action-default-active | #46445a | #e5e3ee |
| action-primary-hover | #6a3dbf | #a078ec |
| action-primary-active | #5530a0 | #bca0f5 |
| action-secondary-active | #323046 | #46445a |
| action-success | #22c06c | #4cd68d |
| action-success-hover | #17a258 | #86ebb2 |
| action-success-active | #128247 | #b8f5d0 |
| action-warning | #f0a800 | #ffca3d |
| action-warning-hover | #d49000 | #ffdd73 |
| action-warning-active | #a87000 | #ffecaa |
| action-danger-hover | #cc2d2d | #f06565 |
| action-danger-active | #a82424 | #f79a9a |
| status-success | #22c06c | #4cd68d |
| status-warning | #f0a800 | #ffca3d |
| status-error | #e53e3e | #f06565 |
| status-info | #a078ec | #bca0f5 |

## Typography

- **xs–xl:** A single size ramp shared by every component; `xs` and `sm` carry dense control labels, `md` carries body copy, `lg` and `xl` carry headings. Component sizes select a step of this ramp rather than declaring their own size.
- **mono:** Code, technical data, and any content whose alignment must survive proportional glyphs.
- **Weight and line height are independent axes:** the size scales bind neither, so pick `--ui-font-weight-*` and `--ui-line-height-*` per role. Do not assume a default weight travels with a size step.

Both families are OS font stacks with no webfont loading; do not introduce a webfont dependency to add a role.

## Layout

- Spacing follows a 4-point grid: the `spacing` scale is the only source for padding, margin, and gap. A value that does not exist on the scale is a signal the layout is wrong, not a reason to hardcode one.
- The application shell is fixed-dimension, not fluid: sidebar 240px expanded and 64px collapsed, topbar 64px, footer 48px. Content sizes itself against those reserved dimensions.
- Desktop begins at a 1024px min-width media query, and the same breakpoint is read in JavaScript through the sidebar hooks. Below it the sidebar becomes an overlay drawer instead of an inline column.
- Stacking order is a fixed contract, not a per-component decision: content 0 < inline sidebar 90 < topbar 100 < dropdown 200 < backdrop 250 < floating sidebar 300 < drawer 400 < tooltip 500. The backdrop sits above the topbar so overlays darken the full page; floating sidebar and drawer sit above the backdrop so their content stays reachable. The tooltip tops the stack because it is transient and non-interactive, so it must stay readable over the topbar and from inside a drawer. A layer that needs a z-index takes one of these tokens; never write a raw value.
- Shell transitions run at 300ms `cubic-bezier(0.4, 0, 0.2, 1)`; the floating sidebar uses 200ms and its icon rail 220ms. Under `prefers-reduced-motion: reduce` the floating duration collapses to 0ms and component transitions are removed rather than shortened.

## Elevation & Depth

Depth is carried by borders and tonal surface steps first, with shadow reserved for elements that genuinely float. A resting card is `bg-surface-raised` plus a `border-default` outline and no shadow; shadow appears only on interaction or on detached layers. Shadow values are theme-adaptive — the dark theme raises opacity instead of enlarging the shadow, because a light-theme shadow disappears against dark surfaces.

- `--ui-shadow-sm` — tooltips, and the pressed state of a card. Light: `0 1px 2px 0 rgb(0 0 0 / 0.05)`; dark: `0 1px 2px 0 rgb(0 0 0 / 0.3)`.
- `--ui-shadow-md` — hovered cards, dropdown surfaces, and the shell chrome. Light: `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`; dark: `0 4px 6px -1px rgb(0 0 0 / 0.4), 0 2px 4px -2px rgb(0 0 0 / 0.3)`.
- `--ui-shadow-lg` — modal panels and the floating sidebar, i.e. layers above the backdrop. Light: `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`; dark: `0 10px 15px -3px rgb(0 0 0 / 0.5), 0 4px 6px -4px rgb(0 0 0 / 0.4)`.

## Shapes

Corner radius is a per-instance choice, not a fixed property of a component: Button, Input, Select, Checkbox, Alert, and Code each expose a `radius` prop covering the full `rounded` scale, and each defaults to `md`. Container surfaces such as Card are the exception — they are fixed at `lg` so a card always reads as the outer frame of the controls inside it. Reach for `full` only on pill-shaped and circular controls, and for `none` only when a control is flush against an edge or grouped, as in `ButtonGroup`, where the shared edges drop their radius so the group reads as one shape.

## Components

- **Button:** Color, appearance, size, and radius are orthogonal axes. Every color variant must define resting, hover, and active states, plus a `transparent` appearance that draws its background and border from the same action color via `color-mix` instead of a separate token. Disabled is `opacity: 0.5` with pointer events removed — never a greyed-out color.
- **Input:** Height comes from the shared control scale and is independent of the variant. `outline` carries a full border and moves `border-color` to `border-focus` on focus-within; `filled` and `flushed` express focus on the bottom border only. Select repeats the same control heights and focus behavior, so the two stay visually interchangeable in a form.
- **Card:** The canonical raised surface: `bg-surface-raised`, a `border-default` outline, and `overflow: hidden`. Its header, body, and footer slots each pad by `spacing.md`, with header and footer collapsing the edge adjacent to the body so stacked slots do not double-pad.
- **Tooltip:** Inverts the surface relationship — `fg-default` as background and `bg-surface` as text — so it reads as an overlay rather than as another card, and stays non-interactive with `pointer-events: none`.
- **Alert:** Derives three surface treatments — `solid`, `flat`, and `faded` — from the same status palette, so an alert's intent survives the treatment change. Add a new intent by adding the token family, not by hardcoding a status color in the component.

Every interactive component renders a keyboard focus ring of `2px solid` `border-focus` at `2px` offset. A component that removes the native outline must restore this ring; suppressing focus without a replacement is a defect, not a style choice.

## Do's and Don'ts

- Do use semantic `--ui-*` tokens inside components, and only those.
- No primitive palette tokens (`--ui-palette-*`) in component CSS — they exist only to be mapped by the semantic layer.
- No hardcoded colors, spacing, or radius in components; if no token fits, add the token.
- No CSS-in-JS or runtime style logic — the visual contract lives in CSS, never in component JavaScript.
- Do express a theme by reassigning existing semantic tokens under `data-theme`, never by introducing new variables for a theme.
- Do name classes with the simplified BEM convention (`ui-button`, `ui-button--primary`) and ship each component's CSS through the single `dist/styles.css` entry point.
- Do let the consumer supply every visible string as a prop — the library ships no user-facing text and no i18n layer.
- Do honor `prefers-reduced-motion: reduce` in any component that animates.
