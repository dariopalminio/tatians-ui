import { createContext, useContext } from "react";
import type { DropdownPlacement } from "./types";

export interface DropdownContextValue {
  /** Id of the trigger that opened the menu, which also names it. `null` while it is closed. */
  openerId: string | null;
  placement: DropdownPlacement;
  testId: string;
  open: (triggerId: string) => void;
  /** Closes the menu. It does not move the focus: each way of closing decides where it goes. */
  close: () => void;
  focusTrigger: (options?: FocusOptions) => void;
}

export const DropdownContext = createContext<DropdownContextValue | null>(null);

export function useDropdownContext(): DropdownContextValue {
  const context = useContext(DropdownContext);
  if (!context) throw new Error("Dropdown sub-components must be used within <Dropdown>");
  return context;
}
