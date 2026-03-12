"use client";

import type { SelectSectionProps } from "./Select.types";

/**
 * SelectSection — declarative option group descriptor for the Select component.
 *
 * Like SelectItem, SelectSection does not render a DOM element directly.
 * The parent `Select` reads its props and children (SelectItem elements)
 * to build a grouped option list.
 *
 * @example
 * ```tsx
 * <Select label="Animal">
 *   <SelectSection key="land" title="Land animals">
 *     <SelectItem key="cat">Cat</SelectItem>
 *     <SelectItem key="dog">Dog</SelectItem>
 *   </SelectSection>
 *   <SelectSection key="sea" title="Sea animals">
 *     <SelectItem key="shark">Shark</SelectItem>
 *   </SelectSection>
 * </Select>
 * ```
 */
export function SelectSection(_props: SelectSectionProps): null {
  // Intentionally returns null.
  // The parent Select reads this element's props and children via React.Children traversal.
  return null;
}

SelectSection.displayName = "SelectSection";

/** Internal marker used by Select to identify SelectSection children */
SelectSection.__isSelectSection = true as const;
