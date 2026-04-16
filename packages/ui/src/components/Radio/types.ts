import type { ChangeEvent, ReactNode } from "react";

/**
 * Available slot names for the Radio component.
 * Each slot can receive additional CSS classes via the `classNames` prop.
 */
export type RadioSlot =
  | "base"
  | "wrapper"
  | "hiddenInput"
  | "labelWrapper"
  | "label"
  | "control"
  | "description";

/**
 * Props for the Radio component.
 * Supports both controlled (`isSelected`) and uncontrolled (`defaultSelected`) modes.
 */
export interface RadioProps {
  /**
   * The value associated with the radio button.
   * Used for native form submission and group selection logic.
   */
  value: string;

  /**
   * Whether the radio is currently selected (controlled mode).
   * When provided, the component reflects this value exclusively.
   * Must be used with `onValueChange` for user interaction.
   */
  isSelected?: boolean;

  /**
   * Initial selected state for uncontrolled mode.
   * Ignored when `isSelected` is provided.
   * @default false
   */
  defaultSelected?: boolean;

  /**
   * Native change event handler for HTML form compatibility.
   * Also works with React Hook Form and Formik.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;

  /**
   * Callback invoked when the selection state changes.
   * Receives the new boolean selected state.
   */
  onValueChange?: (isSelected: boolean) => void;

  /**
   * When true, prevents all interaction and applies disabled visual styling.
   * @default false
   */
  isDisabled?: boolean;

  /**
   * When true, the radio is focusable but its value cannot be changed.
  * Simulated via `onChange` interception plus readonly state data attributes.
   * @default false
   */
  isReadOnly?: boolean;

  /**
   * When true, marks the radio as invalid (error state).
   * Applies error styling and `aria-invalid="true"` on the native input.
   * @default false
   */
  isInvalid?: boolean;

  /**
   * The `name` attribute for the native input element.
   * Required for HTML form submission and grouping radios by name.
   */
  name?: string;

  /**
   * Label content displayed next to the radio control.
   * Can be a string or any React node.
   */
  children?: ReactNode;

  /**
   * Additional description text displayed below the label.
   */
  description?: ReactNode;

  /**
   * Custom CSS classes per slot for structural customization.
   * Does not replace base BEM classes.
   */
  classNames?: Partial<Record<RadioSlot, string>>;

  /**
   * Custom `data-testid` attribute for E2E and unit testing.
   * @default "ui-radio"
   */
  testId?: string;
}
