"use client";

import type { DropdownItemProps } from "./types";
import { VALID_ITEM_COLORS } from "./types";
import { useDropdownContext } from "./DropdownContext";
import { resolveOption } from "../../utils/resolveOption";

/** An action of the menu. */
export function DropdownItem({
  children,
  startIcon,
  color = "default",
  isDisabled = false,
  onAction,
  className,
  testId,
}: DropdownItemProps) {
  const { testId: dropdownTestId, close, focusTrigger } = useDropdownContext();
  const safeColor = resolveOption("Dropdown.Item color", color, VALID_ITEM_COLORS, "default");

  const itemClass = [
    "ui-dropdown__item",
    `ui-dropdown__item--${safeColor}`,
    isDisabled && "ui-dropdown__item--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // The action goes last, so what it does with the focus prevails. And a Modal that it
  // opens finds the focus on the trigger, where it will return it when it closes.
  const handleClick = () => {
    if (isDisabled) return;
    focusTrigger();
    close();
    onAction?.();
  };

  return (
    // A div and not a button, which would add its own click to the keys that the panel handles.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus -- the panel turns Enter and Space into a click, and only a disabled item cannot get the focus
    <div
      role="menuitem"
      tabIndex={isDisabled ? undefined : -1}
      aria-disabled={isDisabled || undefined}
      className={itemClass}
      data-testid={testId ?? `${dropdownTestId}-item`}
      onClick={handleClick}
    >
      {startIcon && (
        <span className="ui-dropdown__item-icon" aria-hidden="true">
          {startIcon}
        </span>
      )}
      <span className="ui-dropdown__item-label">{children}</span>
    </div>
  );
}

DropdownItem.displayName = "Dropdown.Item";
