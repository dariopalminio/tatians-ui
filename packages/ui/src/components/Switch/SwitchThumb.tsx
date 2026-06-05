import type { SwitchThumbProps } from "./types";

/** Visual sliding indicator inside Switch.Control. */
export function SwitchThumb({ className }: SwitchThumbProps) {
  const classes = ["ui-switch__thumb", className].filter(Boolean).join(" ");
  return <span className={classes} aria-hidden="true" />;
}

SwitchThumb.displayName = "SwitchThumb";
