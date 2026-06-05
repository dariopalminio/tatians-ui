import { createContext, useContext } from "react";
import type { SwitchContextValue } from "./types";

export const SwitchContext = createContext<SwitchContextValue | null>(null);

export function useSwitchContext(): SwitchContextValue {
  const ctx = useContext(SwitchContext);
  if (!ctx) {
    throw new Error("[Switch] useSwitchContext must be used within a <Switch> component.");
  }
  return ctx;
}
