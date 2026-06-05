/** Internal context shared by Switch compound components. Not exported publicly. */
export interface SwitchContextValue {
  isChecked: boolean;
  isDisabled: boolean;
  switchId: string;
  toggleChecked: () => void;
}

/** Props for the root Switch compound component. */
export interface SwitchProps {
  /** Initial checked state (uncontrolled). @default false */
  defaultSelected?: boolean;
  /** Disables interaction and applies muted styles. */
  isDisabled?: boolean;
  /** data-testid for E2E selectors. @default "ui-switch" */
  testId?: string;
  children?: React.ReactNode;
  className?: string;
}

/** Props for Switch.Control — the interactive button track. */
export interface SwitchControlProps {
  /** Should contain Switch.Thumb. */
  children?: React.ReactNode;
  className?: string;
}

/** Props for Switch.Thumb — the sliding visual indicator. */
export interface SwitchThumbProps {
  className?: string;
}

/** Props for Switch.Content — the label container associated via aria-labelledby. */
export interface SwitchContentProps {
  children?: React.ReactNode;
  className?: string;
}
