"use client";

import type { ModalHeaderProps } from "./types";

/** Header section of the Modal dialog. */
export function ModalHeader({ children, className }: ModalHeaderProps) {
  const cls = ["ui-modal__header", className].filter(Boolean).join(" ");
  return <div className={cls}>{children}</div>;
}

ModalHeader.displayName = "ModalHeader";
