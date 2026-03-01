import type { ReactNode } from "react";

export type ModalSize =
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl"
  | "full";

export type ModalPlacement =
  | "auto"
  | "top"
  | "bottom"
  | "center"
  | "top-center"
  | "bottom-center";

export type ModalScrollBehavior = "inside" | "outside";

export type ModalBackdrop = "transparent" | "opaque" | "blur";

export interface ModalProps {
  /** Controlled open state. */
  isOpen: boolean;
  /** Callback fired when the open state should change. */
  onOpenChange: (open: boolean) => void;
  /** Whether clicking the backdrop dismisses the modal. Defaults to true. */
  isDismissable?: boolean;
  /** Whether pressing Escape is disabled. Defaults to false. */
  isKeyboardDismissDisabled?: boolean;
  /** Size of the modal dialog. Defaults to "md". */
  size?: ModalSize;
  /** Placement of the modal. Defaults to "auto". */
  placement?: ModalPlacement;
  /** Whether content scrolls inside or outside the dialog. Defaults to "outside". */
  scrollBehavior?: ModalScrollBehavior;
  /** Backdrop visual variant. Defaults to "opaque". */
  backdrop?: ModalBackdrop;
  /** data-testid for the root wrapper. Defaults to "ui-modal". */
  testId?: string;
  children: ReactNode;
}

export interface ModalContentProps {
  /** Render prop receiving onClose callback. */
  children: (onClose: () => void) => ReactNode;
  /** Additional CSS class for the dialog element. */
  className?: string;
}

export interface ModalHeaderProps {
  children: ReactNode;
  className?: string;
}

export interface ModalBodyProps {
  children: ReactNode;
  className?: string;
}

export interface ModalFooterProps {
  children: ReactNode;
  className?: string;
}

export const VALID_SIZES: ModalSize[] = [
  "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "full",
];

export const VALID_PLACEMENTS: ModalPlacement[] = [
  "auto", "top", "bottom", "center", "top-center", "bottom-center",
];

export const VALID_SCROLL_BEHAVIORS: ModalScrollBehavior[] = ["inside", "outside"];

export const VALID_BACKDROPS: ModalBackdrop[] = ["transparent", "opaque", "blur"];
