"use client";

import { useRef, useState } from "react";
import type { TabPanelProps } from "./types";
import { useTabsContext } from "./TabsContext";
import { hasTabbableContent, TABBABLE_ATTRIBUTES } from "./hasTabbableContent";
import { panelIdOf, tabIdOf } from "./tabElements";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";

/** Content of the `Tab` with the same `tabKey`. It is visible while its tab is selected. */
export function TabPanel({ tabKey, children, className, testId }: TabPanelProps) {
  const { baseId, selectedKey, orientation, testId: tabsTestId } = useTabsContext();
  const isSelected = tabKey === selectedKey;
  const panelRef = useRef<HTMLDivElement>(null);
  const [isTabStop, setIsTabStop] = useState(true);

  // Without anything to focus in it, the panel is a tab stop itself: that is how the keyboard
  // reads and scrolls it. Its content can change without rendering the panel, so it is observed.
  useIsomorphicLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel || !isSelected) return;
    const updateTabStop = () => setIsTabStop(!hasTabbableContent(panel));
    updateTabStop();
    const observer = new MutationObserver(updateTabStop);
    observer.observe(panel, {
      subtree: true,
      childList: true,
      attributeFilter: TABBABLE_ATTRIBUTES,
    });
    return () => observer.disconnect();
  }, [isSelected]);

  const panelClass = ["ui-tabs__panel", `ui-tabs__panel--${orientation}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={panelRef}
      role="tabpanel"
      id={panelIdOf(baseId, tabKey)}
      aria-labelledby={tabIdOf(baseId, tabKey)}
      // -1 and not undefined, which would lose the focus if the panel has it when a field arrives
      tabIndex={isTabStop ? 0 : -1}
      hidden={!isSelected}
      className={panelClass}
      data-testid={testId ?? `${tabsTestId}-panel`}
    >
      {children}
    </div>
  );
}

TabPanel.displayName = "TabPanel";
