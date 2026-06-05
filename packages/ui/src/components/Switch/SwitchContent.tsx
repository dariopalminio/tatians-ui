import { useSwitchContext } from "./SwitchContext";
import type { SwitchContentProps } from "./types";

/** Label container. Its id is referenced by Switch.Control via aria-labelledby. */
export function SwitchContent({ children, className }: SwitchContentProps) {
  const { switchId } = useSwitchContext();
  const classes = ["ui-switch__content", className].filter(Boolean).join(" ");
  return (
    <span id={`${switchId}-content`} className={classes}>
      {children}
    </span>
  );
}

SwitchContent.displayName = "SwitchContent";
