"use client";

import { forwardRef, useState } from "react";
import type { InputProps } from "./types";
import { INPUT_CSS_CLASSES } from "./types";
import "./Input.css";

/**
 * Input component with support for multiple variants, sizes, icons, and states.
 * Fully controlled component following React best practices.
 * 
 * @example
 * ```tsx
 * <Input
 *   variant="outline"
 *   size="md"
 *   placeholder="Enter text..."
 *   value={value}
 *   onChange={(e) => setValue(e.target.value)}
 * />
 * ```
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      variant = "outline",
      size = "md",
      radius = "md",
      type: typeProp = "text",
      isInvalid = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      testId,
      className = "",
      disabled,
      id,
      ...restProps
    },
    ref
  ) {
    // Password visibility toggle state
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = typeProp === "password";
    
    // Determine actual input type (toggle between password/text)
    const inputType = isPassword && showPassword ? "text" : typeProp;
    
    // Handle password toggle
    const handleTogglePassword = () => {
      setShowPassword(!showPassword);
    };
    
    // Handle keyboard activation for password toggle
    const handleToggleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleTogglePassword();
      }
    };
    
    // Build CSS classes
    const classes = [
      INPUT_CSS_CLASSES.ROOT,
      INPUT_CSS_CLASSES[`VARIANT_${variant.toUpperCase()}` as keyof typeof INPUT_CSS_CLASSES],
      INPUT_CSS_CLASSES[`SIZE_${size.toUpperCase()}` as keyof typeof INPUT_CSS_CLASSES],
      INPUT_CSS_CLASSES[`RADIUS_${radius.toUpperCase()}` as keyof typeof INPUT_CSS_CLASSES],
      isInvalid && INPUT_CSS_CLASSES.INVALID,
      isLoading && INPUT_CSS_CLASSES.LOADING,
      disabled && INPUT_CSS_CLASSES.DISABLED,
      leftIcon && INPUT_CSS_CLASSES.HAS_LEFT_ICON,
      (rightIcon || isPassword || isLoading) && INPUT_CSS_CLASSES.HAS_RIGHT_ICON,
      className,
    ]
      .filter(Boolean)
      .join(" ");
    
    const defaultTestId = `generated-ui-input-${variant}-${size}-${radius}`;

    return (
      <div className={classes} data-testid={testId || defaultTestId}>
        {leftIcon && (
          <span className={`${INPUT_CSS_CLASSES.ICON} ${INPUT_CSS_CLASSES.ICON_LEFT}`}>
            {leftIcon}
          </span>
        )}
        
        <input
          ref={ref}
          id={id}
          type={inputType}
          className={INPUT_CSS_CLASSES.FIELD}
          disabled={disabled}
          aria-invalid={isInvalid || undefined}
          aria-busy={isLoading || undefined}
          {...restProps}
        />
        
        {(isLoading || rightIcon || isPassword) && (
          <div className={INPUT_CSS_CLASSES.RIGHT_ICONS}>
            {isLoading && (
              <span 
                className={INPUT_CSS_CLASSES.SPINNER} 
                role="status" 
                aria-label="Loading"
                aria-live="polite"
              >
                <span className={INPUT_CSS_CLASSES.SPINNER_CIRCLE} />
              </span>
            )}
            
            {rightIcon && (
              <span className={`${INPUT_CSS_CLASSES.ICON} ${INPUT_CSS_CLASSES.ICON_RIGHT}`}>
                {rightIcon}
              </span>
            )}
            
            {isPassword && (
              <button
                type="button"
                className={INPUT_CSS_CLASSES.PASSWORD_TOGGLE}
                onClick={handleTogglePassword}
                onKeyDown={handleToggleKeyDown}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                tabIndex={-1}
              >
                {showPassword ? "👁️‍🗨️" : "👁️"}
              </button>
            )}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
