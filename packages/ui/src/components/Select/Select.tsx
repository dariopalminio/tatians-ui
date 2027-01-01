"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type {
  SelectOption,
  SelectionState,
  SelectProps,
} from "./Select.types";
import {
  applySingleSelect,
  applyMultipleToggle,
  createSelectionState,
  getDisplayLabel,
  getSelectionValue,
  isKeySelected,
  reconcileSelection,
  transitionSelectionMode,
} from "./Select.state";
import { validateAllKeys } from "./Select.validation";
import {
  buildIds,
  buildTriggerAriaProps,
  buildListboxAriaProps,
  buildOptionAriaProps,
  ACTIVATE_KEYS,
  NAV_KEYS,
  CLOSE_KEYS,
  resolveNextFocusIndex,
} from "./Select.a11y";
import { SelectItem } from "./SelectItem";
import { SelectSection } from "./SelectSection";
import "./Select.css";

// ─── Children parser ──────────────────────────────────────────────────────────

interface ParsedSection {
  sectionKey: string;
  sectionLabel: string;
  sectionTestId: string | undefined;
  items: SelectOption[];
}

interface ParsedChildren {
  flatOptions: SelectOption[];   // top-level (ungrouped) options
  sections: ParsedSection[];     // grouped options
  allOptions: SelectOption[];    // flat list of ALL options (for label lookup)
  allKeys: string[];             // flat list of all keys (for validation)
}

function parseChildren(children: React.ReactNode): ParsedChildren {
  const flatOptions: SelectOption[] = [];
  const sections: ParsedSection[] = [];

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;

    // SelectSection
    if (
      (child.type as typeof SelectSection).__isSelectSection
    ) {
      // `key` is a React reserved prop — read from element.key, not props.key
      const sectionKey = child.key as string;
      const sectionProps = child.props as React.ComponentProps<typeof SelectSection>;
      const items: SelectOption[] = [];

      React.Children.forEach(sectionProps.children, (itemChild) => {
        if (!React.isValidElement(itemChild)) return;
        if ((itemChild.type as typeof SelectItem).__isSelectItem) {
          const itemKey = itemChild.key as string;
          const itemProps = itemChild.props as React.ComponentProps<typeof SelectItem>;
          items.push({
            key: itemKey,
            label: typeof itemProps.children === "string" ? itemProps.children : String(itemProps.children),
            disabled: itemProps.disabled,
          });
        }
      });

      sections.push({
        sectionKey,
        sectionLabel: sectionProps.title,
        sectionTestId: sectionProps.testId,
        items,
      });
      return;
    }

    // SelectItem
    if ((child.type as typeof SelectItem).__isSelectItem) {
      // `key` is a React reserved prop — read from element.key, not props.key
      const itemKey = child.key as string;
      const itemProps = child.props as React.ComponentProps<typeof SelectItem>;
      flatOptions.push({
        key: itemKey,
        label: typeof itemProps.children === "string" ? itemProps.children : String(itemProps.children),
        disabled: itemProps.disabled,
      });
    }
  });

  const allOptions: SelectOption[] = [
    ...flatOptions,
    ...sections.flatMap((s) => s.items),
  ];
  const allKeys = allOptions.map((o) => o.key);

  return { flatOptions, sections, allOptions, allKeys };
}

// ─── Chevron icon (inline SVG) ────────────────────────────────────────────────

function ChevronIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Checkmark icon (inline SVG) ─────────────────────────────────────────────

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2 7l4 4 6-7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

/**
 * Select — dropdown field (Combo Box) supporting single/multiple selection.
 *
 * @example Single (uncontrolled)
 * ```tsx
 * <Select label="Country" placeholder="Pick a country">
 *   <SelectItem key="us">United States</SelectItem>
 *   <SelectItem key="mx">Mexico</SelectItem>
 * </Select>
 * ```
 *
 * @example Multiple (controlled)
 * ```tsx
 * <Select
 *   label="Tags"
 *   selectionMode="multiple"
 *   selectedKeys={selected}
 *   onSelectionChange={(v) => setSelected(v as Set<string>)}
 * >
 *   <SelectItem key="a">Alpha</SelectItem>
 *   <SelectItem key="b">Beta</SelectItem>
 * </Select>
 * ```
 */
