/**
 * TypeScript API Contract: Input Component CSS Classes
 * 
 * This file documents the BEM (Block Element Modifier) class naming convention
 * used by the Input component. These classes are applied via the Input.css file
 * and are part of the component's public API contract.
 * 
 * Understanding these classes is useful for:
 * - Custom styling overrides in consuming applications
 * - E2E test selectors
 * - Understanding the component's DOM structure
 * - Debugging styling issues
 * 
 * @packageDocumentation
 */

/**
 * CSS class naming convention for the Input component.
 * 
 * The component follows the BEM (Block Element Modifier) methodology
 * with a simplified naming scheme:
 * 
 * - Block: `.ui-input` (the root container)
 * - Elements: `.ui-input__element` (child elements)
 * - Modifiers: `.ui-input--modifier` (state/variant classes)
 * 
 * All classes use the `ui-` prefix to avoid naming conflicts with
 * consuming applications.
 */
export const INPUT_CSS_CLASSES = {
  
  // ========== Base Classes ==========
  
  /**
   * Root container element wrapping the entire input component.
   * Contains label, input field, icons, and messages.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--outline ui-input--md">
   *   <!-- Input structure -->
   * </div>
   * ```
   */
  ROOT: "ui-input",
  
  /**
   * The actual native <input> element.
   * Receives focus, accepts keyboard input, triggers events.
   * 
   * @example
   * ```html
   * <input class="ui-input__field" type="text" />
   * ```
   */
  FIELD: "ui-input__field",
  
  /**
   * Input wrapper that contains the field and icon slot elements.
   * Handles the border, background, and padding for the input area.
   * 
   * @example
   * ```html
   * <div class="ui-input__input-wrapper">
   *   <input class="ui-input__field" />
   * </div>
   * ```
   */
  INPUT_WRAPPER: "ui-input__input-wrapper",
  
  /**
   * Label element associated with the input via htmlFor/id.
   * Position determined by labelPlacement prop.
   * 
   * @example
   * ```html
   * <label class="ui-input__label" for="input-id">
   *   Email Address
   *   <span class="ui-input__required-indicator" aria-hidden="true">*</span>
   * </label>
   * ```
   */
  LABEL: "ui-input__label",
  
  /**
   * Asterisk (*) indicator shown when required=true.
   * Hidden from screen readers (aria-hidden) as the required attribute
   * on the input element already provides accessibility information.
   * 
   * @example
   * ```html
   * <span class="ui-input__required-indicator" aria-hidden="true">*</span>
   * ```
   */
  REQUIRED_INDICATOR: "ui-input__required-indicator",
  
  /**
   * Helper text displayed below the input in normal state.
   * Hidden when error message is present (error takes precedence).
   * 
   * @example
   * ```html
   * <p class="ui-input__helper">
   *   Must be 3-20 characters
   * </p>
   * ```
   */
  HELPER: "ui-input__helper",
  
  /**
   * Error message displayed below the input when error prop is set.
   * Has role="alert" for accessibility (screen reader announcement).
   * Linked to input via aria-describedby.
   * 
   * @example
   * ```html
   * <p 
   *   id="input-error-id" 
   *   class="ui-input__error" 
   *   role="alert"
   *   aria-live="polite"
   * >
   *   Please enter a valid email address
   * </p>
   * ```
   */
  ERROR: "ui-input__error",
  
  // ========== Icon Slots ==========
  
  /**
   * Container for the left icon slot.
   * Positioned on the left side of the input text.
   * Automatically adjusts input padding to prevent text overlap.
   * 
   * @example
   * ```html
   * <span class="ui-input__icon-left">
   *   <svg><!-- Search icon --></svg>
   * </span>
   * ```
   */
  ICON_LEFT: "ui-input__icon-left",
  
  /**
   * Container for right-side icons (custom icon, loading spinner, password toggle).
   * Uses flexbox to lay out multiple icons with 4px gap.
   * Icons are ordered right-to-left: toggle (rightmost), spinner, custom icon (leftmost).
   * 
   * @example
   * ```html
   * <div class="ui-input__icon-right">
   *   <span><!-- Custom icon --></span>
   *   <button><!-- Password toggle --></button>
   * </div>
   * ```
   */
  ICON_RIGHT: "ui-input__icon-right",
  
  /**
   * Loading spinner icon rendered in the right icon slot.
   * Animated with pure CSS (no JavaScript animation).
   * Has pointer-events: none to avoid blocking input interaction.
   * 
   * @example
   * ```html
   * <span class="ui-input__loading-spinner" role="status" aria-label="Loading">
   *   <svg class="ui-input__loading-icon">
   *     <!-- Spinner SVG -->
   *   </svg>
   * </span>
   * ```
   */
  LOADING_SPINNER: "ui-input__loading-spinner",
  
  /**
   * SVG icon element for the loading spinner.
   * Rotates continuously via CSS animation.
   * 
   * @example
   * ```css
   * .ui-input__loading-icon {
   *   animation: ui-input-spin 1s linear infinite;
   * }
   * 
   * @keyframes ui-input-spin {
   *   from { transform: rotate(0deg); }
   *   to { transform: rotate(360deg); }
   * }
   * ```
   */
  LOADING_ICON: "ui-input__loading-icon",
  
  /**
   * Password visibility toggle button.
   * Automatically rendered when type="password" (unless disabled).
   * Toggles between eye and eye-slash icon.
   * Keyboard accessible (Tab + Space/Enter).
   * 
   * @example
   * ```html
   * <button
   *   type="button"
   *   class="ui-input__password-toggle"
   *   aria-label="Show password"
   *   aria-pressed="false"
   * >
   *   <svg><!-- Eye icon --></svg>
   * </button>
   * ```
   */
  PASSWORD_TOGGLE: "ui-input__password-toggle",
  
  // ========== Variant Modifiers ==========
  
  /**
   * Outline variant (default): visible border, transparent background.
   * Uses border tokens from the design system.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--outline">...</div>
   * ```
   */
  VARIANT_OUTLINE: "ui-input--outline",
  
  /**
   * Filled variant: subtle background fill, minimal border.
   * Uses background tokens from the design system.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--filled">...</div>
   * ```
   */
  VARIANT_FILLED: "ui-input--filled",
  
  /**
   * Flushed variant: bottom border only (Material Design style).
   * No left/right/top borders.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--flushed">...</div>
   * ```
   */
  VARIANT_FLUSHED: "ui-input--flushed",
  
  /**
   * Unstyled variant: no default styles.
   * For consumers who want full control over styling.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--unstyled">...</div>
   * ```
   */
  VARIANT_UNSTYLED: "ui-input--unstyled",
  
  // ========== Size Modifiers ==========
  
  /**
   * Small size: 36px total height, compact padding.
   * For high-density interfaces.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--sm">...</div>
   * ```
   */
  SIZE_SM: "ui-input--sm",
  
  /**
   * Medium size (default): 44px total height, standard padding.
   * Optimal for most forms, meets iOS touch target guidelines.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--md">...</div>
   * ```
   */
  SIZE_MD: "ui-input--md",
  
  /**
   * Large size: 52px total height, spacious padding.
   * For high emphasis or accessibility-focused interfaces.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--lg">...</div>
   * ```
   */
  SIZE_LG: "ui-input--lg",
  
  // ========== Radius Modifiers ==========
  
  /**
   * No border radius: sharp rectangular corners.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--radius-none">...</div>
   * ```
   */
  RADIUS_NONE: "ui-input--radius-none",
  
  /**
   * Small border radius: 4px subtle rounding.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--radius-sm">...</div>
   * ```
   */
  RADIUS_SM: "ui-input--radius-sm",
  
  /**
   * Medium border radius (default): 8px standard rounding.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--radius-md">...</div>
   * ```
   */
  RADIUS_MD: "ui-input--radius-md",
  
  /**
   * Large border radius: 12px pronounced rounding.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--radius-lg">...</div>
   * ```
   */
  RADIUS_LG: "ui-input--radius-lg",
  
  /**
   * Full border radius: 9999px pill/capsule shape.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--radius-full">...</div>
   * ```
   */
  RADIUS_FULL: "ui-input--radius-full",
  
  // ========== State Modifiers ==========
  
  /**
   * Focused state: applied when input has focus.
   * Shows focus ring (respects prefers-reduced-motion).
   * Triggers floating label animation if labelPlacement="inside".
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--focused">...</div>
   * ```
   */
  FOCUSED: "ui-input--focused",
  
  /**
   * Disabled state: input is completely non-interactive.
   * Reduced opacity, not-allowed cursor.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--disabled">
   *   <input disabled aria-disabled="true" />
   * </div>
   * ```
   */
  DISABLED: "ui-input--disabled",
  
  /**
   * Read-only state: input is focusable but not editable.
   * User can select and copy text but not modify it.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--readonly">
   *   <input readonly />
   * </div>
   * ```
   */
  READONLY: "ui-input--readonly",
  
  /**
   * Error state: validation error is present.
   * Border changes to error color (semantic red token).
   * Error message displayed below input.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--error">
   *   <input aria-invalid="true" aria-describedby="error-id" />
   * </div>
   * ```
   */
  ERROR_STATE: "ui-input--error",
  
  /**
   * Loading state: async operation in progress.
   * Loading spinner visible in right icon slot.
   * Input remains interactive (not disabled).
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--loading">
   *   <span class="ui-input__loading-spinner">...</span>
   * </div>
   * ```
   */
  LOADING: "ui-input--loading",
  
  /**
   * Required field indicator: shows asterisk next to label.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--required">
   *   <label>
   *     Email <span class="ui-input__required-indicator">*</span>
   *   </label>
   * </div>
   * ```
   */
  REQUIRED: "ui-input--required",
  
  // ========== Label Placement Modifiers ==========
  
  /**
   * Label outside (default): label above input, left-aligned.
   * Classic form layout.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--label-outside">...</div>
   * ```
   */
  LABEL_OUTSIDE: "ui-input--label-outside",
  
  /**
   * Label outside-top: label above input with larger gap.
   * Increased vertical spacing between label and input.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--label-outside-top">...</div>
   * ```
   */
  LABEL_OUTSIDE_TOP: "ui-input--label-outside-top",
  
  /**
   * Label outside-left: label to the left of input.
   * Horizontal form layout (label and input side by side).
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--label-outside-left">
   *   <label>Email</label>
   *   <div class="ui-input__input-wrapper">...</div>
   * </div>
   * ```
   */
  LABEL_OUTSIDE_LEFT: "ui-input--label-outside-left",
  
  /**
   * Label inside: label renders inside input container.
   * Material Design floating label pattern.
   * 
   * Initial state: Label centered vertically, acts as placeholder.
   * Active state: Label floats to top-left, scales down to 75%.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--label-inside">
   *   <div class="ui-input__input-wrapper">
   *     <label class="ui-input__label">Email</label>
   *     <input />
   *   </div>
   * </div>
   * ```
   */
  LABEL_INSIDE: "ui-input--label-inside",
  
  /**
   * Label floating state: applied when inside label is floated.
   * Triggered when input is focused OR has value.
   * Label animates to top-left corner and scales down.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--label-inside ui-input--label-floating">
   *   <!-- Label in floated position -->
   * </div>
   * ```
   */
  LABEL_FLOATING: "ui-input--label-floating",
  
  // ========== Presence Modifiers ==========
  
  /**
   * Has left icon: applied when leftIcon prop is provided.
   * Increases left padding on input field to prevent text overlap.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--has-left-icon">...</div>
   * ```
   */
  HAS_LEFT_ICON: "ui-input--has-left-icon",
  
  /**
   * Has right icon: applied when rightIcon prop is provided.
   * Increases right padding on input field to prevent text overlap.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--has-right-icon">...</div>
   * ```
   */
  HAS_RIGHT_ICON: "ui-input--has-right-icon",
  
  /**
   * Has password toggle: applied when type="password" and toggle is not disabled.
   * Reserves space for the eye icon button on the right.
   * 
   * @example
   * ```html
   * <div class="ui-input ui-input--has-toggle">
   *   <button class="ui-input__password-toggle">...</button>
   * </div>
   * ```
   */
  HAS_TOGGLE: "ui-input--has-toggle",
} as const;

