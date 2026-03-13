"use client";

/**
 * Select Component Types
 *
 * Public and internal types for the Select component family.
 * Feature: 028-select-component
 */

// ─── Presentation ────────────────────────────────────────────────────────────

/** Visual size of the Select trigger */
export type SelectSize = "sm" | "md" | "lg";

/** Color scheme applied to the Select trigger */
export type SelectColor =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger";

/** Visual variant (border/background treatment) */
export type SelectVariant = "flat" | "bordered" | "underlined" | "faded";

/** Border radius of the trigger */
export type SelectRadius = "none" | "sm" | "md" | "lg" | "full";

/** Whether the dropdown can have one or multiple selections */
export type SelectionMode = "single" | "multiple";

// ─── Data ─────────────────────────────────────────────────────────────────────

/** A single selectable option within a Select */
export interface SelectOption {
  /** Stable, unique identifier within this Select instance */
  key: string;
  /** Visible label shown in the listbox */
  label: string;
  /** When true the option is rendered but cannot be selected */
  disabled?: boolean;
}

/** A named group of options rendered by SelectSection */
export interface SelectSectionGroup {
  /** Unique key for this section */
  key: string;
  /** Visible heading for the section */
  label: string;
  /** Options that belong to this group */
  items: SelectOption[];
}

// ─── Internal state ───────────────────────────────────────────────────────────

/** Internal representation of the current selection */
export interface SelectionState {
  selectionMode: SelectionMode;
  /** Selected key in single mode */
  singleValue: string | undefined;
  /** Selected keys in multiple mode */
  multipleValues: Set<string>;
  /** Ordered list of keys (insertion order) used for mode-transition rules */
  selectedOrder: string[];
}

/** Internal representation of the open/close state */
export interface OpenState {
  isOpen: boolean;
  /** True when isOpen is controlled from outside via prop */
  isControlledOpen: boolean;
  /** Reason the popover was last opened */
  openReason: "keyboard" | "pointer" | "external" | undefined;
}

// ─── onSelectionChange overload ───────────────────────────────────────────────

/** Callback type — mode determines the value type */
export type OnSelectionChange = {
  (value: string, mode: "single"): void;
  (value: Set<string>, mode: "multiple"): void;
};

// ─── Component props ──────────────────────────────────────────────────────────

/**
 * Props for the SelectItem compound component.
 *
 * SelectItem represents a single selectable option inside a Select or SelectSection.
 * It is a declarative descriptor: no DOM element is rendered by SelectItem directly.
 *
 * **Important**: Pass the option identifier via the JSX `key` prop:
 * `<SelectItem key="my-key">Label</SelectItem>`
 * The `key` is a React reserved prop and is read via `element.key` internally.
 */
export interface SelectItemProps {
  /** Visible label shown in the dropdown */
  children: string;
  /** When true, renders greyed-out and cannot be selected */
  disabled?: boolean;
  /** Test ID (not rendered; reserved for future direct rendering) */
  testId?: string;
}

/**
 * Props for the SelectSection compound component.
 *
 * SelectSection groups SelectItem children under a visible heading.
 *
 * **Important**: Pass the section identifier via the JSX `key` prop:
 * `<SelectSection key="my-section" title="My Group">...</SelectSection>`
 */
export interface SelectSectionProps {
  /** Visible heading label displayed above the group */
  title: string;
  /** SelectItem elements belonging to this section */
  children: React.ReactNode;
  /** Test ID for the section element */
  testId?: string;
}

/**
 * Props for the main Select component (Combo Box).
 *
 * @example Single mode (uncontrolled)
 * ```tsx
 * <Select label="Country" placeholder="Pick a country">
 *   <SelectItem key="us">United States</SelectItem>
 *   <SelectItem key="mx">Mexico</SelectItem>
 * </Select>
 * ```
 *
 * @example Multiple mode (controlled)
 * ```tsx
 * <Select
 *   label="Tags"
 *   selectionMode="multiple"
 *   selectedKeys={selected}
 *   onSelectionChange={(keys) => setSelected(keys as Set<string>)}
 * >
 *   <SelectItem key="a">Alpha</SelectItem>
 *   <SelectItem key="b">Beta</SelectItem>
 * </Select>
 * ```
 */
export interface SelectProps {
  // ── Selection mode ──────────────────────────────────────────────────────
  /** Determines single vs multiple selection. Defaults to "single". */
  selectionMode?: SelectionMode;

  // ── Initial value (uncontrolled) ────────────────────────────────────────
  /**
   * Default selected key(s) in uncontrolled mode.
   * String for single, Set<string> for multiple.
   * Ignored when `selectedKeys` is provided.
   */
  defaultSelectedKeys?: string | Set<string>;

  // ── Controlled selection ────────────────────────────────────────────────
  /**
   * Controlled selected key(s).
   * String in single mode, Set<string> in multiple mode.
   */
  selectedKeys?: string | Set<string>;

  /**
   * Callback invoked when the selection changes.
   * Returns `string` in single mode, `Set<string>` in multiple mode.
   */
  onSelectionChange?: (value: string | Set<string>) => void;

  // ── Controlled open state ───────────────────────────────────────────────
  /** Controlled open state of the dropdown */
  isOpen?: boolean;

  /** Callback when the dropdown requests an open-state change */
  onOpenChange?: (isOpen: boolean) => void;

  // ── Presentation ────────────────────────────────────────────────────────
  /** Visible field label, always rendered when provided */
  label?: string;
  /** Placeholder text shown when nothing is selected */
  placeholder?: string;
  /** Helper text displayed below the field */
  description?: string;
  /** Visual size of the trigger */
  size?: SelectSize;
  /** Color scheme */
  color?: SelectColor;
  /** Border/background visual variant */
  variant?: SelectVariant;
  /** Border radius */
  radius?: SelectRadius;

  // ── State flags ─────────────────────────────────────────────────────────
  /** When true, the component cannot be interacted with */
  isDisabled?: boolean;
  /** When true, renders invalid styling */
  isInvalid?: boolean;
  /** When true, marks the field as required */
  isRequired?: boolean;

  // ── Options (children) ──────────────────────────────────────────────────
  /** SelectItem and/or SelectSection children */
  children?: React.ReactNode;

  // ── Misc ─────────────────────────────────────────────────────────────────
  /** Additional class name applied to the root element */
  className?: string;
  /** data-testid value (public API contract) */
  testId?: string;
}
