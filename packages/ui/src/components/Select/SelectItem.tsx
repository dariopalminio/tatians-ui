"use client";

import type { SelectItemProps } from "./Select.types";

/**
 * SelectItem — declarative option descriptor for the Select component.
 *
 * SelectItem does not render a DOM element directly. It is parsed by the
 * parent `Select` component to build the internal option list.
 * The option identifier must be passed as the JSX `key` prop.
 *
 * @example
 * ```tsx
 * <Select label="Country">
 *   <SelectItem key="us">United States</SelectItem>
 *   <SelectItem key="mx" disabled>Mexico (unavailable)</SelectItem>
 * </Select>
 * ```
 */
export function SelectItem(_props: SelectItemProps): null {
  // Intentionally returns null.
  // The parent Select reads this element's props via React.Children traversal.
  return null;
}

SelectItem.displayName = "SelectItem";

/** Internal marker used by Select to identify SelectItem children */
SelectItem.__isSelectItem = true as const;
