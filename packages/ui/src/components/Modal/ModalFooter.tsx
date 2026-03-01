"use client";

import type { ModalFooterProps } from "./types";

/** Footer section of the Modal dialog. */
export function ModalFooter({ children, className }: ModalFooterProps) {
  const cls = ["ui-modal__footer", className].filter(Boolean).join(" ");
  return <div className={cls}>{children}</div>;
}

ModalFooter.displayName = "ModalFooter";
