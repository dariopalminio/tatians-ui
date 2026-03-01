import { createContext, useContext } from "react";
import type { ModalSize, ModalScrollBehavior } from "./types";

export interface ModalContextValue {
  onClose: () => void;
  size: ModalSize;
  scrollBehavior: ModalScrollBehavior;
}

export const ModalContext = createContext<ModalContextValue | null>(null);

export function useModalContext(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModalContext must be used inside a <Modal>");
  }
  return ctx;
}
