"use client";

import { forwardRef, useCallback, useEffect, useId, useRef } from "react";
import { Label } from "../Input/Label";
import { HelperText } from "../Input/HelperText";
import { useAutoResize } from "./useAutoResize";
import { DEFAULT_MIN_ROWS, normalizeRows } from "./textareaUtils";
import { TEXTAREA_CSS_CLASSES, type TextareaProps, type TextareaSize } from "./types";
import "./Textarea.css";

const VALID_SIZES: TextareaSize[] = ["sm", "md", "lg"];

/** data-testid of the root element when the consumer does not provide one. */
const DEFAULT_TEST_ID = "ui-textarea";

const SIZE_CLASS: Record<TextareaSize, string> = {
  sm: TEXTAREA_CSS_CLASSES.SIZE_SM,
  md: TEXTAREA_CSS_CLASSES.SIZE_MD,
  lg: TEXTAREA_CSS_CLASSES.SIZE_LG,
};

function joinClasses(...classes: Array<string | false | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Accessible multi-line text field with label, helper text and error message.
 *
 * - **Value**: controlled (`value` + `onChange`) or uncontrolled
 *   (`defaultValue`), handled natively by the `<textarea>`.
 * - **Help and error**: `description` is shown below the control; while
 *   `isInvalid` is `true`, `errorMessage` replaces it. The visible text is
 *   linked through `aria-describedby`.
 * - **States**: `isRequired` (`aria-required` + label indicator), `isDisabled`
 *   (native `disabled`), `isReadOnly` (native `readOnly`, still focusable) and
 *   `isInvalid` (`aria-invalid` + error styling not based on colour alone).
 * - **Height**: starts at `minRows` lines (default 3) and grows with the
 *   content up to `maxRows`, then scrolls. `disableAutosize` keeps it fixed.
 *   The height never animates, honouring `prefers-reduced-motion`.
 *
 * Enter inserts a line break and never submits the enclosing form.
 *
 * @example Controlled comment field with validation
 * ```tsx
 * const [message, setMessage] = useState("");
 * const isEmpty = message.trim() === "";
 *
 * <Textarea
 *   label="Mensaje"
 *   description="Máximo 500 caracteres"
 *   value={message}
 *   onChange={(event) => setMessage(event.target.value)}
 *   isRequired
 *   isInvalid={submitted && isEmpty}
 *   errorMessage="El mensaje es obligatorio"
 *   minRows={3}
 *   maxRows={6}
 *   testId="contact-message"
 * />
 * ```
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    label,
    description,
    errorMessage,
    size = "md",
    minRows,
    maxRows,
    disableAutosize = false,
    isRequired = false,
    isDisabled = false,
    isReadOnly = false,
    isInvalid = false,
    testId,
    id,
    className,
    value,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  ref
) {
  // ── Normalisation ────────────────────────────────────────────────────
  const safeSize = VALID_SIZES.includes(size) ? size : "md";
  const rows = normalizeRows(minRows ?? DEFAULT_MIN_ROWS, maxRows);

  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    if (size !== safeSize) {
      console.warn(`Invalid Textarea size: "${size}". Using "md".`);
    }
    if (minRows !== undefined && minRows !== rows.minRows) {
      console.warn(`Invalid Textarea minRows: ${minRows}. Using ${rows.minRows}.`);
    }
    if (maxRows !== undefined && maxRows !== rows.maxRows) {
      console.warn(
        `Invalid Textarea maxRows: ${maxRows}. Using ${rows.maxRows ?? "no limit"}.`
      );
    }
  }, [size, safeSize, minRows, maxRows, rows.minRows, rows.maxRows]);

  // ── Ids ──────────────────────────────────────────────────────────────
  // React's useId() generates ids with colons (":r0:"), which break CSS selectors.
  const uid = useId().replace(/:/g, "");
  const baseId = `textarea-${uid}`;
  const controlId = id ?? baseId;
  const labelId = `${baseId}-label`;
  const helperId = `${baseId}-helper`;

  const rootTestId = testId ?? DEFAULT_TEST_ID;

  // ── Help and error ───────────────────────────────────────────────────
  const showError = isInvalid && Boolean(errorMessage);
  const helperText = showError ? errorMessage : description;
  const describedBy =
    joinClasses(ariaDescribedBy, Boolean(helperText) && helperId) || undefined;

  // ── Refs and auto-resize ─────────────────────────────────────────────
  const controlRef = useRef<HTMLTextAreaElement | null>(null);

  const setControlRef = useCallback(
    (node: HTMLTextAreaElement | null) => {
      controlRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref]
  );

  useAutoResize(controlRef, {
    minRows: rows.minRows,
    maxRows: rows.maxRows,
    enabled: !disableAutosize,
    value,
  });

  // ── Classes ──────────────────────────────────────────────────────────
  const rootClasses = joinClasses(
    TEXTAREA_CSS_CLASSES.ROOT,
    SIZE_CLASS[safeSize],
    !disableAutosize && TEXTAREA_CSS_CLASSES.AUTOSIZE,
    isDisabled && TEXTAREA_CSS_CLASSES.DISABLED,
    isReadOnly && TEXTAREA_CSS_CLASSES.READONLY,
    isInvalid && TEXTAREA_CSS_CLASSES.INVALID,
    className
  );

  return (
    <div className={rootClasses} data-testid={rootTestId}>
      {label && (
        <Label
          htmlFor={controlId}
          id={labelId}
          isRequired={isRequired}
          isDisabled={isDisabled}
          isInvalid={isInvalid}
          testId={`${rootTestId}-label`}
        >
          {label}
        </Label>
      )}

      <textarea
        {...rest}
        ref={setControlRef}
        id={controlId}
        className={TEXTAREA_CSS_CLASSES.CONTROL}
        value={value}
        rows={rows.minRows}
        disabled={isDisabled}
        readOnly={isReadOnly}
        aria-invalid={isInvalid || undefined}
        aria-required={isRequired || undefined}
        aria-describedby={describedBy}
        data-testid={`${rootTestId}-input`}
      />

      {helperText && (
        <HelperText id={helperId} isError={showError}>
          {helperText}
        </HelperText>
      )}
    </div>
  );
});

Textarea.displayName = "Textarea";
