import type { SwitchThumbProps } from "./types";

/** Visual sliding indicator inside Switch.Control. */
export function SwitchThumb({ thumbIcon, className }: SwitchThumbProps) {
  const classes = ["ui-switch__thumb", className].filter(Boolean).join(" ");

  if (thumbIcon !== undefined) {
    return (
      <span className={classes} aria-hidden="true">
        <span className="ui-switch__thumb-icon" aria-hidden="true">
          {thumbIcon}
        </span>
      </span>
    );
  }

  return <span className={classes} aria-hidden="true" />;
}

SwitchThumb.displayName = "SwitchThumb";
