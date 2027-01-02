"use client";

import type { MouseEvent as ReactMouseEvent } from "react";
import type { TabProps } from "./types";
import { useTabsContext } from "./TabsContext";
import { panelIdOf, tabIdOf } from "./tabElements";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";

/** Pressing the mouse on a disabled tab must not take the focus from where it is. */
function keepFocus(event: ReactMouseEvent) {
  event.preventDefault();
}

/** A tab of a `TabList`. It shows the `TabPanel` with the same `tabKey`. */
export function Tab({ tabKey, children, isDisabled = false, className, testId }: TabProps) {
  const {
    baseId,
    selectedKey,
    tabStopKey,
    variant,
    size,
    color,
    orientation,
    testId: tabsTestId,
    select,
    handleTabChange,
  } = useTabsContext();
  const isSelected = tabKey === selectedKey;

  useIsomorphicLayoutEffect(() => {
    handleTabChange();
    return handleTabChange;
  }, [tabKey, isDisabled, handleTabChange]);

  const tabClass = [
    "ui-tabs__tab",
    `ui-tabs__tab--${variant}`,
    `ui-tabs__tab--${size}`,
    `ui-tabs__tab--${color}`,
    `ui-tabs__tab--${orientation}`,
    isSelected && "ui-tabs__tab--selected",
    isDisabled && "ui-tabs__tab--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // A disabled tab uses `aria-disabled` and not `disabled`, so that screen readers can reach it.
    <button
      type="button"
      role="tab"
      id={tabIdOf(baseId, tabKey)}
      aria-controls={panelIdOf(baseId, tabKey)}
      aria-selected={isSelected}
      aria-disabled={isDisabled || undefined}
      tabIndex={tabKey === tabStopKey ? 0 : -1}
      className={tabClass}
      data-testid={testId ?? `${tabsTestId}-tab`}
      onMouseDown={isDisabled ? keepFocus : undefined}
      onClick={isDisabled ? undefined : () => select(tabKey)}
    >
      {children}
    </button>
  );
}

Tab.displayName = "Tab";
