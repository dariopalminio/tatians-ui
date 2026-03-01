import type { CSSProperties, ElementType } from "react";

export type DividerOrientation = "horizontal" | "vertical";

export interface DividerProps {
  /** Direction of the divider line. Defaults to "horizontal". */
  orientation?: DividerOrientation;
  /** HTML element to render as the base. Defaults to "hr". */
  as?: ElementType;
  /** Additional CSS class names. */
  className?: string;
  /** Inline styles applied to the root element. */
  style?: CSSProperties;
  /** Test identifier for the root element. Defaults to "ui-divider". */
  testId?: string;
}
