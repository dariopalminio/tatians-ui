# Data Model: Link Component

## Entity: LinkProps

Primary public contract for the `Link` component.

### Fields
- `children?: ReactNode`
  - Visible and interactive content of the link.
  - Optional to support stable rendering when children is absent/empty.
- `href?: string`
  - Navigation target for default anchor host.
  - Optional to preserve stability in edge cases; must not crash when missing.
- `as?: ElementType`
  - Polymorphic host component.
  - Default: `"a"`.
- `isExternal?: boolean`
  - Enables external navigation behavior.
  - When true, resolves target/rel safeguards.
- `isBlock?: boolean`
  - Switches to block-level visual layout and interaction style.
- `isDisabled?: boolean`
  - Disables navigation and interaction handlers.
  - Highest-precedence interactive state.
- `color?: LinkColor`
  - Semantic color variant (mapped to design tokens).
- `size?: LinkSize`
  - Typography/spacing size variant.
- `underline?: UnderlineMode`
  - Underline behavior variant.
  - Allowed values: `none | hover | always | active | focus`.
- `testId?: string`
  - Public test contract override for `data-testid`.

## Entity: LinkResolvedBehavior

Derived behavioral state used by rendering and tests.

### Fields
- `renderHost: "anchor" | "custom"`
- `interactive: boolean`
- `resolvedTarget?: "_blank"`
- `resolvedRel?: string`
- `resolvedAriaDisabled?: boolean`
- `resolvedTabIndex?: number`
- `resolvedTestId: string`

### Derivation rules
- If `as` is undefined, `renderHost = "anchor"`.
- If `isDisabled = true`, `interactive = false` and navigation handlers must no-op.
- If `isExternal = true` and `isDisabled = false`, set `resolvedTarget = "_blank"` and `resolvedRel` containing `noopener noreferrer`.
- `resolvedTestId = testId ?? "ui-link-{variant-or-state}"` and defaults must avoid collisions for multiple instances in the same DOM tree.

## Entity: LinkVisualVariant

Visual style layer consumed by CSS classes/tokens.

### Fields
- `color: LinkColor`
- `size: LinkSize`
- `underline: UnderlineMode`
- `isBlock: boolean`
- `isDisabled: boolean`

### Validation rules
- `color`, `size`, `underline` must be from finite unions defined in component types.
- No hardcoded colors/sizes in TSX; all variants map to BEM classes and `--ui-*` tokens.

## Relationships
- `LinkProps` -> derives -> `LinkResolvedBehavior`
- `LinkProps` -> maps to -> `LinkVisualVariant`
- `LinkResolvedBehavior` + `LinkVisualVariant` -> define final DOM attributes/classes.
