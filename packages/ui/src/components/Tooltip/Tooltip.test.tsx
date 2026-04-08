import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Tooltip } from "./Tooltip";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Opens a tooltip by:
 *  1. Firing mouseEnter on the wrapper
 *  2. Advancing timers by the open delay (default 700ms)
 *  3. Advancing timers by 1ms (entering → open transition)
 */
function openTooltip(wrapper: Element, delay = 0) {
  fireEvent.mouseEnter(wrapper);
  act(() => { vi.advanceTimersByTime(delay); });   // fires open delay timer
  act(() => { vi.advanceTimersByTime(1); });        // fires entering → open timer
}

function renderTooltip(props: Partial<Parameters<typeof Tooltip>[0]> = {}) {
  return render(
    <Tooltip testId="test-tooltip" {...props}>
      <button>Hover me</button>
      <Tooltip.Content placement="top">Tooltip text</Tooltip.Content>
    </Tooltip>
  );
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("Tooltip", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  // ── Render básico ─────────────────────────────────────────────────────────

  it("renders the trigger element", () => {
    renderTooltip();
    expect(screen.getByRole("button", { name: /hover me/i })).toBeInTheDocument();
  });

  it("does not render tooltip content by default (closed)", () => {
    renderTooltip();
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("renders root wrapper with class ui-tooltip", () => {
    const { container } = renderTooltip();
    expect(container.querySelector(".ui-tooltip")).toBeInTheDocument();
  });

  // ── testId ────────────────────────────────────────────────────────────────

  it("applies default testId to content element", () => {
    const { container } = render(
      <Tooltip delay={0}>
        <button>Trigger</button>
        <Tooltip.Content>Content</Tooltip.Content>
      </Tooltip>
    );
    openTooltip(container.querySelector(".ui-tooltip")!);
    expect(screen.getByTestId("ui-tooltip-content")).toBeInTheDocument();
  });

  it("applies custom testId to content element", () => {
    const { container } = render(
      <Tooltip delay={0} testId="my-tooltip">
        <button>Trigger</button>
        <Tooltip.Content>Content</Tooltip.Content>
      </Tooltip>
    );
    openTooltip(container.querySelector(".ui-tooltip")!);
    expect(screen.getByTestId("my-tooltip-content")).toBeInTheDocument();
  });

  // ── Activación por hover ──────────────────────────────────────────────────

  it("shows tooltip after default delay (700ms) on mouseEnter", () => {
    const { container } = renderTooltip({ delay: 700 });
    const wrapper = container.querySelector(".ui-tooltip")!;

    fireEvent.mouseEnter(wrapper);
    act(() => { vi.advanceTimersByTime(699); });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    act(() => { vi.advanceTimersByTime(1); }); // reaches 700ms: doOpen fires
    act(() => { vi.advanceTimersByTime(1); }); // fires entering → open
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("shows tooltip after custom delay (300ms)", () => {
    const { container } = render(
      <Tooltip delay={300} testId="test-tooltip">
        <button>Hover</button>
        <Tooltip.Content>Content</Tooltip.Content>
      </Tooltip>
    );
    const wrapper = container.querySelector(".ui-tooltip")!;

    fireEvent.mouseEnter(wrapper);
    act(() => { vi.advanceTimersByTime(299); });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    act(() => { vi.advanceTimersByTime(1); }); // fires doOpen
    act(() => { vi.advanceTimersByTime(1); }); // fires entering → open
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("shows tooltip immediately when delay=0", () => {
    const { container } = render(
      <Tooltip delay={0}>
        <button>Hover</button>
        <Tooltip.Content>Content</Tooltip.Content>
      </Tooltip>
    );
    const wrapper = container.querySelector(".ui-tooltip")!;
    openTooltip(wrapper, 0);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("hides tooltip on mouseLeave (closeDelay=0 by default)", () => {
    const { container } = renderTooltip({ delay: 0 });
    const wrapper = container.querySelector(".ui-tooltip")!;

    openTooltip(wrapper, 0);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();

    fireEvent.mouseLeave(wrapper);
    act(() => { vi.advanceTimersByTime(0); });   // closeDelay=0 → doClose
    act(() => { vi.advanceTimersByTime(150); });  // exit animation ends → unmount
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("hides tooltip after custom closeDelay (200ms)", () => {
    const { container } = render(
      <Tooltip delay={0} closeDelay={200} testId="test-tooltip">
        <button>Hover</button>
        <Tooltip.Content>Content</Tooltip.Content>
      </Tooltip>
    );
    const wrapper = container.querySelector(".ui-tooltip")!;

    openTooltip(wrapper, 0);
    fireEvent.mouseLeave(wrapper);

    act(() => { vi.advanceTimersByTime(199); });
    expect(screen.getByRole("tooltip")).toBeInTheDocument(); // still visible (exiting state)

    act(() => { vi.advanceTimersByTime(1); });   // fires doClose
    act(() => { vi.advanceTimersByTime(150); }); // exit animation
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  // ── Activación por focus ──────────────────────────────────────────────────

  it("shows tooltip on focus when trigger='focus'", () => {
    const { container } = render(
      <Tooltip trigger="focus" testId="test-tooltip">
        <button>Focus me</button>
        <Tooltip.Content>Content</Tooltip.Content>
      </Tooltip>
    );
    const wrapper = container.querySelector(".ui-tooltip")!;

    fireEvent.focus(wrapper);
    act(() => { vi.advanceTimersByTime(0); }); // delay=0 for focus
    act(() => { vi.advanceTimersByTime(1); }); // entering → open
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("does not show tooltip on hover when trigger='focus'", () => {
    const { container } = render(
      <Tooltip trigger="focus" testId="test-tooltip">
        <button>Hover</button>
        <Tooltip.Content>Content</Tooltip.Content>
      </Tooltip>
    );
    const wrapper = container.querySelector(".ui-tooltip")!;

    fireEvent.mouseEnter(wrapper);
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("hides tooltip on blur when trigger='focus'", () => {
    const { container } = render(
      <Tooltip trigger="focus" testId="test-tooltip">
        <button>Focus me</button>
        <Tooltip.Content>Content</Tooltip.Content>
      </Tooltip>
    );
    const wrapper = container.querySelector(".ui-tooltip")!;

    fireEvent.focus(wrapper);
    act(() => { vi.advanceTimersByTime(0); });
    act(() => { vi.advanceTimersByTime(1); });
    expect(screen.getByRole("tooltip")).toBeInTheDocument();

    fireEvent.blur(wrapper);
    act(() => { vi.advanceTimersByTime(0); });
    act(() => { vi.advanceTimersByTime(150); });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  // ── Cierre con Escape ─────────────────────────────────────────────────────

  it("closes tooltip when Escape is pressed", () => {
    const { container } = renderTooltip({ delay: 0 });
    const wrapper = container.querySelector(".ui-tooltip")!;

    openTooltip(wrapper, 0);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    act(() => { vi.advanceTimersByTime(150); }); // exit animation
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  // ── isDisabled ────────────────────────────────────────────────────────────

  it("does not open tooltip when isDisabled=true", () => {
    const { container } = renderTooltip({ isDisabled: true, delay: 0 });
    const wrapper = container.querySelector(".ui-tooltip")!;

    fireEvent.mouseEnter(wrapper);
    act(() => { vi.advanceTimersByTime(700); });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  // ── placement ─────────────────────────────────────────────────────────────

  it("applies placement class to content", () => {
    const { container } = render(
      <Tooltip delay={0} testId="test-tooltip">
        <button>Hover</button>
        <Tooltip.Content placement="left">Content</Tooltip.Content>
      </Tooltip>
    );
    openTooltip(container.querySelector(".ui-tooltip")!);
    expect(screen.getByRole("tooltip")).toHaveClass("ui-tooltip__content--left");
  });

  it("defaults to top placement", () => {
    const { container } = renderTooltip({ delay: 0 });
    openTooltip(container.querySelector(".ui-tooltip")!);
    expect(screen.getByRole("tooltip")).toHaveClass("ui-tooltip__content--top");
  });

  it("applies right placement", () => {
    const { container } = render(
      <Tooltip delay={0} testId="test-tooltip">
        <button>Hover</button>
        <Tooltip.Content placement="right">Content</Tooltip.Content>
      </Tooltip>
    );
    openTooltip(container.querySelector(".ui-tooltip")!);
    expect(screen.getByRole("tooltip")).toHaveClass("ui-tooltip__content--right");
  });

  it("applies bottom placement", () => {
    const { container } = render(
      <Tooltip delay={0} testId="test-tooltip">
        <button>Hover</button>
        <Tooltip.Content placement="bottom">Content</Tooltip.Content>
      </Tooltip>
    );
    openTooltip(container.querySelector(".ui-tooltip")!);
    expect(screen.getByRole("tooltip")).toHaveClass("ui-tooltip__content--bottom");
  });

  // ── ARIA ──────────────────────────────────────────────────────────────────

  it("renders role='tooltip' on content when open", () => {
    const { container } = renderTooltip({ delay: 0 });
    openTooltip(container.querySelector(".ui-tooltip")!);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("Tooltip.Trigger clones child and adds aria-describedby", () => {
    render(
      <Tooltip>
        <Tooltip.Trigger>
          <button>Trigger</button>
        </Tooltip.Trigger>
        <Tooltip.Content>Content</Tooltip.Content>
      </Tooltip>
    );
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-describedby");
    expect(button.getAttribute("aria-describedby")).toBeTruthy();
  });

  it("Tooltip.Trigger aria-describedby matches content id when open", () => {
    const { container } = render(
      <Tooltip delay={0}>
        <Tooltip.Trigger>
          <button>Trigger</button>
        </Tooltip.Trigger>
        <Tooltip.Content>Content</Tooltip.Content>
      </Tooltip>
    );
    openTooltip(container.querySelector(".ui-tooltip")!);
    const button = screen.getByRole("button");
    const tooltip = screen.getByRole("tooltip");
    expect(button.getAttribute("aria-describedby")).toBe(tooltip.id);
  });

  // ── Tooltip.Arrow ─────────────────────────────────────────────────────────

  it("renders Tooltip.Arrow inside content", () => {
    const { container } = render(
      <Tooltip delay={0} testId="test-tooltip">
        <button>Hover</button>
        <Tooltip.Content showArrow placement="top">
          <Tooltip.Arrow />
          <p>Content</p>
        </Tooltip.Content>
      </Tooltip>
    );
    openTooltip(container.querySelector(".ui-tooltip")!);
    expect(container.querySelector(".ui-tooltip__arrow")).toBeInTheDocument();
  });

  it("does not render arrow when Tooltip.Arrow is not used", () => {
    const { container } = render(
      <Tooltip delay={0} testId="test-tooltip">
        <button>Hover</button>
        <Tooltip.Content>Content</Tooltip.Content>
      </Tooltip>
    );
    openTooltip(container.querySelector(".ui-tooltip")!);
    expect(container.querySelector(".ui-tooltip__arrow")).not.toBeInTheDocument();
  });

  // ── Animations ────────────────────────────────────────────────────────────

  it("content has data-entering attribute while in entering state", () => {
    const { container } = renderTooltip({ delay: 0 });
    const wrapper = container.querySelector(".ui-tooltip")!;

    fireEvent.mouseEnter(wrapper);
    act(() => { vi.advanceTimersByTime(0); }); // fires open timer → state = "entering"
    // Content is mounted in "entering" state before the 1ms timer fires
    const content = container.querySelector(".ui-tooltip__content");
    expect(content).toBeInTheDocument();
    expect(content).toHaveAttribute("data-entering");
  });

  it("content has data-exiting attribute while in exiting state", () => {
    const { container } = renderTooltip({ delay: 0 });
    const wrapper = container.querySelector(".ui-tooltip")!;

    openTooltip(wrapper, 0);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();

    fireEvent.mouseLeave(wrapper);
    act(() => { vi.advanceTimersByTime(0); }); // closeDelay=0 → doClose → state = "exiting"
    // Content is still mounted but in exiting state
    const content = container.querySelector(".ui-tooltip__content");
    expect(content).toBeInTheDocument();
    expect(content).toHaveAttribute("data-exiting");
  });

  // ── Compound component errors ──────────────────────────────────────────────

  it("throws when Tooltip.Content is used outside Tooltip", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Tooltip.Content>Content</Tooltip.Content>)).toThrow();
    consoleError.mockRestore();
  });

  it("throws when Tooltip.Trigger is used outside Tooltip", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() =>
      render(<Tooltip.Trigger><button>btn</button></Tooltip.Trigger>)
    ).toThrow();
    consoleError.mockRestore();
  });
});
