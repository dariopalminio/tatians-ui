import type { ReactNode } from "react";

/**
 * Look of the tab list and of its selected tab: a line next to the panel with
 * `underlined`, and a filled tab on a background (`solid`), inside a border
 * (`bordered`) or on its own (`light`).
 */
export type TabsVariant = "underlined" | "solid" | "bordered" | "light";

/** Height and text size of the tabs. */
export type TabsSize = "sm" | "md" | "lg";

/** Color of the selected tab. */
export type TabsColor = "default" | "primary" | "secondary" | "success" | "warning" | "danger";

/**
 * Direction of the tab list: a row above the panel with `horizontal`, or a column
 * next to it with `vertical`. It also decides which arrow keys move between tabs.
 */
export type TabsOrientation = "horizontal" | "vertical";

export const VALID_VARIANTS: TabsVariant[] = ["underlined", "solid", "bordered", "light"];

export const VALID_SIZES: TabsSize[] = ["sm", "md", "lg"];

export const VALID_COLORS: TabsColor[] = [
  "default",
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
];

export const VALID_ORIENTATIONS: TabsOrientation[] = ["horizontal", "vertical"];

/** Props for the Tabs component. */
export interface TabsProps {
  /** A `TabList` with its `Tab` elements, and one `TabPanel` for each tab. */
  children: ReactNode;

  /**
   * Key of the selected tab, when you control the selection. It only changes when
   * you change it: update it from `onSelectionChange`. With a key that no tab has,
   * there is no selected tab and no visible panel.
   */
  selectedKey?: string;

  /**
   * Key of the tab selected at the start, when the Tabs manages its own selection.
   * Without it, the first available tab is selected as soon as the Tabs is in the
   * browser. Pass it if you render on the server: otherwise, the HTML has no
   * selected tab and no visible panel until React hydrates it.
   */
  defaultSelectedKey?: string;

  /**
   * Called once with the key of the tab that the user chooses, with the mouse or
   * with the keyboard. It is not called for the selected tab or a disabled one, nor
   * for the selection that the Tabs starts with.
   */
  onSelectionChange?: (key: string) => void;

  /**
   * Look of the tab list and of its selected tab.
   * @default "underlined"
   */
  variant?: TabsVariant;

  /**
   * Height and text size of the tabs.
   * @default "md"
   */
  size?: TabsSize;

  /**
   * Color of the selected tab.
   * @default "primary"
   */
  color?: TabsColor;

  /**
   * Direction of the tab list. The left and right arrow keys move along horizontal
   * tabs, and the up and down ones along vertical tabs.
   * @default "horizontal"
   */
  orientation?: TabsOrientation;

  /** Extra CSS class for the root element. */
  className?: string;

  /**
   * `data-testid` of the root element. The list gets `{testId}-list`, and each tab
   * and each panel `{testId}-tab` and `{testId}-panel` unless they have their own.
   * Pass your own when there are several Tabs on the page.
   * @default "ui-tabs"
   */
  testId?: string;
}

/** Props for the TabList component. */
export interface TabListProps {
  /**
   * The `Tab` elements. They may be conditional, or come from your own components:
   * the keyboard follows the order in which they are shown.
   */
  children: ReactNode;

  /** Name of the tab list for screen readers. Use it when no visible text names the list. */
  "aria-label"?: string;

  /** Id of the element that names the tab list, such as a heading. */
  "aria-labelledby"?: string;

  /** Extra CSS class for the tab list. */
  className?: string;
}

/** Props for the Tab component. */
export interface TabProps {
  /**
   * Key that links the tab to the `TabPanel` with the same `tabKey`. It must be
   * unique within its Tabs, and exactly one tab and one panel must share it.
   */
  tabKey: string;

  /** Label of the tab. It also names its panel. */
  children: ReactNode;

  /**
   * Dims the tab and keeps the user from choosing it. You can still select it
   * yourself, with `selectedKey` or `defaultSelectedKey`.
   * @default false
   */
  isDisabled?: boolean;

  /** Extra CSS class for the tab. */
  className?: string;

  /**
   * `data-testid` of the tab. Pass your own to tell the tabs apart.
   * @default "{testId of the Tabs}-tab"
   */
  testId?: string;
}

/** Props for the TabPanel component. */
export interface TabPanelProps {
  /**
   * Key that links the panel to the `Tab` with the same `tabKey`. It must be unique
   * within its Tabs, and exactly one tab and one panel must share it.
   */
  tabKey: string;

  /** Content of the panel. It stays mounted, and keeps its state, while it is hidden. */
  children: ReactNode;

  /** Extra CSS class for the panel. */
  className?: string;

  /**
   * `data-testid` of the panel. Pass your own to tell the panels apart.
   * @default "{testId of the Tabs}-panel"
   */
  testId?: string;
}
