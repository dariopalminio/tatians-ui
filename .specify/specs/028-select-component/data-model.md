# Data Model: Select Component

## Entity: SelectOption

Represents a selectable option rendered by `SelectItem`.

### Fields
- `key: string` (required, unique per Select)
- `label: string` (required, visible text)
- `disabled: boolean` (optional, default false)
- `sectionKey?: string` (optional grouping key)

### Validation Rules
- `key` MUST be non-empty.
- Duplicate `key` values MUST trigger fail-fast error in development.

## Entity: SelectSectionGroup

Represents an option group rendered by `SelectSection`.

### Fields
- `key: string` (required)
- `label: string` (required)
- `items: SelectOption[]` (required)

### Validation Rules
- Section `key` MUST be unique per Select.
- `items` can be empty only in transient dynamic-loading states.

## Entity: SelectionState

Represents selected value(s) according to current `selectionMode`.

### Fields
- `selectionMode: "single" | "multiple"`
- `singleValue?: string`
- `multipleValues?: Set<string>`
- `selectedOrder: string[]` (internal order of selection for deterministic transitions)

### State Transitions
- `single -> single`: replace current value with next selected key.
- `multiple -> multiple`: toggle selected key presence.
- `multiple -> single`: keep only first key by `selectedOrder`.
- Dynamic options update: remove selected keys no longer present.

## Entity: OpenState

Represents open/close state of the popover/listbox.

### Fields
- `isOpen: boolean`
- `isControlledOpen: boolean`
- `openReason?: "keyboard" | "pointer" | "external"`

### State Transitions
- Trigger interaction toggles open state in uncontrolled mode.
- Controlled mode follows `isOpen` prop and emits `onOpenChange` intents.

## Entity: SelectPresentation

Represents visual/presentation configuration.

### Fields
- `label?: string`
- `placeholder?: string`
- `description?: string`
- `size?: "sm" | "md" | "lg"`
- `color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger"`
- `variant?: "flat" | "bordered" | "underlined" | "faded"`
- `radius?: "none" | "sm" | "md" | "lg" | "full"`

### Validation Rules
- If `label` exists, it is always rendered.
- `placeholder` is shown only when no active selection.
