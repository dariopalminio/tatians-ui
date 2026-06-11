/** Internal context shared by Switch compound components. Not exported publicly. */
export interface SwitchContextValue {
  isChecked: boolean;
  isDisabled: boolean;
  switchId: string;
  toggleChecked: () => void;
  /** Forwarded desde SwitchProps['aria-label'] para uso en SwitchControl. */
  ariaLabel?: string;
  /** ID del elemento de descripción, si description está presente. */
  descriptionId?: string;
}

/** Props for the root Switch compound component. */
export interface SwitchProps {
  // ── Base props ──────────────────────────────────────────────────────────
  /** Initial checked state (uncontrolled). @default false */
  defaultSelected?: boolean;
  /** Disables interaction and applies muted styles. */
  isDisabled?: boolean;
  /** data-testid for E2E selectors. @default "ui-switch" */
  testId?: string;
  children?: React.ReactNode;
  className?: string;
  // ── FEAT-027: size, label placement & accessible name ───────────────────
  /** Visual size of the switch track and thumb. @default 'medium' */
  size?: 'small' | 'medium' | 'large';
  /** Position of Switch.Content relative to the control. @default 'right' */
  labelPlacement?: 'right' | 'left' | 'top' | 'bottom';
  /** Accessible name when no visible Switch.Content is rendered. */
  'aria-label'?: string;
  // ── FEAT-028: controlled mode & description ─────────────────────────────────
  /** Controlled checked state; when set, parent owns the state. */
  isSelected?: boolean;
  /** Called with the new value when the user toggles. Required in controlled mode. */
  onChange?: (checked: boolean) => void;
  /** Secondary text rendered below the switch; linked via aria-describedby. */
  description?: string;
}

/** Props for Switch.Control — the interactive button track. */
export interface SwitchControlProps {
  /** Should contain Switch.Thumb. */
  children?: React.ReactNode;
  className?: string;
}

/** Props for Switch.Thumb — the sliding visual indicator. */
export interface SwitchThumbProps {
  /** Optional React node rendered centered inside the thumb circle. Purely decorative. */
  thumbIcon?: React.ReactNode;
  className?: string;
}

/** Props for Switch.Group — layout container that arranges switches in a row or column. */
export interface SwitchGroupProps {
  /** Layout direction. @default 'vertical' */
  orientation?: 'horizontal' | 'vertical';
  children: React.ReactNode;
  className?: string;
  /** data-testid for E2E selectors. @default 'ui-switch-group' */
  testId?: string;
}

/** Props for Switch.Content — the label container associated via aria-labelledby. */
export interface SwitchContentProps {
  children?: React.ReactNode;
  className?: string;
}
