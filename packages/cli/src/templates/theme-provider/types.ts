import type { ReactNode } from "react";

/** Resolved visual theme applied to the UI */
export type Theme = "light" | "dark";

/** User-facing theme option (includes 'system' for auto-detection) */
export type ThemeMode = "light" | "dark" | "system";

/**
 * Contract for all semantic color variants available in the design system.
 * All fields reference CSS custom properties for runtime theming.
 */
export interface ThemeColors {
  /** Neutral/fallback color for default states */
  default: string;
  /** Primary brand color */
  primary: string;
  /** Secondary/accent color */
  secondary: string;
  /** Success/confirmation indicator (green) */
  success: string;
  /** Warning/caution indicator (amber) */
  warning: string;
  /** Danger/error indicator (red) */
  danger: string;
}

/**
 * Union type representing all valid color variant keys.
 * Used for component props that accept semantic colors.
 */
export type ColorVariant = keyof ThemeColors;

/**
 * Configuration for spacing, sizing, and structural design tokens.
 */
export interface LayoutTheme {
  /** Base spacing unit in rem (4px baseline grid) */
  spacingUnit: number;
  /** Spacing scale tokens (xs to xl) */
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  /** Border radius scale */
  radius: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    full: string;
  };
}

/**
 * Partial customization interface for ThemeProvider.
 * Allows consumers to override specific theme values without redefining everything.
 */
export interface ThemeConfig {
  /** Color token overrides */
  colors?: Partial<ThemeColors>;
  /** Spacing token overrides */
  spacing?: Partial<LayoutTheme["spacing"]>;
  /** Radius token overrides */
  radius?: Partial<LayoutTheme["radius"]>;
}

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

  /**
   * Custom theme configuration with partial overrides for colors, spacing, and radius.
   * Non-specified values fall back to defaults.
   */
  customTheme?: ThemeConfig;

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

  /** Merged theme configuration with colors and layout tokens. */
  config: {
    colors: ThemeColors;
    layout: LayoutTheme;
  };
}
