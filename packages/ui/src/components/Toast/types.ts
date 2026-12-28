import type { ReactNode } from "react";

/** Semantic variants of a Toast. Each one has its own color and default icon. */
export type ToastVariant = "success" | "error" | "warning" | "info" | "default";

export const VALID_VARIANTS: ToastVariant[] = ["success", "error", "warning", "info", "default"];

/** Props for the Toast component. */
export interface ToastProps {
  /**
   * Semantic variant: sets the color, the default icon and how the message is
   * announced (`error` interrupts the screen reader, the rest wait).
   * @default "default"
   */
  variant?: ToastVariant;

  /** Title of the message. An empty string is the same as omitting it. */
  title?: string;

  /** Description of the message. An empty string is the same as omitting it. */
  description?: string;

  /**
   * Replaces the default icon of the variant. Hide decorative icons from
   * assistive technology with `aria-hidden="true"`.
   */
  icon?: ReactNode;

  /**
   * Controls visibility. When it becomes `false`, the Toast plays its exit
   * animation and is removed from the DOM.
   * @default true
   */
  isVisible?: boolean;

  /**
   * Called when the Toast asks to be closed: the close button is activated or
   * `timeout` expires. The Toast never hides itself; set `isVisible` to `false`.
   */
  onClose?: () => void;

  /**
   * Visible time in milliseconds before `onClose` is called. It pauses while
   * the pointer is over the Toast or the focus is inside it. `0`, a negative
   * value or a non-finite value disables the automatic close.
   * @default 5000
   */
  timeout?: number;

  /** Extra CSS class for the root element. */
  className?: string;

  /**
   * `data-testid` of the root element; the close button gets `{testId}-close`.
   * Pass your own when several Toasts can be on screen, because the default is
   * the same for all Toasts of a variant.
   * @default "ui-toast-{variant}"
   */
  testId?: string;
}
