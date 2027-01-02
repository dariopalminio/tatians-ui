"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import type { DropdownProps } from "./types";
import { VALID_PLACEMENTS } from "./types";
import { DropdownContext } from "./DropdownContext";
import { DropdownItem } from "./DropdownItem";
import { DropdownMenu } from "./DropdownMenu";
import { DropdownTrigger } from "./DropdownTrigger";
import { resolveOption } from "../../utils/resolveOption";
import "./Dropdown.css";

/** The trigger is the consumer's own button, so it is found by what the Dropdown adds to it. */
const TRIGGER_SELECTOR = '[aria-haspopup="menu"]';

/**
 * Pressing the mouse inside an open menu must not move the focus: after a click on a
 * disabled item, the keyboard has to keep working.
 */
function keepFocus(event: ReactMouseEvent) {
  event.preventDefault();
}

/**
 * Menu of actions that a button opens and closes: the overflow actions of a
 * navbar, of a table row or of a list.
 *
 * It manages its own state. You provide the button, the items and their actions.
 *
 * - **A container with `overflow` clips the panel**, for example a table with its
 *   own scroll or a `Modal` with `scrollBehavior="inside"`. Another `placement`
 *   may help.
 * - **If an action removes the trigger**, for example by deleting its own row,
 *   move the focus yourself: only you know where it should go.
 *
 * @example
 * ```tsx
 * <Dropdown placement="bottom-end" testId="users-row-actions">
 *   <Dropdown.Trigger>
 *     <Button>Actions</Button>
 *   </Dropdown.Trigger>
 *   <Dropdown.Menu>
 *     <Dropdown.Item startIcon={<EditIcon size={16} />} onAction={edit}>
 *       Edit
 *     </Dropdown.Item>
 *     <Dropdown.Item isDisabled>Duplicate</Dropdown.Item>
 *     <Dropdown.Item color="danger" onAction={remove}>
 *       Delete
 *     </Dropdown.Item>
 *   </Dropdown.Menu>
 * </Dropdown>
 * ```
 */
export function Dropdown({
  children,
  placement = "bottom-start",
  className,
  testId = "ui-dropdown",
}: DropdownProps) {
  const safePlacement = resolveOption(
    "Dropdown placement",
    placement,
    VALID_PLACEMENTS,
    "bottom-start"
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const [openerId, setOpenerId] = useState<string | null>(null);
  const isOpen = openerId !== null;

  const close = useCallback(() => setOpenerId(null), []);
  const focusTrigger = useCallback((options?: FocusOptions) => {
    rootRef.current?.querySelector<HTMLElement>(TRIGGER_SELECTOR)?.focus(options);
  }, []);

  // A click outside closes the menu. It is captured because a Modal stops its propagation.
  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (event: MouseEvent) => {
      const root = rootRef.current;
      if (!root || root.contains(event.target as Node)) return;
      const focused = document.activeElement;
      const hasFocusMoved = focused && focused !== document.body && !root.contains(focused);
      if (!hasFocusMoved) focusTrigger({ preventScroll: true });
      close();
    };
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [isOpen, close, focusTrigger]);

  const context = useMemo(
    () => ({ openerId, placement: safePlacement, testId, open: setOpenerId, close, focusTrigger }),
    [openerId, safePlacement, testId, close, focusTrigger]
  );

  return (
    <DropdownContext.Provider value={context}>
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions -- it only keeps the focus in place, it is not an action */}
      <div
        ref={rootRef}
        className={["ui-dropdown", className].filter(Boolean).join(" ")}
        data-testid={testId}
        onMouseDown={isOpen ? keepFocus : undefined}
      >
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

Dropdown.displayName = "Dropdown";
Dropdown.Trigger = DropdownTrigger;
Dropdown.Menu = DropdownMenu;
Dropdown.Item = DropdownItem;
