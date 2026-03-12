"use client";

/**
 * Select Accessibility Helpers
 *
 * ARIA attribute builders for trigger, listbox, and option elements.
 * Targets WCAG 2.1 AA (FR-016).
 * Feature: 028-select-component
 */

import type { SelectionMode } from "./Select.types";

// ─── ID generators ─────────────────────────────────────────────────────────────

/** Generate stable element IDs from a base ID */
export function buildIds(baseId: string) {
  return {
    triggerId: `${baseId}-trigger`,
    listboxId: `${baseId}-listbox`,
    labelId: `${baseId}-label`,
    descriptionId: `${baseId}-description`,
  };
}

// ─── Trigger (button) ARIA ─────────────────────────────────────────────────────

export interface TriggerAriaProps {
  /** Set of ARIA attributes for the trigger button */
  role: "combobox";
  "aria-haspopup": "listbox";
  "aria-expanded": boolean;
  "aria-controls": string;
  "aria-labelledby": string | undefined;
  "aria-describedby": string | undefined;
  "aria-required": boolean | undefined;
  "aria-invalid": boolean | undefined;
  "aria-disabled": boolean | undefined;
}

/**
 * Build ARIA attributes for the Select trigger button.
 */
export function buildTriggerAriaProps(params: {
  listboxId: string;
  labelId: string | undefined;
  descriptionId: string | undefined;
  isOpen: boolean;
  isRequired?: boolean;
  isInvalid?: boolean;
  isDisabled?: boolean;
}): TriggerAriaProps {
  const {
    listboxId,
    labelId,
    descriptionId,
    isOpen,
    isRequired,
    isInvalid,
    isDisabled,
  } = params;

  return {
    role: "combobox",
    "aria-haspopup": "listbox",
    "aria-expanded": isOpen,
    "aria-controls": listboxId,
    "aria-labelledby": labelId,
    "aria-describedby": descriptionId,
    "aria-required": isRequired || undefined,
    "aria-invalid": isInvalid || undefined,
    "aria-disabled": isDisabled || undefined,
  };
}

// ─── Listbox ARIA ─────────────────────────────────────────────────────────────

export interface ListboxAriaProps {
  role: "listbox";
  "aria-multiselectable": boolean | undefined;
  "aria-labelledby": string | undefined;
  tabIndex: -1;
}

/**
 * Build ARIA attributes for the listbox dropdown container.
 */
export function buildListboxAriaProps(params: {
  selectionMode: SelectionMode;
  labelId: string | undefined;
}): ListboxAriaProps {
  const { selectionMode, labelId } = params;

  return {
    role: "listbox",
    "aria-multiselectable": selectionMode === "multiple" ? true : undefined,
    "aria-labelledby": labelId,
    tabIndex: -1,
  };
}

// ─── Option ARIA ──────────────────────────────────────────────────────────────

export interface OptionAriaProps {
  role: "option";
  "aria-selected": boolean;
  "aria-disabled": boolean | undefined;
}

/**
 * Build ARIA attributes for a single listbox option.
 */
export function buildOptionAriaProps(params: {
  isSelected: boolean;
  isDisabled?: boolean;
}): OptionAriaProps {
  return {
    role: "option",
    "aria-selected": params.isSelected,
    "aria-disabled": params.isDisabled || undefined,
  };
}

// ─── Group ARIA ───────────────────────────────────────────────────────────────

export interface GroupAriaProps {
  role: "group";
  "aria-labelledby": string;
}

/**
 * Build ARIA attributes for a SelectSection group container.
 */
export function buildGroupAriaProps(groupLabelId: string): GroupAriaProps {
  return {
    role: "group",
    "aria-labelledby": groupLabelId,
  };
}

// ─── Keyboard navigation helpers ──────────────────────────────────────────────

/** Keys that activate (select) the focused option */
export const ACTIVATE_KEYS = new Set(["Enter", " "]);

/** Keys that navigate between options */
export const NAV_KEYS = new Set(["ArrowUp", "ArrowDown", "Home", "End"]);

/** Keys that close the listbox */
export const CLOSE_KEYS = new Set(["Escape", "Tab"]);

/**
 * Resolve the next focused option index given a keyboard key.
 *
 * @param current - Current focused option index (or -1 if none)
 * @param count - Total number of options
 * @param key - Keyboard key pressed
 * @returns New focused index, or the same index if the key is not a nav key
 */
export function resolveNextFocusIndex(
  current: number,
  count: number,
  key: string
): number {
  if (count === 0) return -1;

  switch (key) {
    case "ArrowDown":
      return current < count - 1 ? current + 1 : 0;
    case "ArrowUp":
      return current > 0 ? current - 1 : count - 1;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return current;
  }
}
