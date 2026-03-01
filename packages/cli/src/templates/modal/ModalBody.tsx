"use client";

import type { ModalBodyProps } from "./types";

/** Body section of the Modal dialog. */
export function ModalBody({ children, className }: ModalBodyProps) {
  const cls = ["ui-modal__body", className].filter(Boolean).join(" ");
  return <div className={cls}>{children}</div>;
}

ModalBody.displayName = "ModalBody";
