"use client";

import { useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";
import type { DropdownMenuProps } from "./types";
import { useDropdownContext } from "./DropdownContext";
import { findMatch } from "./typeahead";

/**
 * The items are read from the DOM, so their order is always the visible one, also when
 * they are conditional or come from components of the consumer.
 */
const AVAILABLE_ITEMS_SELECTOR = '[role="menuitem"]:not([aria-disabled="true"])';

function availableItemsOf(panel: HTMLElement): HTMLElement[] {
  return Array.from(panel.querySelectorAll<HTMLElement>(AVAILABLE_ITEMS_SELECTOR));
}

/** Text of the item, without its icon. */
function labelOf(item: HTMLElement): string {
  return item.querySelector(".ui-dropdown__item-label")?.textContent ?? "";
}

/** Milliseconds without typing after which the next letter starts a new search. */
const SEARCH_PAUSE = 1000;

/** Whether the key types a character, as opposed to a shortcut or to a key such as Shift. */
function isCharacter({ key, ctrlKey, altKey, metaKey }: KeyboardEvent): boolean {
  return [...key].length === 1 && !ctrlKey && !altKey && !metaKey;
}

/** Panel with the items. It only exists while the menu is open. */
export function DropdownMenu(props: DropdownMenuProps) {
  const { openerId } = useDropdownContext();
  return openerId === null ? null : <DropdownPanel {...props} openerId={openerId} />;
}

DropdownMenu.displayName = "Dropdown.Menu";

/** The open menu. It is mounted each time, so the initial focus and the search start again. */
function DropdownPanel({
  children,
  className,
  openerId,
}: DropdownMenuProps & { openerId: string }) {
  const { placement, testId, close, focusTrigger } = useDropdownContext();
  const panelRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef({ text: "", time: 0 });

  // Initial focus. Without an available item it goes to the panel, so that the keyboard works.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const [target = panel] = availableItemsOf(panel);
    target.focus();
  }, []);

  /** Text typed so far. It needs no timer: a late letter starts again. */
  const addToSearch = (letter: string): string => {
    const now = Date.now();
    const isLate = now - searchRef.current.time >= SEARCH_PAUSE;
    searchRef.current = { text: isLate ? letter : searchRef.current.text + letter, time: now };
    return searchRef.current.text;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = availableItemsOf(event.currentTarget);
    const current = items.indexOf(event.target as HTMLElement); // -1 if the panel has the focus
    const last = items.length - 1;
    const moveTo = (index: number) => {
      event.preventDefault();
      items[index]?.focus();
    };

    switch (event.key) {
      case "ArrowDown":
        moveTo(current < last ? current + 1 : 0);
        break;
      case "ArrowUp":
        moveTo(current > 0 ? current - 1 : last);
        break;
      case "Home":
        moveTo(0);
        break;
      case "End":
        moveTo(last);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        // While the key that opened the menu is held down, it must not run the first item
        if (!event.repeat) (event.target as HTMLElement).click();
        break;
      case "Escape":
        // A dialog around the Dropdown must not close with the same key press
        event.preventDefault();
        event.stopPropagation();
        focusTrigger();
        close();
        break;
      case "Tab":
        // The focus trap of a Modal acts before, and may have already moved the focus
        if (!event.defaultPrevented) {
          focusTrigger();
          // The browser moves on from the trigger, which is where Shift+Tab has to stay
          if (event.shiftKey) event.preventDefault();
        }
        close();
        break;
      default:
        if (isCharacter(event)) moveTo(findMatch(items.map(labelOf), current, addToSearch(event.key)));
    }
  };

  return (
    <div
      ref={panelRef}
      role="menu"
      aria-labelledby={openerId}
      tabIndex={-1}
      className={["ui-dropdown__menu", `ui-dropdown__menu--${placement}`, className]
        .filter(Boolean)
        .join(" ")}
      data-testid={`${testId}-menu`}
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  );
}
