import { useState, useId } from "react";
import type { SwitchProps } from "./types";
import { SwitchContext } from "./SwitchContext";
import { SwitchControl } from "./SwitchControl";
import { SwitchThumb } from "./SwitchThumb";
import { SwitchContent } from "./SwitchContent";
import { SwitchGroup } from "./SwitchGroup";
import "./Switch.css";

/**
 * Accessible toggle switch supporting both uncontrolled and controlled modes.
 *
 * @example Uncontrolled
 * ```tsx
 * <Switch defaultSelected>
 *   <Switch.Control><Switch.Thumb /></Switch.Control>
 *   <Switch.Content><Label>Enable notifications</Label></Switch.Content>
 * </Switch>
 * ```
 *
 * @example Controlled (FEAT-028)
 * ```tsx
 * <Switch isSelected={value} onChange={setValue}>
 *   <Switch.Control><Switch.Thumb /></Switch.Control>
 *   <Switch.Content><Label>Two-factor authentication</Label></Switch.Content>
 * </Switch>
 * ```
 *
 * @example With description (FEAT-028)
 * ```tsx
 * <Switch description="Adds extra security to your account.">
 *   <Switch.Control><Switch.Thumb /></Switch.Control>
 *   <Switch.Content><Label>2FA</Label></Switch.Content>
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
  isSelected,
  onChange,
  description,
}: SwitchProps) {
  const [internalState, setInternalState] = useState<boolean>(defaultSelected);
  const uid = useId();
  // React's useId() generates ids with colons (":r0:") which are invalid in HTML id attributes
  const switchId = `switch-${uid.replace(/:/g, "")}`;

  const isControlled = isSelected !== undefined;
  const isChecked = isControlled ? isSelected : internalState;

  const toggleChecked = () => {
    if (isDisabled) return;
    if (isControlled) {
      onChange?.(!isSelected);
    } else {
      setInternalState((prev) => !prev);
    }
  };

  const descriptionId = description ? `${switchId}-description` : undefined;

  const rootClasses = [
    "ui-switch",
    isChecked && "ui-switch--checked",
    isDisabled && "ui-switch--disabled",
    size === "small" && "ui-switch--small",
    size === "large" && "ui-switch--large",
    labelPlacement === "left" && "ui-switch--label-left",
    labelPlacement === "top" && "ui-switch--label-top",
    labelPlacement === "bottom" && "ui-switch--label-bottom",
    description && "ui-switch--with-description",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <SwitchContext.Provider value={{ isChecked, isDisabled, switchId, toggleChecked, ariaLabel, descriptionId }}>
      <div className={rootClasses} data-testid={testId ?? "ui-switch"}>
        {children}
        {description && (
          <span id={descriptionId} className="ui-switch__description">
            {description}
          </span>
        )}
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
 * - `Switch.Group`   — layout container for multiple switches (FEAT-029)
 */
export const Switch = Object.assign(SwitchRoot, {
  Control: SwitchControl,
  Thumb: SwitchThumb,
  Content: SwitchContent,
  Group: SwitchGroup,
});
