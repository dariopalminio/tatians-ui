import type { ReactNode } from "react";

/**
 * Color variants for the Checkbox component.
 */
export type CheckboxColor =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger";

/**
 * Size variants for the Checkbox component.
 */
export type CheckboxSize = "sm" | "md" | "lg";

/**
 * Border radius variants for the Checkbox component.
 */
export type CheckboxRadius = "none" | "sm" | "md" | "lg" | "full";

/**
 * Props for the Checkbox component.
 */
export interface CheckboxProps {
  /** Unique value identifying this checkbox within a CheckboxGroup. */
  value?: string;
  /** Whether the checkbox is currently checked. @default false */
  isSelected?: boolean;
  /** Callback invoked when the user toggles the checkbox. */
  onValueChange?: (isSelected: boolean) => void;
  /** Size variant. @default "md" */
  size?: CheckboxSize;
  /** Color variant. @default "primary" */
  color?: CheckboxColor;
  /** Border radius. @default "md" */
  radius?: CheckboxRadius;
  /** When true, applies line-through to label when checked. @default false */
  lineThrough?: boolean;
  /** When true, prevents interaction. @default false */
  isDisabled?: boolean;
  /** Accessible label when no visible children. */
  ariaLabel?: string;
  /** Label content. */
  children?: ReactNode;
  /** Additional CSS class. */
  className?: string;
  /** Custom data-testid. @default "ui-checkbox" */
  testId?: string;
}

/**
 * BEM CSS class name constants for the Checkbox component.
 */
export const CHECKBOX_CSS_CLASSES = {
  ROOT: "ui-checkbox",
  INPUT: "ui-checkbox__input",
  BOX: "ui-checkbox__box",
  ICON: "ui-checkbox__icon",
  LABEL: "ui-checkbox__label",
  CHECKED: "ui-checkbox--checked",
  DISABLED: "ui-checkbox--disabled",
  LINE_THROUGH: "ui-checkbox--line-through",
  SIZE_SM: "ui-checkbox--sm",
  SIZE_MD: "ui-checkbox--md",
  SIZE_LG: "ui-checkbox--lg",
  COLOR_DEFAULT: "ui-checkbox--default",
  COLOR_PRIMARY: "ui-checkbox--primary",
  COLOR_SECONDARY: "ui-checkbox--secondary",
  COLOR_SUCCESS: "ui-checkbox--success",
  COLOR_WARNING: "ui-checkbox--warning",
  COLOR_DANGER: "ui-checkbox--danger",
  RADIUS_NONE: "ui-checkbox--radius-none",
  RADIUS_SM: "ui-checkbox--radius-sm",
  RADIUS_MD: "ui-checkbox--radius-md",
  RADIUS_LG: "ui-checkbox--radius-lg",
  RADIUS_FULL: "ui-checkbox--radius-full",
} as const;

export const VALID_SIZES: CheckboxSize[] = ["sm", "md", "lg"];
export const VALID_COLORS: CheckboxColor[] = [
  "default",
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
];
export const VALID_RADII: CheckboxRadius[] = [
  "none",
  "sm",
  "md",
  "lg",
  "full",
];
