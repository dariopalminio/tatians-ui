"use client";

import React from "react";
import "./ButtonGroup.css";
import { Button, type ButtonProps } from "../Button/Button";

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
   * @default "button-group"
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
 *   <Button isIconOnly aria-label="Bold"><BoldIcon /></Button>
 *   <Button isIconOnly aria-label="Italic"><ItalicIcon /></Button>
 *   <Button isIconOnly aria-label="Underline"><UnderlineIcon /></Button>
 * </ButtonGroup>
 * ```
 */
export function ButtonGroup({
  children,
  isDisabled = false,
  className = "",
  testId,
}: ButtonGroupProps) {
  // Return null if no children provided
  if (!children) {
    return null;
  }

  // Clone Button children to inject isDisabled prop
  const enhancedChildren = React.Children.map(children, (child) => {
    // Only process valid React elements
    if (!React.isValidElement(child)) {
      return child;
    }

    // Check if child is a Button component
    // We use type comparison with the imported Button component
    if (child.type === Button) {
      // Clone the Button and inject isDisabled (OR logic: child.props.isDisabled || isDisabled)
      const button = child as React.ReactElement<ButtonProps>;
      return React.cloneElement(button, {
        isDisabled: button.props.isDisabled || isDisabled,
      });
    }

    // Return non-Button children unchanged
    return child;
  });

  const classNames = ["ui-button-group", className].filter(Boolean).join(" ");
  const defaultTestId = "button-group";

  return (
    <div className={classNames} data-testid={testId || defaultTestId}>
      {enhancedChildren}
    </div>
  );
}
