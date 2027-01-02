"use client";

import { useCallback, useId, useMemo, useReducer, useRef, useState } from "react";
import type { TabsProps } from "./types";
import { VALID_COLORS, VALID_ORIENTATIONS, VALID_SIZES, VALID_VARIANTS } from "./types";
import { TabsContext } from "./TabsContext";
import { availableTabsOf, keyOfTab } from "./tabElements";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";
import "./Tabs.css";
import { resolveOption } from "../../utils/resolveOption";

/**
 * Splits related content into sections, and shows one at a time: the user switches
 * between them from a list of tabs, without leaving the page.
 *
 * It manages its own selection, or you control it with `selectedKey`.
 *
 * - **With server rendering, pass `defaultSelectedKey`** (or `selectedKey`).
 *   Otherwise, the HTML has no selected tab and no visible panel until React
 *   hydrates it.
 * - **Every panel is mounted from the start**, and stays active while it is hidden:
 *   it keeps its state, but a video goes on playing. Use `onSelectionChange` to pause
 *   it, or to load heavy content only when its tab is chosen.
 * - **Give each tab a `tabKey` of its own**, and the same one to its panel.
 *
 * @example
 * ```tsx
 * <Tabs defaultSelectedKey="summary" testId="product-info">
 *   <TabList aria-label="Product information">
 *     <Tab tabKey="summary">Summary</Tab>
 *     <Tab tabKey="details">Details</Tab>
 *     <Tab tabKey="reviews" isDisabled>
 *       Reviews
 *     </Tab>
 *   </TabList>
 *   <TabPanel tabKey="summary">…</TabPanel>
 *   <TabPanel tabKey="details">…</TabPanel>
 *   <TabPanel tabKey="reviews">…</TabPanel>
 * </Tabs>
 * ```
 */
export function Tabs({
  children,
  selectedKey: controlledKey,
  defaultSelectedKey,
  onSelectionChange,
  variant = "underlined",
  size = "md",
  color = "primary",
  orientation = "horizontal",
  className,
  testId = "ui-tabs",
}: TabsProps) {
  const safeVariant = resolveOption("Tabs variant", variant, VALID_VARIANTS, "underlined");
  const safeSize = resolveOption("Tabs size", size, VALID_SIZES, "md");
  const safeColor = resolveOption("Tabs color", color, VALID_COLORS, "primary");
  const safeOrientation = resolveOption(
    "Tabs orientation",
    orientation,
    VALID_ORIENTATIONS,
    "horizontal"
  );

  const baseId = useId();
  const [ownKey, setOwnKey] = useState(defaultSelectedKey);
  const isControlled = controlledKey !== undefined;
  const selectedKey = isControlled ? controlledKey : ownKey;
  const [tabStopKey, setTabStopKey] = useState(selectedKey);
  const listRef = useRef<HTMLDivElement>(null);
  const [tabChanges, handleTabChange] = useReducer((count: number) => count + 1, 0);

  // The tabs are read from the DOM, which knows their order also when they are conditional or
  // come in a component of the consumer. It happens before the browser paints.
  useIsomorphicLayoutEffect(() => {
    if (!listRef.current) return;
    const keys = availableTabsOf(listRef.current).map((tab) => keyOfTab(baseId, tab));
    const [firstKey] = keys;
    if (selectedKey === undefined) setOwnKey(firstKey);
    setTabStopKey(keys.find((key) => key === selectedKey) ?? firstKey);
  }, [baseId, selectedKey, tabChanges]);

  const select = useCallback(
    (key: string) => {
      if (key === selectedKey) return;
      if (!isControlled) setOwnKey(key);
      onSelectionChange?.(key);
    },
    [selectedKey, isControlled, onSelectionChange]
  );

  const context = useMemo(
    () => ({
      baseId,
      listRef,
      selectedKey,
      tabStopKey,
      variant: safeVariant,
      size: safeSize,
      color: safeColor,
      orientation: safeOrientation,
      testId,
      select,
      handleTabChange,
    }),
    [
      baseId,
      selectedKey,
      tabStopKey,
      safeVariant,
      safeSize,
      safeColor,
      safeOrientation,
      testId,
      select,
    ]
  );

  return (
    <TabsContext.Provider value={context}>
      <div
        className={["ui-tabs", `ui-tabs--${safeOrientation}`, className].filter(Boolean).join(" ")}
        data-testid={testId}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

Tabs.displayName = "Tabs";
