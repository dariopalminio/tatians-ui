"use client";

import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import type { TabListProps } from "./types";
import { useTabsContext } from "./TabsContext";
import { keyOfTab, tabForKey } from "./tabElements";

/**
 * Shows the focus indicator, which WebKit would not do with the arrows after a click.
 * TypeScript does not declare this option yet.
 */
const SHOW_FOCUS: FocusOptions & { focusVisible: boolean } = { focusVisible: true };

/** List of the tabs of a `Tabs`. Name it with `aria-label` or `aria-labelledby`. */
export function TabList({
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className,
}: TabListProps) {
  const { baseId, listRef, variant, orientation, testId, select } = useTabsContext();

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    // With a modifier, the keys are shortcuts of the browser: Alt+Left goes back a page
    if (event.ctrlKey || event.altKey || event.shiftKey || event.metaKey) return;
    const tab = tabForKey(event.key, {
      list: event.currentTarget,
      current: event.target as Element,
      orientation,
    });
    if (!tab) return;
    event.preventDefault(); // these keys also scroll the page
    tab.focus(SHOW_FOCUS);
    select(keyOfTab(baseId, tab));
  };

  const listClass = [
    "ui-tabs__list",
    `ui-tabs__list--${variant}`,
    `ui-tabs__list--${orientation}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // eslint-disable-next-line jsx-a11y/interactive-supports-focus -- the focus is on the tabs: a tabindex here would add another tab stop
    <div
      ref={listRef}
      role="tablist"
      aria-orientation={orientation}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={listClass}
      data-testid={`${testId}-list`}
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  );
}

TabList.displayName = "TabList";
