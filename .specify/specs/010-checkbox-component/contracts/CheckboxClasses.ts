/**
 * BEM CSS class name constants for the Checkbox component.
 * Use these constants instead of hardcoded strings for consistency in
 * component implementation and tests.
 *
 * @see spec.md FR-014
 */

export const CHECKBOX_CSS_CLASSES = {
  // ========== Base ==========
  /** Root wrapper element (`<label>`) */
  ROOT: "ui-checkbox",
  /** Visually hidden native `<input type="checkbox">` */
  INPUT: "ui-checkbox__input",
  /** Visual box that replaces native checkbox appearance */
  BOX: "ui-checkbox__box",
  /** Checkmark indicator inside the box (pseudo-element host) */
  ICON: "ui-checkbox__icon",
  /** Label text wrapper */
  LABEL: "ui-checkbox__label",

  // ========== State Modifiers ==========
  /** Applied to ROOT when isSelected=true */
  CHECKED: "ui-checkbox--checked",
  /** Applied to ROOT when isDisabled=true */
  DISABLED: "ui-checkbox--disabled",
  /** Applied to LABEL when lineThrough=true and isSelected=true */
  LINE_THROUGH: "ui-checkbox--line-through",

  // ========== Size Modifiers ==========
  SIZE_SM: "ui-checkbox--sm",
  SIZE_MD: "ui-checkbox--md",
  SIZE_LG: "ui-checkbox--lg",

  // ========== Color Modifiers ==========
  COLOR_DEFAULT: "ui-checkbox--default",
  COLOR_PRIMARY: "ui-checkbox--primary",
  COLOR_SECONDARY: "ui-checkbox--secondary",
  COLOR_SUCCESS: "ui-checkbox--success",
  COLOR_WARNING: "ui-checkbox--warning",
  COLOR_DANGER: "ui-checkbox--danger",

  // ========== Radius Modifiers ==========
  RADIUS_NONE: "ui-checkbox--radius-none",
  RADIUS_SM: "ui-checkbox--radius-sm",
  RADIUS_MD: "ui-checkbox--radius-md",
  RADIUS_LG: "ui-checkbox--radius-lg",
  RADIUS_FULL: "ui-checkbox--radius-full",
} as const;
