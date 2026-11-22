import type { ReactNode, TextareaHTMLAttributes } from "react";

/**
 * Size variants for the Textarea component. They set the font size and the
 * padding of the control.
 * - sm: compact
 * - md: default
 * - lg: spacious
 */
export type TextareaSize = "sm" | "md" | "lg";

/**
 * Props for the Textarea component.
 *
 * Native `<textarea>` attributes (`value`, `defaultValue`, `onChange`,
 * `placeholder`, `name`, `maxLength`, `onBlur`, `aria-label`…) are forwarded to
 * the control. `className` is applied to the root element.
 *
 * The native `rows`, `cols`, `disabled`, `readOnly` and `required` attributes
 * are replaced by `minRows`, `isDisabled`, `isReadOnly` and `isRequired`, so
 * each state has a single source of truth.
 *
 * @example
 * ```tsx
 * const [comment, setComment] = useState("");
 *
 * <Textarea
 *   label="Comentarios"
 *   description="Máximo 500 caracteres"
 *   value={comment}
 *   onChange={(event) => setComment(event.target.value)}
 *   minRows={3}
 *   maxRows={6}
 * />
 * ```
 */
export interface TextareaProps
  extends Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    "rows" | "cols" | "disabled" | "readOnly" | "required"
  > {
  // ========== Labelling ==========

  /**
   * Visible label, associated with the control as its accessible name.
   * Clicking it moves the focus to the control. Without it, pass `aria-label`
   * or `aria-labelledby`.
   */
  label?: ReactNode;

  /**
   * Helper text shown below the control and linked through `aria-describedby`.
   * Replaced by `errorMessage` while `isInvalid` is `true`.
   */
  description?: ReactNode;

  /**
   * Error text shown below the control only while `isInvalid` is `true`,
   * replacing `description`. Linked through `aria-describedby`.
   */
  errorMessage?: ReactNode;

  // ========== Appearance ==========

  /**
   * Size of the control: font size and padding.
   * @default "md"
   */
  size?: TextareaSize;

  // ========== Rows and auto-resize ==========

  /**
   * Minimum height of the control, in text lines. The control never shrinks
   * below it. Values lower than 1 are treated as 1.
   * @default 3
   */
  minRows?: number;

  /**
   * Maximum height of the control, in text lines, while auto-resize is active.
   * Past it the control stops growing and its content becomes scrollable.
   * Values lower than `minRows` are treated as `minRows`.
   * @default undefined (no upper limit)
   */
  maxRows?: number;

  /**
   * Disables the auto-resize: the height stays at `minRows` lines whatever the
   * content, and the content that exceeds it is scrollable.
   * @default false
   */
  disableAutosize?: boolean;

  // ========== States ==========

  /**
   * Marks the field as required: sets `aria-required="true"` and shows the
   * required indicator on the label.
   *
   * The native `required` attribute is deliberately not set, so the browser
   * does not show its own validation bubble on submit. Validation is owned by
   * the consumer through `isInvalid` + `errorMessage`.
   * @default false
   */
  isRequired?: boolean;

  /**
   * Disables the control (native `disabled`): it does not accept changes and
   * is removed from the tab order.
   * @default false
   */
  isDisabled?: boolean;

  /**
   * Makes the control read-only (native `readOnly`): it does not accept
   * changes, but stays focusable and its content can be selected and copied.
   * @default false
   */
  isReadOnly?: boolean;

  /**
   * Marks the value as invalid: sets `aria-invalid="true"`, applies the error
   * styling (colour and border thickness) and shows `errorMessage`.
   * @default false
   */
  isInvalid?: boolean;

  // ========== Testing ==========

  /**
   * Custom `data-testid` of the root element. Inner parts derive their ids
   * from it: `{testId}-input` (the `<textarea>`) and `{testId}-label`.
   * @default "ui-textarea"
   *
   * @example
   * ```tsx
   * <Textarea testId="feedback-comment" />
   * // page.getByTestId("feedback-comment-input")
   * ```
   */
  testId?: string;
}

/**
 * BEM class name constants for the Textarea component.
 */
export const TEXTAREA_CSS_CLASSES = {
  // Base
  ROOT: "ui-textarea",

  // Elements
  CONTROL: "ui-textarea__control",

  // Sizes
  SIZE_SM: "ui-textarea--sm",
  SIZE_MD: "ui-textarea--md",
  SIZE_LG: "ui-textarea--lg",

  // States
  DISABLED: "ui-textarea--disabled",
  READONLY: "ui-textarea--readonly",
  INVALID: "ui-textarea--invalid",
  AUTOSIZE: "ui-textarea--autosize",
} as const;
