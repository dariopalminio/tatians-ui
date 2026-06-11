"use client";
import "./Switch.css";
import type { SwitchGroupProps } from "./types";

/**
 * Layout container that arranges Switch components in a row (horizontal) or column (vertical).
 *
 * @example Horizontal group
 * ```tsx
 * <Switch.Group orientation="horizontal">
 *   <Switch>...</Switch>
 *   <Switch>...</Switch>
 * </Switch.Group>
 * ```
 *
 * @example Vertical group (default)
 * ```tsx
 * <Switch.Group>
 *   <Switch>...</Switch>
 *   <Switch>...</Switch>
 * </Switch.Group>
 * ```
 */
export function SwitchGroup({ orientation = 'vertical', children, className, testId }: SwitchGroupProps) {
  const rootClasses = [
    'ui-switch-group',
    orientation === 'horizontal' && 'ui-switch-group--horizontal',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={rootClasses} data-testid={testId ?? 'ui-switch-group'}>
      {children}
    </div>
  );
}

SwitchGroup.displayName = "SwitchGroup";
