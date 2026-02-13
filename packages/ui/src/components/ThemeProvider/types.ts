import type { ReactNode } from "react";

/** Resolved visual theme applied to the UI */
export type Theme = "light" | "dark";

/** User-facing theme option (includes 'system' for auto-detection) */
export type ThemeMode = "light" | "dark" | "system";

/** Props for the ThemeProvider component */
export interface ThemeProviderProps {
  /**
   * Initial theme for uncontrolled mode.
   * 'system' resolves to 'light' or 'dark' based on OS preference.
   * @default 'system'
   */
  defaultTheme?: ThemeMode;

  /**
   * Controlled theme value. When provided, overrides defaultTheme
   * and internal state. The consumer manages the theme externally.
   */
  theme?: Theme;

  /** Callback fired when the resolved theme changes. */
  onThemeChange?: (theme: Theme) => void;

  /**
   * Whether to persist the user's theme preference to localStorage.
   * @default true
   */
  enablePersistence?: boolean;

  /** Application content. */
  children: ReactNode;
}

/** Return type of the useTheme hook */
export interface UseThemeReturn {
  /** Currently resolved theme ('light' or 'dark'). */
  theme: Theme;

  /** Set a specific theme. */
  setTheme: (theme: Theme) => void;

  /** Toggle between light and dark. */
  toggleTheme: () => void;
}
