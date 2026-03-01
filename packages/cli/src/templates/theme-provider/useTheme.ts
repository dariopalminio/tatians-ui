import { useContext } from "react";
import { ThemeContext } from "./ThemeProvider";
import type { UseThemeReturn } from "./types";

/**
 * Access the current theme and controls to change it.
 *
 * Must be called within a `<ThemeProvider>`.
 *
 * @example
 * ```tsx
 * const { theme, setTheme, toggleTheme } = useTheme();
 * ```
 *
 * @throws Error if used outside of a ThemeProvider.
 */
export function useTheme(): UseThemeReturn {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used within a <ThemeProvider>. " +
        "Wrap your application root with <ThemeProvider> to provide theme context.",
    );
  }

  return context;
}
