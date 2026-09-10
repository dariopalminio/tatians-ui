# CSS Scope Policy

This document defines CSS ownership boundaries between the UI library and the demo app.

## Goals

- Keep `packages/ui` focused on reusable design system concerns.
- Keep `apps/react-demo` free to iterate on page composition and marketing visuals.
- Prevent cross-scope CSS drift over time.

## Ownership Model

### Library Scope (`packages/ui`)

Allowed:

- Design tokens and token mappings (`--ui-*`).
- Component styles for exported UI components.
- Stable foundational styles required by the public API.

Not allowed:

- Demo-only utility classes for page composition.
- Marketing-specific effects, animations, or one-off visual patterns.
- Route/page-specific layout helpers.

### Demo Scope (`apps/react-demo`)

Allowed:

- App shell reset/base styles.
- Utility classes used only by demo pages.
- Marketing visuals (hero effects, showcase animation, promo cards).

Not allowed:

- Re-defining library token values.
- Introducing alternate token namespaces that mirror `--ui-*`.

## Demo CSS Layering

Current layering in `apps/react-demo/src/main.css`:

1. `./styles/base.css` - Document/app baseline styles.
2. `./styles/utilities.css` - Demo utility classes.
3. `./styles/marketing.css` - Demo-specific visuals and animations.

Import order is intentional and must be preserved.

## Decision Rules

Use these rules when adding CSS:

1. If a style is required by an exported library component API, place it in `packages/ui`.
2. If a style is only needed to compose demo pages, place it in `apps/react-demo`.
3. If uncertain, ask: "Would an external consumer of `@tatians-react-ui-lib/ui` need this?"
4. If the answer is no, it belongs to demo scope.

## Token Usage Rules

- Always consume library tokens directly (`--ui-*`).
- Do not create bridge aliases in demo like `--brand-*` -> `--ui-palette-*`.
- Prefer semantic tokens when available (`--ui-bg-*`, `--ui-fg-*`, `--ui-border-*`).
- Use palette tokens (`--ui-palette-*`) for utility shades and visual accents.

## Consumer Theming

Consumer apps should follow one of these strategies:

1. Use library tokens as-is by importing `@tatians-react-ui-lib/ui/styles.css` only.
2. Override brand tokens in a local file imported after library styles.

Recommended order in consumer entry files:

1. `@tatians-react-ui-lib/ui/styles.css`
2. Consumer overrides (for example `app-brand.css`)
3. App-level demo/page styles

For concrete examples, see `packages/ui/README.md`.

## PR Checklist

Before merging CSS changes:

1. No demo-only classes were added to `packages/ui`.
2. No local token aliases were introduced in `apps/react-demo`.
3. New styles were placed in the correct demo layer (`base`, `utilities`, `marketing`).
4. `apps/react-demo` still builds successfully.
5. Theme behavior (light/dark) remains correct.

## Examples

Library:

- `packages/ui/src/components/Button/Button.css`
- `packages/ui/src/tokens/semantic-light.css`

Demo:

- `apps/react-demo/src/styles/utilities.css`
- `apps/react-demo/src/styles/marketing.css`

## References

- `packages/ui/README.md`
- `apps/react-demo/README.md`
