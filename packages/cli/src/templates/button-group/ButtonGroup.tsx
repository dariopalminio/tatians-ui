"use client";

import React from "react";
import "./ButtonGroup.css";
import { Button } from "../button/Button";

/**
 * Props for the ButtonGroup component.
 */
export interface ButtonGroupProps {
  /**
   * Button components to group together.
   * Non-Button children will be rendered unchanged.
   */
  children?: React.ReactNode;

  /**
   * When true, all Button children will be disabled.
   * Individual Button isDisabled props are preserved (OR logic).
   * @default false
   */
  isDisabled?: boolean;

  /**
   * Additional CSS classes to apply to the group container.
   */
  className?: string;

  /**
   * Custom data-testid for E2E testing.
   * @default "ui-button-group"
   */
  testId?: string;
}

/**
 * A container component that groups multiple Button components together.
 *
 * Features:
 * - Horizontal alignment with no spacing (gap: 0)
 * - Vertical centering for buttons of different sizes
 * - Automatic isDisabled propagation to all Button children
 * - Returns null if no children provided
 *
 * @example
 * ```tsx
 * <ButtonGroup>
 *   <Button isIconOnly aria-label="Bold">B</Button>
 *   <Button isIconOnly aria-label="Italic">I</Button>
 * </ButtonGroup>
 * ```
 */
export function ButtonGroup({
  children,
  isDisabled = false,
  className = "",
  testId,
}: ButtonGroupProps) {
  if (!children) {
    return null;
  }

  const enhancedChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) {
      return child;
    }

    if (child.type === Button) {
      return React.cloneElement(child as React.ReactElement<any>, {
        isDisabled: (child.props as any).isDisabled || isDisabled,
      });
    }

    return child;
  });

  const classNames = ["ui-button-group", className].filter(Boolean).join(" ");
  const defaultTestId = `generated-ui-button-group-${isDisabled}`;

  return (
    <div className={classNames} data-testid={testId || defaultTestId}>
      {enhancedChildren}
    </div>
  );
}
