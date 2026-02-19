/**
 * TypeScript contract for the Checkbox component props.
 * This file defines the public API surface of the Checkbox component.
 *
 * @module CheckboxProps
 * @see spec.md FR-001 through FR-018
 */

import type { ReactNode } from "react";

/**
 * Color variants for the Checkbox component.
 * Controls the background color of the checkbox box when checked.
 * Maps 1:1 to existing `--ui-action-{color}` semantic tokens.
 */
export type CheckboxColor =
  | "default"    // --ui-action-default
  | "primary"    // --ui-action-primary
  | "secondary"  // --ui-action-secondary
  | "success"    // --ui-action-success
  | "warning"    // --ui-action-warning
  | "danger";    // --ui-action-danger

/**
 * Size variants for the Checkbox component.
 * Controls box dimensions and label font size proportionally.
 * Follows 4-point grid system.
 */
export type CheckboxSize =
  | "sm"   // 16×16px box, --ui-font-size-xs label
  | "md"   // 20×20px box, --ui-font-size-sm label (default)
  | "lg";  // 24×24px box, --ui-font-size-md label

/**
 * Border radius variants for the Checkbox component.
 * Maps 1:1 to existing `--ui-radius-{value}` design tokens.
 */
export type CheckboxRadius =
  | "none"  // --ui-radius-none (0px)
  | "sm"    // --ui-radius-sm (4px)
  | "md"    // --ui-radius-md (8px, default)
  | "lg"    // --ui-radius-lg (12px)
  | "full"; // --ui-radius-full (9999px)

/**
 * Props for the Checkbox component.
 * Implements the controlled component pattern with `isSelected` + `onValueChange`.
 *
 * @example
 * ```tsx
 * const [checked, setChecked] = useState(false);
 * <Checkbox isSelected={checked} onValueChange={setChecked}>
 *   Accept terms
 * </Checkbox>
 * ```
 */
export interface CheckboxProps {
  // ========== Controlled State ==========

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

  // ========== Visual Configuration ==========

  /**
   * Size variant controlling box dimensions and label font size.
   * - sm: 16×16px box
   * - md: 20×20px box (default)
   * - lg: 24×24px box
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

  // ========== State ==========

  /**
   * When true, prevents interaction and applies disabled visual styling
   * (reduced opacity, cursor not-allowed). Takes precedence over all interactions.
   * @default false
   */
  isDisabled?: boolean;

  // ========== Accessibility ==========

  /**
   * Accessible label for the checkbox when no visible `children` are provided.
   * Maps to `aria-label` on the native `<input>` element.
   * Required when `children` is omitted to satisfy WCAG 2.1 AA.
   */
  ariaLabel?: string;

  // ========== Content ==========

  /**
   * Label content displayed next to the checkbox box.
   * Can be a string or any React node.
   */
  children?: ReactNode;

  // ========== Style Extension ==========

  /**
   * Additional CSS class appended to the root element.
   * Does not replace base BEM classes.
   */
  className?: string;

  // ========== Testing ==========

  /**
   * Custom `data-testid` attribute for E2E testing.
   * @default "ui-checkbox"
   */
  testId?: string;
}
