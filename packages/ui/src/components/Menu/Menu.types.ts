import type { ReactNode } from "react";

export type MenuMode = "inline";

export type MenuItemType = "item" | "group" | "divider";

export interface MenuItem {
  key: string;
  label: string;
  href?: string;
  startContent?: ReactNode;
  endContent?: ReactNode;
  disabled?: boolean;
  type?: MenuItemType;
  children?: MenuItem[];
}

export type MenuSource = "mouse" | "keyboard" | "programmatic";

export interface MenuInfo {
  key: string;
  keyPath: string[];
  href?: string;
  source: MenuSource;
  selectedKeysSnapshot: string[];
  openKeysSnapshot: string[];
}

export interface MenuProps {
  items: MenuItem[];
  mode?: MenuMode;
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  openKeys?: string[];
  defaultOpenKeys?: string[];
  onSelect?: (info: MenuInfo) => void;
  onOpenChange?: (openKeys: string[]) => void;
  collapsed?: boolean;
  className?: string;
  testId?: string;
  "aria-label"?: string;
}

export interface NormalizedMenuItem extends Omit<MenuItem, "children" | "type"> {
  type: MenuItemType;
  children?: NormalizedMenuItem[];
}
