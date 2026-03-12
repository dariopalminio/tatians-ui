"use client";

/**
 * Select State Helpers
 *
 * Pure functions for managing selection state transitions.
 * Feature: 028-select-component
 */

import type { SelectionMode, SelectionState } from "./Select.types";

// ─── Factory ──────────────────────────────────────────────────────────────────

/**
 * Create an empty SelectionState for the given mode.
 */
export function createEmptySelectionState(
  selectionMode: SelectionMode
): SelectionState {
  return {
    selectionMode,
    singleValue: undefined,
    multipleValues: new Set(),
    selectedOrder: [],
  };
}

/**
 * Build a SelectionState from initial key(s) and mode.
 * Invalid or unknown keys are not validated here — callers should reconcile first.
 */
export function createSelectionState(
  selectionMode: SelectionMode,
  initial: string | Set<string> | undefined
): SelectionState {
  if (initial === undefined) {
    return createEmptySelectionState(selectionMode);
  }

  if (selectionMode === "single") {
    const key = typeof initial === "string" ? initial : [...initial][0] ?? undefined;
    return {
      selectionMode,
      singleValue: key,
      multipleValues: new Set(),
      selectedOrder: key !== undefined ? [key] : [],
    };
  }

  // multiple
  const keys =
    typeof initial === "string"
      ? [initial]
      : [...initial];

  return {
    selectionMode,
    singleValue: undefined,
    multipleValues: new Set(keys),
    selectedOrder: keys,
  };
}

// ─── Toggle / select ──────────────────────────────────────────────────────────

/**
 * Apply a selection action for a key in single mode.
 * Selecting the same key again keeps it selected (no deselect in single mode).
 */
export function applySingleSelect(
  state: SelectionState,
  key: string
): SelectionState {
  return {
    ...state,
    singleValue: key,
    selectedOrder: [key],
  };
}

/**
 * Toggle a key in multiple mode.
 * If the key is already selected, it is removed; otherwise it is added.
 */
export function applyMultipleToggle(
  state: SelectionState,
  key: string
): SelectionState {
  const next = new Set(state.multipleValues);
  let nextOrder = [...state.selectedOrder];

  if (next.has(key)) {
    next.delete(key);
    nextOrder = nextOrder.filter((k) => k !== key);
  } else {
    next.add(key);
    nextOrder = [...nextOrder, key];
  }

  return {
    ...state,
    multipleValues: next,
    selectedOrder: nextOrder,
  };
}

// ─── Mode transition ──────────────────────────────────────────────────────────

/**
 * Transition state from one selectionMode to another.
 *
 * Rules (FR-018):
 * - multiple → single: keep only the first key by selectedOrder.
 * - single → multiple: wrap current value as a Set.
 * - same → same: no-op.
 */
export function transitionSelectionMode(
  state: SelectionState,
  nextMode: SelectionMode
): SelectionState {
  if (state.selectionMode === nextMode) return state;

  if (nextMode === "single") {
    // multiple → single: first selected key wins
    const firstKey = state.selectedOrder[0];
    return {
      selectionMode: "single",
      singleValue: firstKey,
      multipleValues: new Set(),
      selectedOrder: firstKey !== undefined ? [firstKey] : [],
    };
  }

  // single → multiple: promote current value
  const keys: string[] =
    state.singleValue !== undefined ? [state.singleValue] : [];
  return {
    selectionMode: "multiple",
    singleValue: undefined,
    multipleValues: new Set(keys),
    selectedOrder: keys,
  };
}

// ─── Dynamic reconciliation ───────────────────────────────────────────────────

/**
 * Reconcile selected keys against a new set of available keys.
 * Removes any selected keys that no longer exist in availableKeys (FR-019).
 */
export function reconcileSelection(
  state: SelectionState,
  availableKeys: ReadonlySet<string>
): SelectionState {
  if (state.selectionMode === "single") {
    if (
      state.singleValue !== undefined &&
      !availableKeys.has(state.singleValue)
    ) {
      return {
        ...state,
        singleValue: undefined,
        selectedOrder: [],
      };
    }
    return state;
  }

  // multiple
  const nextValues = new Set<string>();
  const nextOrder: string[] = [];

  for (const key of state.selectedOrder) {
    if (availableKeys.has(key)) {
      nextValues.add(key);
      nextOrder.push(key);
    }
  }

  if (
    nextValues.size === state.multipleValues.size &&
    nextOrder.length === state.selectedOrder.length
  ) {
    return state; // no change — avoid re-render
  }

  return {
    ...state,
    multipleValues: nextValues,
    selectedOrder: nextOrder,
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Returns true if the given key is currently selected */
export function isKeySelected(state: SelectionState, key: string): boolean {
  if (state.selectionMode === "single") {
    return state.singleValue === key;
  }
  return state.multipleValues.has(key);
}

/**
 * Extract the current value to pass to onSelectionChange (FR-020).
 * Returns string in single mode, Set<string> in multiple mode.
 */
export function getSelectionValue(
  state: SelectionState
): string | Set<string> {
  if (state.selectionMode === "single") {
    return state.singleValue ?? "";
  }
  return new Set(state.multipleValues);
}

/**
 * Derive a display label from the current selection state and a key→label map.
 * Returns undefined when nothing is selected (caller should show placeholder).
 */
export function getDisplayLabel(
  state: SelectionState,
  labelMap: ReadonlyMap<string, string>
): string | undefined {
  if (state.selectionMode === "single") {
    return state.singleValue !== undefined
      ? labelMap.get(state.singleValue)
      : undefined;
  }

  if (state.multipleValues.size === 0) return undefined;

  return [...state.selectedOrder]
    .filter((k) => state.multipleValues.has(k))
    .map((k) => labelMap.get(k) ?? k)
    .join(", ");
}
