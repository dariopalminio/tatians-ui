import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "../ThemeProvider/ThemeProvider";
import { ThemeToggle } from "./ThemeToggle";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

function renderToggle(props: Parameters<typeof ThemeToggle>[0] = {}) {
  return render(
    <ThemeProvider defaultTheme="light">
      <ThemeToggle {...props} />
    </ThemeProvider>,
  );
}

describe("ThemeToggle", () => {
  // ---------------------------------------------------------------------------
  // Rendering
  // ---------------------------------------------------------------------------

  it("renders a button with role switch", () => {
    renderToggle();
    const button = screen.getByRole("switch");
    expect(button).toBeInTheDocument();
    expect(button.tagName).toBe("BUTTON");
  });

  // ---------------------------------------------------------------------------
  // data-testid
  // ---------------------------------------------------------------------------

  it("renders with default data-testid 'theme-toggle'", () => {
    renderToggle();
    expect(screen.getByTestId("theme-toggle")).toBeInTheDocument();
  });

  it("uses custom testId when provided", () => {
    renderToggle({ testId: "my-custom-toggle" });
    expect(screen.getByTestId("my-custom-toggle")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Accessibility
  // ---------------------------------------------------------------------------

  it("has aria-checked false when theme is light", () => {
    renderToggle();
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
  });

  it("has aria-label describing next action", () => {
    renderToggle();
    expect(screen.getByRole("switch")).toHaveAttribute(
      "aria-label",
      "Switch to dark theme",
    );
  });

  it("updates aria-checked after toggle", async () => {
    const user = userEvent.setup();
    renderToggle();

    const toggle = screen.getByRole("switch");
    await act(async () => { await user.click(toggle); });

    expect(toggle).toHaveAttribute("aria-checked", "true");
  });

  it("updates aria-label after toggle", async () => {
    const user = userEvent.setup();
    renderToggle();

    const toggle = screen.getByRole("switch");
    await act(async () => { await user.click(toggle); });

    expect(toggle).toHaveAttribute("aria-label", "Switch to light theme");
  });

  // ---------------------------------------------------------------------------
  // Theme toggling
  // ---------------------------------------------------------------------------

  it("toggles theme from light to dark on click", async () => {
    const user = userEvent.setup();
    renderToggle();

    await act(async () => { await user.click(screen.getByRole("switch")); });
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  it("toggles theme back from dark to light on second click", async () => {
    const user = userEvent.setup();
    renderToggle();

    const toggle = screen.getByRole("switch");
    await act(async () => { await user.click(toggle); });
    await act(async () => { await user.click(toggle); });
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });

  // ---------------------------------------------------------------------------
  // onThemeChange callback
  // ---------------------------------------------------------------------------

  it("calls onThemeChange with the new theme", async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();

    renderToggle({ onThemeChange: handleChange });

    await act(async () => { await user.click(screen.getByRole("switch")); });
    expect(handleChange).toHaveBeenCalledWith("dark");
  });

  it("calls onThemeChange with 'light' when toggling back", async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();

    renderToggle({ onThemeChange: handleChange });

    const toggle = screen.getByRole("switch");
    await act(async () => { await user.click(toggle); });
    await act(async () => { await user.click(toggle); });

    expect(handleChange).toHaveBeenCalledTimes(2);
    expect(handleChange).toHaveBeenLastCalledWith("light");
  });

  // ---------------------------------------------------------------------------
  // Keyboard interaction
  // ---------------------------------------------------------------------------

  it("is activable via keyboard Enter", async () => {
    const user = userEvent.setup();
    renderToggle();

    const toggle = screen.getByRole("switch");
    act(() => { toggle.focus(); });
    await act(async () => { await user.keyboard("{Enter}"); });

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  it("is activable via keyboard Space", async () => {
    const user = userEvent.setup();
    renderToggle();

    const toggle = screen.getByRole("switch");
    act(() => { toggle.focus(); });
    await act(async () => { await user.keyboard(" "); });

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  // ---------------------------------------------------------------------------
  // BEM classes
  // ---------------------------------------------------------------------------

  it("applies light modifier class in light theme", () => {
    renderToggle();
    expect(screen.getByRole("switch")).toHaveClass("ui-theme-toggle--light");
  });

  it("applies dark modifier class after toggle", async () => {
    const user = userEvent.setup();
    renderToggle();

    await act(async () => { await user.click(screen.getByRole("switch")); });
    expect(screen.getByRole("switch")).toHaveClass("ui-theme-toggle--dark");
  });
});
