"use client";

import { useState, useRef, useCallback } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import type { RadioProps } from "./types";
import { useRadioGroupContext } from "../RadioGroup/RadioGroupContext";
import "./Radio.css";

/**
 * Standalone Radio button component.
 * When used inside a RadioGroup, state and shared props are coordinated via context.
 * Supports controlled (`isSelected`) and uncontrolled (`defaultSelected`) modes.
 * Implements WCAG 2.1 AA accessibility with ARIA attributes and keyboard navigation.
 *
 * @example
 * // Standalone controlled
 * <Radio value="a" isSelected={selected === "a"} onValueChange={() => setSelected("a")}>Option A</Radio>
 *
 * @example
 * // Inside RadioGroup
 * <RadioGroup value={plan} onChange={setPlan}>
 *   <Radio value="monthly">Monthly</Radio>
 * </RadioGroup>
 */
export function Radio({
  value,
  isSelected: isSelectedProp,
  defaultSelected = false,
  onChange,
  onValueChange,
  isDisabled: isDisabledProp,
  isReadOnly: isReadOnlyProp,
  isInvalid: isInvalidProp,
  name: nameProp,
  children,
  description,
  classNames,
  testId = "ui-radio",
}: RadioProps) {
  // ── Consume RadioGroupContext if available ────────────────────────────────
  const groupContext = useRadioGroupContext();
  const inGroup = groupContext !== null;

  // Resolve props: local props take precedence over group context
  // For boolean props: undefined local prop defers to group; explicit local prop wins.
  const isDisabled =
    isDisabledProp !== undefined ? isDisabledProp : (groupContext?.isDisabled ?? false);
  const isReadOnly =
    isReadOnlyProp !== undefined ? isReadOnlyProp : (groupContext?.isReadOnly ?? false);
  const isInvalid =
    isInvalidProp !== undefined ? isInvalidProp : (groupContext?.isInvalid ?? false);
  const name = nameProp !== undefined ? nameProp : groupContext?.name;

  // ── Selection state ───────────────────────────────────────────────────────
  // When inside a group: selected = group value matches this radio's value
  // When standalone: use controlled (isSelectedProp) or uncontrolled (internalSelected)
  const isControlled = !inGroup && isSelectedProp !== undefined;
  const [internalSelected, setInternalSelected] = useState(defaultSelected);

  const isSelected = inGroup
    ? groupContext!.value === value
    : isControlled
    ? isSelectedProp!
    : internalSelected;

  // ── Interaction state ─────────────────────────────────────────────────────
  const isKeyboardFocus = useRef(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isFocusVisible, setIsFocusVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // ── Change handler ────────────────────────────────────────────────────────
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (isDisabled || isReadOnly) return;

      if (inGroup) {
        // Notify the group with the radio's string value
        groupContext!.onChange(value);
      } else {
        // Standalone: update internal state + fire callbacks
        const newValue = event.target.checked;
        if (!isControlled) {
          setInternalSelected(newValue);
        }
        onChange?.(event);
        onValueChange?.(newValue);
      }
    },
    [isDisabled, isReadOnly, inGroup, groupContext, value, isControlled, onChange, onValueChange]
  );

  // ── Focus / keyboard ──────────────────────────────────────────────────────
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

  const handleKeyUp = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Tab") {
      isKeyboardFocus.current = true;
      setIsFocusVisible(true);
    }
  }, []);

  // ── Mouse ─────────────────────────────────────────────────────────────────
  const handleMouseDown = useCallback(() => {
    if (!isDisabled) {
      isKeyboardFocus.current = false;
      setIsPressed(true);
    }
  }, [isDisabled]);

  const handleMouseUp = useCallback(() => setIsPressed(false), []);

  const handleMouseEnter = useCallback(() => {
    if (!isDisabled) setIsHovered(true);
  }, [isDisabled]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setIsPressed(false);
  }, []);

  // ── BEM classes ───────────────────────────────────────────────────────────
  const rootClasses = [
    "ui-radio",
    isDisabled && "ui-radio--disabled",
    isInvalid && "ui-radio--invalid",
    isReadOnly && "ui-radio--readonly",
    classNames?.base,
  ]
    .filter(Boolean)
    .join(" ");

  // ── Data attributes ───────────────────────────────────────────────────────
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

  const definedDataAttrs = Object.fromEntries(
    Object.entries(dataAttrs).filter(([, v]) => v !== undefined)
  ) as Record<string, string>;

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- the handlers only track hover and pressed styles
    <label
      className={rootClasses}
      data-testid={testId}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      {...definedDataAttrs}
    >
      {/* Hidden native input — handles form submission + ARIA */}
      {/* eslint-disable-next-line jsx-a11y/role-supports-aria-props -- aria-invalid is part of the documented contract of isInvalid */}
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
