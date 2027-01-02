import { createContext, useContext, type RefObject } from "react";
import type { TabsColor, TabsOrientation, TabsSize, TabsVariant } from "./types";

export interface TabsContextValue {
  /** Prefix of the ids that link each tab to its panel. It is different in each Tabs. */
  baseId: string;
  listRef: RefObject<HTMLDivElement>;
  /** `undefined` while no tab has been selected yet. */
  selectedKey: string | undefined;
  /** Key of the only tab that the Tab key reaches. */
  tabStopKey: string | undefined;
  variant: TabsVariant;
  size: TabsSize;
  color: TabsColor;
  orientation: TabsOrientation;
  testId: string;
  /** The only way for the user to select a tab. It notifies the change, if there is one. */
  select: (key: string) => void;
  /** Each tab calls it when it appears, disappears or changes in what the tab stop depends on. */
  handleTabChange: () => void;
}

export const TabsContext = createContext<TabsContextValue | null>(null);

export function useTabsContext(): TabsContextValue {
  const context = useContext(TabsContext);
  if (!context) throw new Error("TabList, Tab and TabPanel must be used within <Tabs>");
  return context;
}
