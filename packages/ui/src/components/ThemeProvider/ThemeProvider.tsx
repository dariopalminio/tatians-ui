import { createContext, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Theme, ThemeProviderProps, UseThemeReturn } from "./types";

const STORAGE_KEY = "ui-theme-preference";

/** SSR-safe useLayoutEffect */
const useSafeLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** @internal Context for useTheme hook. null means no provider above. */
export const ThemeContext = createContext<UseThemeReturn | null>(null);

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
  children,
}: ThemeProviderProps) {
  const isControlled = controlledTheme !== undefined;

  const [internalTheme, setInternalTheme] = useState<Theme>(() =>
    resolveInitialTheme(controlledTheme, defaultTheme),
  );

  const resolvedTheme = isControlled ? controlledTheme : internalTheme;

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
    () => ({ theme: resolvedTheme, setTheme, toggleTheme }),
    [resolvedTheme, setTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
