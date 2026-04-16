"use client";

import { useState, useRef, useCallback } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import type { RadioProps } from "./types";
import "./Radio.css";

/**
 * Standalone Radio button component.
 * Supports controlled (`isSelected`) and uncontrolled (`defaultSelected`) modes.
 * Implements WCAG 2.1 AA accessibility with ARIA attributes and keyboard navigation.
 *
 * @example
 * // Controlled
 * <Radio value="a" isSelected={selected === "a"} onValueChange={() => setSelected("a")}>Option A</Radio>
 *
 * @example
 * // Uncontrolled
 * <Radio value="b" defaultSelected>Option B</Radio>
 */
export function Radio({
  value,
  isSelected: isSelectedProp,
  defaultSelected = false,
  onChange,
  onValueChange,
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  name,
  children,
  description,
  classNames,
  testId = "ui-radio",
}: RadioProps) {
  const isControlled = isSelectedProp !== undefined;

  // Internal state for uncontrolled mode
  const [internalSelected, setInternalSelected] = useState(defaultSelected);

  // Track whether last focus was via keyboard (for data-focus-visible)
  const isKeyboardFocus = useRef(false);

  // Interaction states
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isFocusVisible, setIsFocusVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const isSelected = isControlled ? isSelectedProp : internalSelected;

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (isDisabled || isReadOnly) return;

      const newValue = event.target.checked;

      if (!isControlled) {
        setInternalSelected(newValue);
      }

      onChange?.(event);
      onValueChange?.(newValue);
    },
    [isDisabled, isReadOnly, isControlled, onChange, onValueChange]
  );

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === " " || event.key === "Enter") {
      isKeyboardFocus.current = true;
    }
  }, []);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
    if (isKeyboardFocus.current) {
      setIsFocusVisible(true);
    }
  }, []);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    setIsFocusVisible(false);
    isKeyboardFocus.current = false;
  }, []);

  const handleMouseDown = useCallback(() => {
    if (!isDisabled) {
      isKeyboardFocus.current = false;
      setIsPressed(true);
    }
  }, [isDisabled]);

  const handleMouseUp = useCallback(() => {
    setIsPressed(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!isDisabled) setIsHovered(true);
  }, [isDisabled]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setIsPressed(false);
  }, []);

  const handleKeyUp = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Tab") {
      isKeyboardFocus.current = true;
      setIsFocusVisible(true);
    }
  }, []);

  // BEM classes for root element
  const rootClasses = [
    "ui-radio",
    isDisabled && "ui-radio--disabled",
    isInvalid && "ui-radio--invalid",
    isReadOnly && "ui-radio--readonly",
    classNames?.base,
  ]
    .filter(Boolean)
    .join(" ");

  // Data attributes for conditional styling
  const dataAttrs: Record<string, string | undefined> = {
    "data-selected": isSelected ? "" : undefined,
    "data-disabled": isDisabled ? "" : undefined,
    "data-invalid": isInvalid ? "" : undefined,
    "data-readonly": isReadOnly ? "" : undefined,
    "data-hover": isHovered ? "" : undefined,
    "data-focus": isFocused ? "" : undefined,
    "data-focus-visible": isFocusVisible ? "" : undefined,
    "data-pressed": isPressed ? "" : undefined,
  };

  // Filter out undefined data attrs
  const definedDataAttrs = Object.fromEntries(
    Object.entries(dataAttrs).filter(([, v]) => v !== undefined)
  ) as Record<string, string>;

  return (
    <label
      className={rootClasses}
      data-testid={testId}
      aria-readonly={isReadOnly ? "true" : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      {...definedDataAttrs}
    >
      {/* Hidden native input — handles form submission + ARIA */}
      <input
        type="radio"
        className={["ui-radio__hidden-input", classNames?.hiddenInput]
          .filter(Boolean)
          .join(" ")}
        value={value}
        name={name}
        checked={isSelected}
        disabled={isDisabled}
        aria-checked={isSelected ? "true" : "false"}
        aria-invalid={isInvalid ? "true" : undefined}
        tabIndex={isDisabled ? -1 : undefined}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
      />

      {/* Visual wrapper */}
      <span
        className={["ui-radio__wrapper", classNames?.wrapper]
          .filter(Boolean)
          .join(" ")}
        aria-hidden="true"
      >
        {/* Visual circular control */}
        <span
          className={["ui-radio__control", classNames?.control]
            .filter(Boolean)
            .join(" ")}
        />
      </span>

      {/* Label and description */}
      {(children || description) && (
        <span
          className={["ui-radio__label-wrapper", classNames?.labelWrapper]
            .filter(Boolean)
            .join(" ")}
        >
          {children && (
            <span
              className={["ui-radio__label", classNames?.label]
                .filter(Boolean)
                .join(" ")}
            >
              {children}
            </span>
          )}
          {description && (
            <span
              className={["ui-radio__description", classNames?.description]
                .filter(Boolean)
                .join(" ")}
            >
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
}

Radio.displayName = "Radio";
