import type { ReactNode } from "react";
import type { RadioGroupContextValue } from "./RadioGroupContext";

/** Visual variant for radios in the group. */
export type RadioGroupVariant = "primary" | "secondary";

/** Layout orientation of radio items. */
export type RadioGroupOrientation = "vertical" | "horizontal";

/**
 * Props for the RadioGroup component.
 * Manages collective selection state for multiple Radio children.
 */
export interface RadioGroupProps {
  /**
   * Currently selected value (controlled mode).
   * When provided, the group reflects this value exclusively.
   */
  value?: string;

  /**
   * Initial selected value (uncontrolled mode).
   * Ignored when `value` is provided.
   */
  defaultValue?: string;

  /**
   * Callback invoked when the selected value changes.
   * Receives the new string value.
   */
  onChange?: (value: string) => void;

  /**
   * When true, all Radio children are disabled.
   * Individual Radio can override with their own `isDisabled` prop.
   * @default false
   */
  isDisabled?: boolean;

  /**
   * When true, no Radio in the group can change its selection.
   * @default false
   */
  isReadOnly?: boolean;

  /**
   * When true, all Radio children show error styling.
   * @default false
   */
  isInvalid?: boolean;

  /**
   * When true, marks the group as required in forms.
   * Adds `aria-required` and a visual indicator to the label.
   * @default false
   */
  isRequired?: boolean;

  /**
   * Name attribute assigned to all radio inputs.
   * Required for HTML form submission grouping.
   */
  name?: string;

  /**
   * Layout orientation of the radio items.
   * @default "vertical"
   */
  orientation?: RadioGroupOrientation;

  /**
   * Visual variant inherited by all Radio children.
   * @default "primary"
   */
  variant?: RadioGroupVariant;

  /**
   * Label for the group. When provided, renders a `<fieldset>` with `<legend>`.
   */
  label?: ReactNode;

  /**
   * Helper text displayed below the radio items.
   * Linked to the container via `aria-describedby`.
   */
  description?: ReactNode;

  /**
   * Error message shown when `isInvalid` is true.
   */
  errorMessage?: ReactNode;

  /**
   * Radio children, or a render prop that receives the group context.
   */
  children?: ReactNode | ((context: RadioGroupContextValue) => ReactNode);

  /**
   * Custom `data-testid` for E2E and unit testing.
   * @default "ui-radio-group"
   */
  testId?: string;
}
