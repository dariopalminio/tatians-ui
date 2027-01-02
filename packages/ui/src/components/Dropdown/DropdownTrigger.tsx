"use client";

import { Children, cloneElement, useId } from "react";
import type { ButtonHTMLAttributes, KeyboardEvent, MouseEvent } from "react";
import type { DropdownTriggerProps } from "./types";
import { useDropdownContext } from "./DropdownContext";

/** Props of the consumer's button that the Dropdown keeps or completes. */
type TriggerElementProps = Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "id" | "type" | "onClick" | "onKeyDown"
>;

/** The button that opens and closes the menu. It renders its child, without a wrapper. */
export function DropdownTrigger({ children }: DropdownTriggerProps) {
  const { openerId, open, close, focusTrigger } = useDropdownContext();
  const generatedId = useId();
  const button = Children.only(children);
  // A `Button` has no type by default, and inside a form it would submit it
  const {
    id = generatedId,
    type = "button",
    onClick,
    onKeyDown,
  }: TriggerElementProps = button.props;
  const isOpen = openerId !== null;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (!isOpen) {
      open(id);
      return;
    }
    focusTrigger();
    close();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    // While the key that ran an item is held down, its repeated presses reach the trigger,
    // which has got the focus back. They must not open the menu again
    if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  };

  return cloneElement(button, {
    id,
    type,
    "aria-haspopup": "menu",
    "aria-expanded": isOpen,
    onClick: handleClick,
    onKeyDown: handleKeyDown,
  });
}

DropdownTrigger.displayName = "Dropdown.Trigger";
