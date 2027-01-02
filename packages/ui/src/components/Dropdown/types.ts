import type { ReactElement, ReactNode } from "react";

/**
 * Side of the trigger where the panel opens, and edge that both share: the left
 * one with `start` and the right one with `end`.
 */
export type DropdownPlacement = "bottom-start" | "bottom-end" | "top-start" | "top-end";

/** Colors of an item. Use `danger` for destructive actions, such as deleting. */
export type DropdownItemColor = "default" | "danger";

export const VALID_PLACEMENTS: DropdownPlacement[] = [
  "bottom-start",
  "bottom-end",
  "top-start",
  "top-end",
];

export const VALID_ITEM_COLORS: DropdownItemColor[] = ["default", "danger"];

/** Props for the Dropdown component. */
export interface DropdownProps {
  /** A `Dropdown.Trigger` followed by a `Dropdown.Menu`. */
  children: ReactNode;

  /**
   * Side of the trigger where the panel opens, and edge that they share. The
   * panel does not change side when it has no room.
   * @default "bottom-start"
   */
  placement?: DropdownPlacement;

  /** Extra CSS class for the root element. */
  className?: string;

  /**
   * `data-testid` of the root element. The panel gets `{testId}-menu`, and each
   * item `{testId}-item` unless it has its own. Pass your own when there are
   * several Dropdowns on the page.
   * @default "ui-dropdown"
   */
  testId?: string;
}

/** Props for Dropdown.Trigger. */
export interface DropdownTriggerProps {
  /**
   * The button that opens and closes the menu: a single `Button` or `<button>`.
   * Its text, or its `aria-label`, also names the menu.
   *
   * The Dropdown adds `id`, `type`, `onClick`, `onKeyDown` and the ARIA attributes
   * to it, so a component of your own must pass its props on to the `<button>`. The
   * `id`, the `type`, the `onClick` and the `onKeyDown` of the button are kept.
   */
  children: ReactElement;
}

/** Props for Dropdown.Menu. */
export interface DropdownMenuProps {
  /**
   * The `Dropdown.Item` elements. They may be conditional, or come from your own
   * components: the keyboard follows the order in which they are shown.
   */
  children: ReactNode;

  /** Extra CSS class for the panel. */
  className?: string;
}

/** Props for Dropdown.Item. */
export interface DropdownItemProps {
  /**
   * Label of the item. It is also its accessible name, and the text that typing
   * on the open menu looks for.
   */
  children: ReactNode;

  /** Decorative icon shown before the label. Screen readers do not get it. */
  startIcon?: ReactNode;

  /**
   * Color of the item.
   * @default "default"
   */
  color?: DropdownItemColor;

  /**
   * Dims the item and prevents its action. It never gets the focus.
   * @default false
   */
  isDisabled?: boolean;

  /**
   * Action of the item. It runs once, with the menu already closing and the focus
   * back on the trigger. If the action moves the focus, for example by opening a
   * `Modal`, the focus stays where the action leaves it.
   */
  onAction?: () => void;

  /** Extra CSS class for the item. */
  className?: string;

  /**
   * `data-testid` of the item. Pass your own to tell the items apart.
   * @default "{testId of the Dropdown}-item"
   */
  testId?: string;
}