export function Select({
  selectionMode = "single",
  defaultSelectedKeys,
  selectedKeys,
  onSelectionChange,
  isOpen: isOpenProp,
  onOpenChange,
  label,
  placeholder = "Select an option",
  description,
  size = "md",
  color = "default",
  variant = "bordered",
  radius = "md",
  isDisabled = false,
  isInvalid = false,
  isRequired = false,
  children,
  className = "",
  testId,
}: SelectProps) {
  const uid = useId();
  const baseId = `ui-select-${uid.replace(/:/g, "")}`;
  const { triggerId, listboxId, labelId, descriptionId } = buildIds(baseId);

  // ── Parse children ────────────────────────────────────────────────────────
  const { flatOptions, sections, allOptions, allKeys } = useMemo(
    () => parseChildren(children),
    [children]
  );

  // ── Validate keys (fail-fast in dev) ──────────────────────────────────────
  // Run on every render so dynamic changes are caught immediately.
  // Production: no-op (validateAllKeys checks NODE_ENV internally).
  validateAllKeys(allKeys);

  // ── Build label map for display ────────────────────────────────────────────
  const labelMap = useMemo<ReadonlyMap<string, string>>(
    () => new Map(allOptions.map((o) => [o.key, o.label])),
    [allOptions]
  );

  const availableKeys = useMemo<ReadonlySet<string>>(
    () => new Set(allOptions.map((o) => o.key)),
    [allOptions]
  );

  // ── Selection state ───────────────────────────────────────────────────────
  const isControlled = selectedKeys !== undefined;

  const [internalState, setInternalState] = useState<SelectionState>(() =>
    createSelectionState(selectionMode, defaultSelectedKeys)
  );

  // Controlled: always derive state from selectedKeys prop
  const selectionState: SelectionState = useMemo(() => {
    if (isControlled) {
      return createSelectionState(selectionMode, selectedKeys);
    }
    return internalState;
  }, [isControlled, selectedKeys, selectionMode, internalState]);

  // Handle selectionMode change in uncontrolled mode
  const prevModeRef = useRef(selectionMode);
  useEffect(() => {
    if (prevModeRef.current !== selectionMode && !isControlled) {
      setInternalState((prev) => transitionSelectionMode(prev, selectionMode));
    }
    prevModeRef.current = selectionMode;
  }, [selectionMode, isControlled]);

  // Reconcile when available options change (FR-019)
  const prevKeysRef = useRef(availableKeys);
  useEffect(() => {
    if (prevKeysRef.current === availableKeys) return;
    prevKeysRef.current = availableKeys;

    if (!isControlled) {
      setInternalState((prev) => reconcileSelection(prev, availableKeys));
    }
  }, [availableKeys, isControlled]);

  // ── Open state ────────────────────────────────────────────────────────────
  const isControlledOpen = isOpenProp !== undefined;
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = isControlledOpen ? (isOpenProp ?? false) : internalOpen;

  const listboxRef = useRef<HTMLUListElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const openDropdown = useCallback(
    (reason: "keyboard" | "pointer" | "external" = "pointer") => {
      if (isDisabled) return;
      if (isControlledOpen) {
        onOpenChange?.(true);
      } else {
        setInternalOpen(true);
      }
      // focus first option after next paint
      if (reason === "keyboard") {
        requestAnimationFrame(() => {
          const first = listboxRef.current?.querySelector<HTMLElement>(
            '[role="option"]:not([aria-disabled="true"])'
          );
          first?.focus();
        });
      }
    },
    [isDisabled, isControlledOpen, onOpenChange]
  );

  const closeDropdown = useCallback(() => {
    if (isControlledOpen) {
      onOpenChange?.(false);
    } else {
      setInternalOpen(false);
    }
    triggerRef.current?.focus();
  }, [isControlledOpen, onOpenChange]);

  const toggleDropdown = useCallback(() => {
    if (isOpen) closeDropdown();
    else openDropdown("pointer");
  }, [isOpen, openDropdown, closeDropdown]);

  // Close on outside click.
  // Use "click" (not "mousedown") so that the trigger/external button's React onClick
  // fires first (via React's event delegation on the root), updating state before
  // this document listener runs. With "mousedown", the document listener fires before
  // onClick, causing the toggle button to invert its own state change.
  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(e: MouseEvent) {
      const target = e.target as Node;
      if (
        !triggerRef.current?.contains(target) &&
        !listboxRef.current?.contains(target)
      ) {
        closeDropdown();
      }
    }

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [isOpen, closeDropdown]);

  // Close on Escape — document-level so it works regardless of which element
  // has focus. WebKit does not focus <button> on click, so the trigger's onKeyDown
  // won't fire after a pointer-click open; this handler covers that gap.
  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDropdown();
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, closeDropdown]);

  // ── Focused option index (keyboard nav) ───────────────────────────────────
  const [focusedIndex, setFocusedIndex] = useState(-1);

  const enabledOptions = useMemo(
    () => allOptions.filter((o) => !o.disabled),
    [allOptions]
  );

  // Reset focused index when dropdown closes
  useEffect(() => {
    if (!isOpen) setFocusedIndex(-1);
  }, [isOpen]);

  // ── Selection handler ─────────────────────────────────────────────────────
  const handleSelect = useCallback(
    (key: string) => {
      let nextState: SelectionState;

      if (selectionMode === "single") {
        nextState = applySingleSelect(selectionState, key);
      } else {
        nextState = applyMultipleToggle(selectionState, key);
      }

      if (!isControlled) {
        setInternalState(nextState);
      }

      const value = getSelectionValue(nextState);
      onSelectionChange?.(value);

      if (selectionMode === "single") {
        closeDropdown();
      }
    },
    [selectionMode, selectionState, isControlled, onSelectionChange, closeDropdown]
  );

  // ── Trigger keyboard handler ───────────────────────────────────────────────
  const handleTriggerKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (isDisabled) return;

      if (!isOpen) {
        if (NAV_KEYS.has(e.key) || ACTIVATE_KEYS.has(e.key)) {
          e.preventDefault();
          openDropdown("keyboard");
        }
        return;
      }

      if (CLOSE_KEYS.has(e.key)) {
        e.preventDefault();
        closeDropdown();
      }
    },
    [isDisabled, isOpen, openDropdown, closeDropdown]
  );

  // ── Listbox keyboard handler ───────────────────────────────────────────────
  const handleListboxKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLUListElement>) => {
      if (NAV_KEYS.has(e.key)) {
        e.preventDefault();
        const next = resolveNextFocusIndex(
          focusedIndex,
          enabledOptions.length,
          e.key
        );
        setFocusedIndex(next);

        // Move DOM focus to the option element
        const optionEls = listboxRef.current?.querySelectorAll<HTMLElement>(
          '[role="option"]:not([aria-disabled="true"])'
        );
        optionEls?.[next]?.focus();
        return;
      }

      if (ACTIVATE_KEYS.has(e.key)) {
        e.preventDefault();
        const option = enabledOptions[focusedIndex];
        if (option) handleSelect(option.key);
        return;
      }

      if (CLOSE_KEYS.has(e.key)) {
        if (e.key === "Tab") return; // let Tab move focus naturally
        e.preventDefault();
        closeDropdown();
      }
    },
    [focusedIndex, enabledOptions, handleSelect, closeDropdown]
  );

  // ── Render helpers ────────────────────────────────────────────────────────
  const displayLabel = getDisplayLabel(selectionState, labelMap);
  const hasSelection =
    selectionMode === "single"
      ? selectionState.singleValue !== undefined
      : selectionState.multipleValues.size > 0;

  const triggerAriaProps = buildTriggerAriaProps({
    listboxId,
    labelId: label ? labelId : undefined,
    descriptionId: description ? descriptionId : undefined,
    isOpen,
    isRequired,
    isInvalid,
    isDisabled,
  });

  const listboxAriaProps = buildListboxAriaProps({
    selectionMode,
    labelId: label ? labelId : undefined,
  });

  // Root CSS classes
  const rootClasses = [
    "ui-select",
    `ui-select--${size}`,
    `ui-select--${variant}`,
    color !== "default" && `ui-select--${color}`,
    `ui-select--radius-${radius}`,
    isOpen && "ui-select--open",
    isDisabled && "ui-select--disabled",
    isInvalid && "ui-select--invalid",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const defaultTestId = `ui-select-${variant}-${size}`;

  // Build a flat list of options for rendering (with section info)
  function renderOptions() {
    if (allOptions.length === 0) {
      return (
        <li className="ui-select__empty" role="presentation" aria-live="polite">
          No options available
        </li>
      );
    }

    // All options via flat list (no sections) or sections
    const hasSections = sections.length > 0;

    if (!hasSections) {
      return flatOptions.map((option) => renderOption(option));
    }

    return (
      <>
        {flatOptions.length > 0 && flatOptions.map((option) => renderOption(option))}
        {sections.map((section) => {
          const sectionLabelId = `${baseId}-section-${section.sectionKey}`;
          return (
            <li
              key={section.sectionKey}
              className="ui-select__section"
              role="group"
              aria-labelledby={sectionLabelId}
              data-testid={section.sectionTestId}
            >
              <div
                id={sectionLabelId}
                className="ui-select__section-label"
                aria-hidden="true"
              >
                {section.sectionLabel}
              </div>
              <ul role="presentation" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {section.items.map((option) => renderOption(option))}
              </ul>
            </li>
          );
        })}
      </>
    );
  }

  function renderOption(option: SelectOption) {
    const selected = isKeySelected(selectionState, option.key);
    const enabledIdx = enabledOptions.findIndex((o) => o.key === option.key);
    const isFocused = enabledIdx !== -1 && focusedIndex === enabledIdx;

    const optionAriaProps = buildOptionAriaProps({
      isSelected: selected,
      isDisabled: option.disabled,
    });

    const optionClasses = [
      "ui-select__option",
      selected && "ui-select__option--selected",
      isFocused && "ui-select__option--focused",
      option.disabled && "ui-select__option--disabled",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- optionAriaProps sets role="option"
      <li
        key={option.key}
        id={`${baseId}-option-${option.key}`}
        className={optionClasses}
        {...optionAriaProps}
        tabIndex={option.disabled ? undefined : -1}
        data-key={option.key}
        onClick={() => {
          if (!option.disabled) handleSelect(option.key);
        }}
        onMouseEnter={() => {
          if (!option.disabled) {
            setFocusedIndex(enabledIdx);
          }
        }}
        onKeyDown={(e) => {
          if (!option.disabled && ACTIVATE_KEYS.has(e.key)) {
            e.preventDefault();
            handleSelect(option.key);
          }
        }}
      >
        <span className="ui-select__option-check" aria-hidden="true">
          {selected && <CheckIcon />}
        </span>
        {option.label}
      </li>
    );
  }

  return (
    <div
      className={rootClasses}
      data-testid={testId ?? defaultTestId}
    >
      {/* Label */}
      {label && (
        <label
          id={labelId}
          htmlFor={triggerId}
          className={[
            "ui-select__label",
            isRequired && "ui-select__label--required",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {label}
        </label>
      )}

      {/* Trigger */}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        className="ui-select__trigger"
        {...triggerAriaProps}
        disabled={isDisabled}
        onClick={toggleDropdown}
        onKeyDown={handleTriggerKeyDown}
      >
        <span
          className={[
            "ui-select__trigger-value",
            !hasSelection && "ui-select__trigger-value--placeholder",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {hasSelection ? displayLabel : placeholder}
        </span>
        <span className="ui-select__trigger-icon">
          <ChevronIcon />
        </span>
      </button>

      {/* Listbox dropdown */}
      {isOpen && (
        <div className="ui-select__listbox-wrapper">
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- listboxAriaProps sets role="listbox" */}
          <ul
            ref={listboxRef}
            id={listboxId}
            className="ui-select__listbox"
            {...listboxAriaProps}
            onKeyDown={handleListboxKeyDown}
          >
            {renderOptions()}
          </ul>
        </div>
      )}

      {/* Description / helper text */}
      {description && (
        <span id={descriptionId} className="ui-select__description">
          {description}
        </span>
      )}
    </div>
  );
}

Select.displayName = "Select";
