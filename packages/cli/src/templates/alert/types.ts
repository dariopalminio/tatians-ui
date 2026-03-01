import type { ReactNode } from "react";

export type AlertColor =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger";

export type AlertVariant = "solid" | "bordered" | "flat" | "faded";

export type AlertRadius = "none" | "sm" | "md" | "lg" | "full";

/** Slot names exposed by Alert for customization. */
export type AlertSlotName =
  | "base"
  | "title"
  | "description"
  | "mainWrapper"
  | "closeButton"
  | "iconWrapper"
  | "alertIcon";

/** ReactNode overrides for each Alert slot. */
export interface AlertSlots {
  base?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  mainWrapper?: ReactNode;
  closeButton?: ReactNode;
  iconWrapper?: ReactNode;
  alertIcon?: ReactNode;
}

export interface AlertProps {
  /** Color variant. Defaults to "default". */
  color?: AlertColor;
  /** Visual style variant. Defaults to "flat". */
  variant?: AlertVariant;
  /** Border radius. Defaults to "md". */
  radius?: AlertRadius;
  /** Alert title text. */
  title?: string;
  /** Alert description text. */
  description?: string;
  /** Controls visibility. When false the component is removed from the DOM. Defaults to true. */
  isVisible?: boolean;
  /** Called when visibility changes (e.g. user closes the alert). */
  onVisibleChange?: (visible: boolean) => void;
  /** Additional callback fired when the alert is closed. */
  onClose?: () => void;
  /** Extra CSS class names mapped per slot name. */
  customStyles?: Partial<Record<AlertSlotName, string>>;
  /** ReactNode overrides per slot. */
  slots?: AlertSlots;
  /** Whether to show the close button. Defaults to true. */
  closeable?: boolean;
  /** data-testid attribute. Defaults to "ui-alert". */
  testId?: string;
  /** Extra CSS class for the root element. */
  className?: string;
}

export const VALID_COLORS: AlertColor[] = [
  "default",
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
];

export const VALID_VARIANTS: AlertVariant[] = [
  "solid",
  "bordered",
  "flat",
  "faded",
];

export const VALID_RADII: AlertRadius[] = ["none", "sm", "md", "lg", "full"];
