import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "./ThemeProvider";
import { useTheme } from "./useTheme";

const STORAGE_KEY = "ui-theme-preference";

/* Helper component that exposes the hook's return values */
function ThemeConsumer() {
  const { theme, setTheme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="current-theme">{theme}</span>
      <button data-testid="set-light" onClick={() => setTheme("light")}>
        Light
      </button>
      <button data-testid="set-dark" onClick={() => setTheme("dark")}>
        Dark
      </button>
      <button data-testid="toggle" onClick={() => toggleTheme()}>
        Toggle
      </button>
    </div>
  );
}

/* Helper component that exposes config values */
function ConfigConsumer() {
  const { config } = useTheme();
  return (
    <div>
      <span data-testid="config-primary">{config.colors.primary}</span>
      <span data-testid="config-success">{config.colors.success}</span>
      <span data-testid="config-spacing-md">{config.layout.spacing.md}</span>
      <span data-testid="config-radius-md">{config.layout.radius.md}</span>
    </div>
  );
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

describe("ThemeProvider", () => {
  // ---------------------------------------------------------------------------
  // Rendering
  // ---------------------------------------------------------------------------

  it("renders children", () => {
    render(
      <ThemeProvider>
        <span data-testid="child">Hello</span>
      </ThemeProvider>,
    );
    expect(screen.getByTestId("child")).toHaveTextContent("Hello");
  });

  // ---------------------------------------------------------------------------
  // Default theme resolution
  // ---------------------------------------------------------------------------

  it("resolves to light by default when system preference is light", () => {
    /* happy-dom defaults to no dark preference */
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("current-theme")).toHaveTextContent("light");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });

  it("uses localStorage preference over system preference", () => {
    localStorage.setItem(STORAGE_KEY, "dark");

    render(
      <ThemeProvider defaultTheme="system">
        <ThemeConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("current-theme")).toHaveTextContent("dark");
  });

  it("uses defaultTheme='dark' when no stored preference", () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <ThemeConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("current-theme")).toHaveTextContent("dark");
  });

  it("uses defaultTheme='light' when no stored preference", () => {
    render(
      <ThemeProvider defaultTheme="light">
        <ThemeConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("current-theme")).toHaveTextContent("light");
  });

  // ---------------------------------------------------------------------------
  // setTheme
  // ---------------------------------------------------------------------------

  it("changes theme when setTheme is called", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    await act(async () => { await user.click(screen.getByTestId("set-dark")); });
    expect(screen.getByTestId("current-theme")).toHaveTextContent("dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  // ---------------------------------------------------------------------------
  // toggleTheme
  // ---------------------------------------------------------------------------

  it("toggles theme from light to dark and back", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider defaultTheme="light">
        <ThemeConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("current-theme")).toHaveTextContent("light");

    await act(async () => { await user.click(screen.getByTestId("toggle")); });
    expect(screen.getByTestId("current-theme")).toHaveTextContent("dark");

    await act(async () => { await user.click(screen.getByTestId("toggle")); });
    expect(screen.getByTestId("current-theme")).toHaveTextContent("light");
  });

  // ---------------------------------------------------------------------------
  // Persistence
  // ---------------------------------------------------------------------------

  it("persists theme to localStorage when enablePersistence is true", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider enablePersistence>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    await act(async () => { await user.click(screen.getByTestId("set-dark")); });
    expect(localStorage.getItem(STORAGE_KEY)).toBe("dark");
  });

  it("does not persist theme when enablePersistence is false", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider enablePersistence={false}>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    await act(async () => { await user.click(screen.getByTestId("set-dark")); });
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  // ---------------------------------------------------------------------------
  // data-theme DOM attribute
  // ---------------------------------------------------------------------------

  it("applies data-theme attribute to document root", () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <ThemeConsumer />
      </ThemeProvider>,
    );
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  // ---------------------------------------------------------------------------
  // Controlled mode
  // ---------------------------------------------------------------------------

  it("uses controlled theme prop", () => {
    render(
      <ThemeProvider theme="dark">
        <ThemeConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("current-theme")).toHaveTextContent("dark");
  });

  it("calls onThemeChange when setTheme is used in controlled mode", async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();

    render(
      <ThemeProvider theme="light" onThemeChange={handleChange}>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    await act(async () => { await user.click(screen.getByTestId("set-dark")); });
    expect(handleChange).toHaveBeenCalledWith("dark");
  });

  // ---------------------------------------------------------------------------
  // onThemeChange callback (uncontrolled)
  // ---------------------------------------------------------------------------

  it("fires onThemeChange when theme changes in uncontrolled mode", async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();

    render(
      <ThemeProvider defaultTheme="light" onThemeChange={handleChange}>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    await act(async () => { await user.click(screen.getByTestId("toggle")); });
    expect(handleChange).toHaveBeenCalledWith("dark");
  });

  // ---------------------------------------------------------------------------
  // Custom theme configuration (T022-T025)
  // ---------------------------------------------------------------------------

  it("accepts custom color overrides", () => {
    render(
      <ThemeProvider
        customTheme={{
          colors: {
            primary: "#FF5733",
            success: "#00FF00",
          },
        }}
      >
        <ConfigConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("config-primary")).toHaveTextContent("#FF5733");
    expect(screen.getByTestId("config-success")).toHaveTextContent("#00FF00");
  });

  it("merges custom colors with defaults", () => {
    render(
      <ThemeProvider
        customTheme={{
          colors: {
            primary: "#custom-primary",
          },
        }}
      >
        <ConfigConsumer />
      </ThemeProvider>,
    );

    // Custom value
    expect(screen.getByTestId("config-primary")).toHaveTextContent("#custom-primary");
    // Default value preserved
    expect(screen.getByTestId("config-success")).toHaveTextContent("var(--ui-action-success)");
  });

  it("accepts partial spacing overrides", () => {
    render(
      <ThemeProvider
        customTheme={{
          spacing: {
            md: "2rem",
          },
        }}
      >
        <ConfigConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("config-spacing-md")).toHaveTextContent("2rem");
  });

  it("exposes config through useTheme hook", () => {
    render(
      <ThemeProvider>
        <ConfigConsumer />
      </ThemeProvider>,
    );

    // Verify default config is accessible
    expect(screen.getByTestId("config-primary")).toHaveTextContent("var(--ui-action-primary)");
    expect(screen.getByTestId("config-spacing-md")).toHaveTextContent("var(--ui-space-md)");
    expect(screen.getByTestId("config-radius-md")).toHaveTextContent("var(--ui-radius-md)");
  });
});

describe("useTheme", () => {
  it("throws an error when used outside ThemeProvider", () => {
    /* Suppress console.error from React's error boundary */
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => {
      render(<ThemeConsumer />);
    }).toThrow("useTheme must be used within a <ThemeProvider>");

    spy.mockRestore();
  });

  it("returns theme, setTheme, toggleTheme, and config", () => {
    let hookResult: ReturnType<typeof useTheme> | undefined;

    function Spy() {
      hookResult = useTheme();
      return null;
    }

    render(
      <ThemeProvider>
        <Spy />
      </ThemeProvider>,
    );

    expect(hookResult).toBeDefined();
    expect(hookResult!.theme).toBe("light");
    expect(typeof hookResult!.setTheme).toBe("function");
    expect(typeof hookResult!.toggleTheme).toBe("function");
    expect(hookResult!.config).toBeDefined();
    expect(hookResult!.config.colors).toBeDefined();
    expect(hookResult!.config.layout).toBeDefined();
  });
});
