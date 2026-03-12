"use client";

/**
 * Select Validation Helpers
 *
 * Fail-fast option integrity validation (FR-022).
 * Feature: 028-select-component
 */

import type { SelectOption, SelectSectionGroup } from "./Select.types";

/**
 * Validate a flat list of SelectOption entries.
 * Throws in development when duplicate or empty keys are detected.
 *
 * @throws {Error} In development mode on duplicate or empty keys.
 */
export function validateOptionKeys(options: SelectOption[]): void {
  if (process.env.NODE_ENV === "production") return;

  const seen = new Set<string>();

  for (const option of options) {
    if (!option.key || option.key.trim() === "") {
      throw new Error(
        "[Select] SelectItem is missing a key or has an empty key. " +
          "Every SelectItem must have a non-empty, stable `key` prop."
      );
    }

    if (seen.has(option.key)) {
      throw new Error(
        `[Select] Duplicate key detected: "${option.key}". ` +
          "All SelectItem keys within a Select must be unique."
      );
    }

    seen.add(option.key);
  }
}

/**
 * Validate section groups, including their keys and inner option keys.
 * Throws in development when any duplicate or empty keys are found.
 *
 * @throws {Error} In development mode on duplicate or empty keys.
 */
export function validateSectionKeys(sections: SelectSectionGroup[]): void {
  if (process.env.NODE_ENV === "production") return;

  const seenSectionKeys = new Set<string>();
  const seenOptionKeys = new Set<string>();

  for (const section of sections) {
    if (!section.key || section.key.trim() === "") {
      throw new Error(
        "[Select] A SelectSection is missing a key or has an empty key. " +
          "Every SelectSection must have a non-empty, stable `key` prop."
      );
    }

    if (seenSectionKeys.has(section.key)) {
      throw new Error(
        `[Select] Duplicate section key detected: "${section.key}". ` +
          "All SelectSection keys within a Select must be unique."
      );
    }

    seenSectionKeys.add(section.key);

    for (const option of section.items) {
      if (!option.key || option.key.trim() === "") {
        throw new Error(
          `[Select] A SelectItem inside section "${section.key}" is missing a key. ` +
            "Every SelectItem must have a non-empty, stable `key` prop."
        );
      }

      if (seenOptionKeys.has(option.key)) {
        throw new Error(
          `[Select] Duplicate option key detected: "${option.key}" (inside section "${section.key}"). ` +
            "All SelectItem keys must be globally unique within a Select, even across sections."
        );
      }

      seenOptionKeys.add(option.key);
    }
  }
}

/**
 * Validate a mixed list of options and sections together.
 * Accepts the normalized flat key list derived from children parsing.
 */
export function validateAllKeys(flatKeys: string[]): void {
  if (process.env.NODE_ENV === "production") return;

  const seen = new Set<string>();

  for (const key of flatKeys) {
    if (!key || key.trim() === "") {
      throw new Error(
        "[Select] An option is missing a key or has an empty key. " +
          "Every SelectItem must have a non-empty, stable `key` prop."
      );
    }

    if (seen.has(key)) {
      throw new Error(
        `[Select] Duplicate key detected: "${key}". ` +
          "All SelectItem keys within a Select must be unique."
      );
    }

    seen.add(key);
  }
}