/**
 * Type representing all possible CSS class names used by the Input component.
 * Useful for type-safe styling overrides in consuming applications.
 */
export type InputCssClass = typeof INPUT_CSS_CLASSES[keyof typeof INPUT_CSS_CLASSES];

/**
 * Helper function to generate the complete class list for an input component.
 * Used internally by the component to combine base, variant, size, and state classes.
 * 
 * @internal
 * @example
 * ```typescript
 * const classes = getInputClasses({
 *   variant: "outline",
 *   size: "md",
 *   isFocused: true,
 *   error: "Invalid email",
 * });
 * // Returns: "ui-input ui-input--outline ui-input--md ui-input--focused ui-input--error"
 * ```
 */
export function getInputClasses(params: {
  variant: string;
  size: string;
  radius: string;
  labelPlacement: string;
  isFocused: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isLoading: boolean;
  required: boolean;
  hasError: boolean;
  hasLeftIcon: boolean;
  hasRightIcon: boolean;
  hasPasswordToggle: boolean;
  shouldFloatLabel: boolean;
}): string {
  const classes = [
    INPUT_CSS_CLASSES.ROOT,
    `${INPUT_CSS_CLASSES.ROOT}--${params.variant}`,
    `${INPUT_CSS_CLASSES.ROOT}--${params.size}`,
    `${INPUT_CSS_CLASSES.ROOT}--radius-${params.radius}`,
    `${INPUT_CSS_CLASSES.ROOT}--label-${params.labelPlacement}`,
  ];

  // State modifiers
  if (params.isFocused) classes.push(INPUT_CSS_CLASSES.FOCUSED);
  if (params.isDisabled) classes.push(INPUT_CSS_CLASSES.DISABLED);
  if (params.isReadOnly) classes.push(INPUT_CSS_CLASSES.READONLY);
  if (params.hasError) classes.push(INPUT_CSS_CLASSES.ERROR_STATE);
  if (params.isLoading) classes.push(INPUT_CSS_CLASSES.LOADING);
  if (params.required) classes.push(INPUT_CSS_CLASSES.REQUIRED);

  // Presence modifiers
  if (params.hasLeftIcon) classes.push(INPUT_CSS_CLASSES.HAS_LEFT_ICON);
  if (params.hasRightIcon) classes.push(INPUT_CSS_CLASSES.HAS_RIGHT_ICON);
  if (params.hasPasswordToggle) classes.push(INPUT_CSS_CLASSES.HAS_TOGGLE);
  if (params.shouldFloatLabel) classes.push(INPUT_CSS_CLASSES.LABEL_FLOATING);

  return classes.join(" ");
}

/**
 * CSS class selectors for E2E testing.
 * Provides stable selectors that won't break when styling changes.
 * 
 * @example
 * ```typescript
 * // In Playwright test:
 * await page.locator(`.${INPUT_TEST_SELECTORS.FIELD}`).fill("test@example.com");
 * await page.locator(`.${INPUT_TEST_SELECTORS.PASSWORD_TOGGLE}`).click();
 * ```
 */
export const INPUT_TEST_SELECTORS = {
  FIELD: INPUT_CSS_CLASSES.FIELD,
  PASSWORD_TOGGLE: INPUT_CSS_CLASSES.PASSWORD_TOGGLE,
  ERROR: INPUT_CSS_CLASSES.ERROR,
  HELPER: INPUT_CSS_CLASSES.HELPER,
  LABEL: INPUT_CSS_CLASSES.LABEL,
} as const;
