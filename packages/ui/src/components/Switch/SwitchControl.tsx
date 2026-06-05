import { useSwitchContext } from "./SwitchContext";
import type { SwitchControlProps } from "./types";

/** Interactive button track. Renders role="switch" with ARIA attributes from context. */
export function SwitchControl({ children, className }: SwitchControlProps) {
  const { isChecked, isDisabled, switchId, toggleChecked } = useSwitchContext();
  const classes = ["ui-switch__control", className].filter(Boolean).join(" ");

  return (
    <button
      type="button"
      role="switch"
      className={classes}
      aria-checked={isChecked}
      aria-labelledby={`${switchId}-content`}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : 0}
      disabled={isDisabled}
      onClick={toggleChecked}
    >
      {children}
    </button>
  );
}

SwitchControl.displayName = "SwitchControl";
