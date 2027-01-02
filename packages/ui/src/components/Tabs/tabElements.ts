import type { TabsOrientation } from "./types";

/** Separator between the prefix of a Tabs and the key of one of its tabs. */
const TAB_INFIX = "-tab-";

// The key is encoded because `aria-controls` is a list of ids separated by spaces.

export function tabIdOf(baseId: string, key: string): string {
  return `${baseId}${TAB_INFIX}${encodeURIComponent(key)}`;
}

export function panelIdOf(baseId: string, key: string): string {
  return `${baseId}-panel-${encodeURIComponent(key)}`;
}

/** Key of a tab, which its id contains. */
export function keyOfTab(baseId: string, tab: Element): string {
  return decodeURIComponent(tab.id.slice(baseId.length + TAB_INFIX.length));
}

/** Tabs of the list that the user can choose, in the order in which they are shown. */
export function availableTabsOf(list: Element): HTMLElement[] {
  return Array.from(
    list.querySelectorAll<HTMLElement>('[role="tab"]:not([aria-disabled="true"])')
  );
}

const ARROW_KEYS: Record<TabsOrientation, { previous: string; next: string }> = {
  horizontal: { previous: "ArrowLeft", next: "ArrowRight" },
  vertical: { previous: "ArrowUp", next: "ArrowDown" },
};

/**
 * Available tab that a key moves to, or `undefined` if the key does not move between tabs.
 * The arrows go round the list, and start from `current` even if it is disabled.
 */
export function tabForKey(
  key: string,
  { list, current, orientation }: { list: Element; current: Node; orientation: TabsOrientation }
): HTMLElement | undefined {
  const tabs = availableTabsOf(list);
  const first = tabs[0];
  const last = tabs[tabs.length - 1];
  const isAt = (tab: Node, position: number) =>
    Boolean(current.compareDocumentPosition(tab) & position);

  switch (key) {
    case ARROW_KEYS[orientation].next:
      return tabs.find((tab) => isAt(tab, Node.DOCUMENT_POSITION_FOLLOWING)) ?? first;
    case ARROW_KEYS[orientation].previous:
      return tabs.filter((tab) => isAt(tab, Node.DOCUMENT_POSITION_PRECEDING)).pop() ?? last;
    case "Home":
      return first;
    case "End":
      return last;
    default:
      return undefined;
  }
}
