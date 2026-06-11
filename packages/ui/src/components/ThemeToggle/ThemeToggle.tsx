import { useTheme } from "../ThemeProvider/useTheme";
import type { Theme } from "../ThemeProvider/types";
import { SunIcon } from "../icons/SunIcon";
import { MoonIcon } from "../icons/MoonIcon";
import "./ThemeToggle.css";

/** Props for the ThemeToggle component */
export interface ThemeToggleProps {
  /** Custom data-testid. @default 'theme-toggle' */
  testId?: string;

  /** Additional callback fired when the theme changes. */
  onThemeChange?: (theme: Theme) => void;
}

/**
 * A toggle button that switches between light and dark themes.
 *
 * Must be rendered inside a `<ThemeProvider>`.
 * Renders a semantic `<button>` with `role="switch"` and proper ARIA attributes.
 *
 * @example
 * ```tsx
 * <ThemeProvider>
 *   <ThemeToggle />
 * </ThemeProvider>
 * ```
 */
export function ThemeToggle({
  testId,
  onThemeChange,
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const handleClick = () => {
    toggleTheme();
    const next: Theme = isDark ? "light" : "dark";
    onThemeChange?.(next);
  };

  const defaultTestId = "theme-toggle";
  
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`ui-theme-toggle ${isDark ? "ui-theme-toggle--dark" : "ui-theme-toggle--light"}`}
      data-testid={testId || defaultTestId}
      onClick={handleClick}
    >
      <SunIcon
        className="ui-theme-toggle__icon ui-theme-toggle__icon--sun"
        aria-hidden="true"
        filled
        size={18}
      />
      <MoonIcon
        className="ui-theme-toggle__icon ui-theme-toggle__icon--moon"
        aria-hidden="true"
        filled
        size={18}
      />
    </button>
  );
}
