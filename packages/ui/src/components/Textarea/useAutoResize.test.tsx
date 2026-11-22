import { useRef, type CSSProperties } from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { useAutoResize, type UseAutoResizeOptions } from "./useAutoResize";
import {
  heightFor,
  installTextareaLayout,
  lines,
  uninstallTextareaLayout,
} from "./textareaTestUtils";

// ─── Harness ─────────────────────────────────────────────────────────────────

type HarnessProps = Partial<UseAutoResizeOptions> & {
  defaultValue?: string;
  controlledValue?: string;
  style?: CSSProperties;
};

function Harness({
  minRows = 3,
  maxRows,
  enabled = true,
  defaultValue,
  controlledValue,
  style,
}: HarnessProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useAutoResize(ref, { minRows, maxRows, enabled, value: controlledValue });
  return (
    <textarea
      ref={ref}
      aria-label="Comentarios"
      rows={minRows}
      defaultValue={controlledValue === undefined ? defaultValue : undefined}
      value={controlledValue}
      onChange={controlledValue === undefined ? undefined : () => {}}
      style={style}
    />
  );
}

const getControl = () => screen.getByRole<HTMLTextAreaElement>("textbox");

/** Simulates the user replacing the content (uncontrolled mode). */
function typeContent(text: string) {
  fireEvent.input(getControl(), { target: { value: text } });
}

describe("useAutoResize", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    uninstallTextareaLayout();
  });

  describe("with the simulated layout", () => {
    it("starts at the minRows height with short content", () => {
      installTextareaLayout();
      render(<Harness minRows={3} maxRows={6} />);

      expect(getControl().style.height).toBe(heightFor(3));
      expect(getControl().style.overflowY).toBe("hidden");
    });

    it("grows with the content while it is below maxRows", () => {
      installTextareaLayout();
      render(<Harness minRows={3} maxRows={6} />);

      typeContent(lines(5));

      expect(getControl().style.height).toBe(heightFor(5));
      expect(getControl().style.overflowY).toBe("hidden");
    });

    it("stops at maxRows and makes the content scrollable", () => {
      installTextareaLayout();
      render(<Harness minRows={3} maxRows={6} />);

      typeContent(lines(10));

      expect(getControl().style.height).toBe(heightFor(6));
      expect(getControl().style.overflowY).toBe("auto");
    });

    it("shrinks back to minRows when the content is deleted", () => {
      installTextareaLayout();
      render(<Harness minRows={3} maxRows={6} />);

      typeContent(lines(6));
      expect(getControl().style.height).toBe(heightFor(6));

      typeContent(lines(1));
      expect(getControl().style.height).toBe(heightFor(3));
    });

    it("grows without a limit when maxRows is undefined", () => {
      installTextareaLayout();
      render(<Harness minRows={3} />);

      typeContent(lines(20));

      expect(getControl().style.height).toBe(heightFor(20));
      expect(getControl().style.overflowY).toBe("hidden");
    });

    it("fits a long initial value on mount", () => {
      installTextareaLayout();
      render(<Harness minRows={3} maxRows={6} defaultValue={lines(5)} />);

      expect(getControl().style.height).toBe(heightFor(5));
    });

    it("recomputes when the controlled value changes", () => {
      installTextareaLayout();
      const { rerender } = render(<Harness minRows={3} maxRows={6} controlledValue="" />);
      expect(getControl().style.height).toBe(heightFor(3));

      rerender(<Harness minRows={3} maxRows={6} controlledValue={lines(4)} />);
      expect(getControl().style.height).toBe(heightFor(4));
    });

    it("recomputes when minRows changes", () => {
      installTextareaLayout();
      const { rerender } = render(<Harness minRows={3} />);

      rerender(<Harness minRows={5} />);

      expect(getControl().style.height).toBe(heightFor(5));
    });

    it("falls back to fontSize × 1.5 when the line height is `normal`", () => {
      installTextareaLayout({ lineHeight: "normal" });
      render(<Harness minRows={3} />);

      // 16px × 1.5 = 24px, same as the simulated line height.
      expect(getControl().style.height).toBe(heightFor(3));
    });
  });

  describe("when disabled", () => {
    it("does not touch the inline styles", () => {
      installTextareaLayout();
      render(<Harness minRows={3} enabled={false} style={{ height: "50px" }} />);

      typeContent(lines(10));

      expect(getControl().style.height).toBe("50px");
      expect(getControl().style.overflowY).toBe("");
    });

    it("clears its own inline styles when disabled after being active", () => {
      installTextareaLayout();
      const { rerender } = render(<Harness minRows={3} maxRows={6} />);
      typeContent(lines(10));
      expect(getControl().style.height).toBe(heightFor(6));

      rerender(<Harness minRows={3} maxRows={6} enabled={false} />);

      expect(getControl().style.height).toBe("");
      expect(getControl().style.overflowY).toBe("");

      typeContent(lines(2));
      expect(getControl().style.height).toBe("");
    });
  });

  describe("width changes", () => {
    it("recomputes when the width changes, but not when it stays the same", () => {
      let notify: ((width: number) => void) | undefined;
      const observe = vi.fn();
      const disconnect = vi.fn();

      class ResizeObserverStub {
        constructor(callback: ResizeObserverCallback) {
          notify = (width) =>
            callback(
              [{ contentRect: { width } } as ResizeObserverEntry],
              this as unknown as ResizeObserver
            );
        }
        observe = observe;
        unobserve = vi.fn();
        disconnect = disconnect;
      }
      vi.stubGlobal("ResizeObserver", ResizeObserverStub);

      const computedStyle = installTextareaLayout();
      const { unmount } = render(<Harness minRows={3} maxRows={6} />);
      expect(observe).toHaveBeenCalledWith(getControl());

      notify?.(300); // initial notification
      const callsAfterInitial = computedStyle.mock.calls.length;

      notify?.(300); // same width: no measurement
      expect(computedStyle.mock.calls.length).toBe(callsAfterInitial);

      // Re-wrapped text that now takes 4 lines at the narrower width.
      getControl().value = lines(4);
      notify?.(200);
      expect(computedStyle.mock.calls.length).toBeGreaterThan(callsAfterInitial);
      expect(getControl().style.height).toBe(heightFor(4));

      unmount();
      expect(disconnect).toHaveBeenCalled();
    });
  });
});
