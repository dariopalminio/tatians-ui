import { createContext, useContext } from "react";
import type { ProgressBarContextValue } from "./types";

export const ProgressBarContext = createContext<ProgressBarContextValue | null>(null);

/**
 * Reads the ProgressBar composition context.
 * Throws when a sub-component is rendered outside a `<ProgressBar>` root.
 */
export function useProgressBarContext(): ProgressBarContextValue {
  const ctx = useContext(ProgressBarContext);
  if (!ctx) {
    throw new Error(
      "[ProgressBar] useProgressBarContext must be used within a <ProgressBar> component."
    );
  }
  return ctx;
}
