import { createContext, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Theme, ThemeProviderProps, UseThemeReturn, ThemeColors, LayoutTheme, ThemeConfig } from "./types";

const STORAGE_KEY = "ui-theme-preference";

/** SSR-safe useLayoutEffect */
const useSafeLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** @internal Context for useTheme hook. null means no provider above. */
export const ThemeContext = createContext<UseThemeReturn | null>(null);

/** Default semantic color tokens */
const DEFAULT_COLORS: ThemeColors = {
  default: "var(--ui-action-default)",
  primary: "var(--ui-action-primary)",
  secondary: "var(--ui-action-secondary)",
  success: "var(--ui-action-success)",
  warning: "var(--ui-action-warning)",
  danger: "var(--ui-action-danger)",
};

/** Default layout theme configuration */
const DEFAULT_LAYOUT: LayoutTheme = {
  spacingUnit: 0.25,
  spacing: {
    xs: "var(--ui-space-xs)",
    sm: "var(--ui-space-sm)",
    md: "var(--ui-space-md)",
    lg: "var(--ui-space-lg)",
    xl: "var(--ui-space-xl)",
  },
  radius: {
    none: "0",
    sm: "var(--ui-radius-sm)",
    md: "var(--ui-radius-md)",
    lg: "var(--ui-radius-lg)",
    full: "var(--ui-radius-full)",
  },
};

/**
 * Merges custom theme configuration with default values.
 * Strategy: Shallow merge per category (colors, spacing, radius).
 * Custom values override defaults; unspecified keys preserve defaults.
 */
function mergeThemeConfig(
  customTheme?: ThemeConfig
): { colors: ThemeColors; layout: LayoutTheme } {
  return {
    colors: {
      ...DEFAULT_COLORS,
      ...customTheme?.colors,
    },
    layout: {
      spacingUnit: DEFAULT_LAYOUT.spacingUnit,
      spacing: {
        ...DEFAULT_LAYOUT.spacing,
        ...customTheme?.spacing,
      },
      radius: {
        ...DEFAULT_LAYOUT.radius,
        ...customTheme?.radius,
      },
    },
  };
}

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    /* localStorage unavailable — incognito, storage full, etc. */
  }
  return null;
}

function writeStoredTheme(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* silently ignore — system still works without persistence */
  }
}

function applyThemeToDOM(theme: Theme): void {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", theme);
  }
}

function resolveInitialTheme(
  controlledTheme: Theme | undefined,
  defaultTheme: ThemeProviderProps["defaultTheme"],
): Theme {
  if (controlledTheme) return controlledTheme;

  const stored = readStoredTheme();
  if (stored) return stored;

  if (defaultTheme === "light" || defaultTheme === "dark") return defaultTheme;

  return getSystemTheme();
}

/**
 * Provides theming context to the application.
 *
 * Wrap your app root with `<ThemeProvider>` to enable `useTheme()` in any
 * descendant component.
 *
 * @example
 * ```tsx
 * <ThemeProvider defaultTheme="system" enablePersistence>
 *   <App />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({
  defaultTheme = "system",
  theme: controlledTheme,
  onThemeChange,
  enablePersistence = true,
  customTheme,
  children,
}: ThemeProviderProps) {
  const isControlled = controlledTheme !== undefined;

  const [internalTheme, setInternalTheme] = useState<Theme>(() =>
    resolveInitialTheme(controlledTheme, defaultTheme),
  );

  const resolvedTheme = isControlled ? controlledTheme : internalTheme;

  /* Merge custom theme with defaults */
  const themeConfig = useMemo(
    () => mergeThemeConfig(customTheme),
    [customTheme]
  );

  /* Keep a ref to the latest callback to avoid stale closures */
  const onChangeRef = useRef(onThemeChange);
  onChangeRef.current = onThemeChange;

  /* Apply theme to DOM synchronously to avoid flash */
  useSafeLayoutEffect(() => {
    applyThemeToDOM(resolvedTheme);
  }, [resolvedTheme]);

  /* Listen for OS preference changes (only when not using stored preference) */
  useEffect(() => {
    if (isControlled) return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (event: MediaQueryListEvent) => {
      const stored = readStoredTheme();
      if (stored) return;

      const next: Theme = event.matches ? "dark" : "light";
      setInternalTheme(next);
      applyThemeToDOM(next);
      onChangeRef.current?.(next);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, [isControlled]);

  /* Sync across tabs via storage events */
  useEffect(() => {
    if (isControlled || !enablePersistence) return;

    const handler = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next = event.newValue;
      if (next === "dark" || next === "light") {
        setInternalTheme(next);
        applyThemeToDOM(next);
        onChangeRef.current?.(next);
      }
    };

    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [isControlled, enablePersistence]);

  const setTheme = useCallback(
    (next: Theme) => {
      if (isControlled) {
        onChangeRef.current?.(next);
        return;
      }
      setInternalTheme(next);
      applyThemeToDOM(next);
      if (enablePersistence) writeStoredTheme(next);
      onChangeRef.current?.(next);
    },
    [isControlled, enablePersistence],
  );

  const toggleTheme = useCallback(() => {
    const next: Theme = resolvedTheme === "light" ? "dark" : "light";
    setTheme(next);
  }, [resolvedTheme, setTheme]);

  const value = useMemo<UseThemeReturn>(
    () => ({ theme: resolvedTheme, setTheme, toggleTheme, config: themeConfig }),
    [resolvedTheme, setTheme, toggleTheme, themeConfig],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
