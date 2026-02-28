import type { ReactNode } from "react";

/**
 * Color variants for the Checkbox component.
 * Controls the background color of the checkbox box when checked.
 * Maps 1:1 to existing `--ui-action-{color}` semantic tokens.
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
 * Controls box dimensions and label font size proportionally.
 * Follows 4-point grid system.
 */
export type CheckboxSize = "sm" | "md" | "lg";

/**
 * Border radius variants for the Checkbox component.
 * Maps 1:1 to existing `--ui-radius-{value}` design tokens.
 */
export type CheckboxRadius = "none" | "sm" | "md" | "lg" | "full";

/**
 * Props for the Checkbox component.
 * Implements the controlled component pattern with `isSelected` + `onValueChange`.
 */
export interface CheckboxProps {
  /**
   * Unique value identifying this checkbox within a CheckboxGroup.
   * Required when used inside a CheckboxGroup.
   */
  value?: string;

  /**
   * Whether the checkbox is currently checked.
   * Must be used with `onValueChange` for controlled behavior.
   * @default false
   */
  isSelected?: boolean;

  /**
   * Callback invoked when the user toggles the checkbox.
   * Receives the new boolean value (opposite of current `isSelected`).
   */
  onValueChange?: (isSelected: boolean) => void;

  /**
   * Size variant controlling box dimensions and label font size.
   * @default "md"
   */
  size?: CheckboxSize;

  /**
   * Color variant controlling the checked state background.
   * In unchecked state, only a border is shown (no fill).
   * @default "primary"
   */
  color?: CheckboxColor;

  /**
   * Border radius of the checkbox box.
   * @default "md"
   */
  radius?: CheckboxRadius;

  /**
   * When true and checkbox is selected, applies `text-decoration: line-through`
   * to the label text. Useful for task-list UIs.
   * @default false
   */
  lineThrough?: boolean;

  /**
   * When true, prevents interaction and applies disabled visual styling
   * (reduced opacity, cursor not-allowed). Takes precedence over all interactions.
   * @default false
   */
  isDisabled?: boolean;

  /**
   * Accessible label for the checkbox when no visible `children` are provided.
   * Maps to `aria-label` on the native `<input>` element.
   * Required when `children` is omitted to satisfy WCAG 2.1 AA.
   */
  ariaLabel?: string;

  /**
   * Label content displayed next to the checkbox box.
   * Can be a string or any React node.
   */
  children?: ReactNode;

  /**
   * Additional CSS class appended to the root element.
   * Does not replace base BEM classes.
   */
  className?: string;

  /**
   * Custom `data-testid` attribute for E2E testing.
   * @default "ui-checkbox"
   */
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
