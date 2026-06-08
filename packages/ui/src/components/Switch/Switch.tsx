import { useState, useId } from "react";
import type { SwitchProps } from "./types";
import { SwitchContext } from "./SwitchContext";
import { SwitchControl } from "./SwitchControl";
import { SwitchThumb } from "./SwitchThumb";
import { SwitchContent } from "./SwitchContent";
import "./Switch.css";

/**
 * Accessible toggle switch (uncontrolled MVP).
 *
 * @example
 * ```tsx
 * <Switch defaultSelected>
 *   <Switch.Control><Switch.Thumb /></Switch.Control>
 *   <Switch.Content><Label>Enable notifications</Label></Switch.Content>
 * </Switch>
 * ```
 */
function SwitchRoot({
  defaultSelected = false,
  isDisabled = false,
  testId,
  children,
  className,
  size,
  labelPlacement,
  'aria-label': ariaLabel,
}: SwitchProps) {
  const [isChecked, setIsChecked] = useState<boolean>(defaultSelected);
  const uid = useId();
  // React's useId() generates ids with colons (":r0:") which are invalid in HTML id attributes
  const switchId = `switch-${uid.replace(/:/g, "")}`;

  const toggleChecked = () => {
    if (!isDisabled) {
      setIsChecked((prev) => !prev);
    }
  };

  const rootClasses = [
    "ui-switch",
    isChecked && "ui-switch--checked",
    isDisabled && "ui-switch--disabled",
    size === "small" && "ui-switch--small",
    size === "large" && "ui-switch--large",
    labelPlacement === "left" && "ui-switch--label-left",
    labelPlacement === "top" && "ui-switch--label-top",
    labelPlacement === "bottom" && "ui-switch--label-bottom",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <SwitchContext.Provider value={{ isChecked, isDisabled, switchId, toggleChecked, ariaLabel }}>
      <div className={rootClasses} data-testid={testId ?? "ui-switch"}>
        {children}
      </div>
    </SwitchContext.Provider>
  );
}

SwitchRoot.displayName = "Switch";

/**
 * Compound Switch component with dot notation subcomponents.
 * - `Switch.Control` — interactive `<button role="switch">`
 * - `Switch.Thumb`   — sliding visual indicator
 * - `Switch.Content` — label container (aria-labelledby target)
 */
export const Switch = Object.assign(SwitchRoot, {
  Control: SwitchControl,
  Thumb: SwitchThumb,
  Content: SwitchContent,
});
