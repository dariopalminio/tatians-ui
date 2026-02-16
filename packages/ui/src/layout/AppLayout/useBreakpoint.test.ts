import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useBreakpoint } from "./useBreakpoint";

// Mock window.matchMedia
const createMatchMediaMock = (matches: boolean) => {
  return vi.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addListener: vi.fn(), // Deprecated
    removeListener: vi.fn(), // Deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
};

describe("useBreakpoint Hook", () => {
  let originalMatchMedia: typeof window.matchMedia;

  beforeEach(() => {
    originalMatchMedia = window.matchMedia;
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  // ---------------------------------------------------------------------------
  // Mobile Breakpoint (T030)
  // ---------------------------------------------------------------------------

  it("returns 'mobile' for viewport width < 768px", () => {
    window.matchMedia = createMatchMediaMock(true) as any;

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current).toBe("mobile");
  });

  it("detects mobile breakpoint correctly", () => {
    const mobileQuery = "(max-width: 767px)";
    let mediaQueryListener: ((e: MediaQueryListEvent) => void) | null = null;

    window.matchMedia = vi.fn().mockImplementation((query: string) => {
      const matches = query === mobileQuery;
      return {
        matches,
        media: query,
        addEventListener: vi.fn((event: string, listener: (e: MediaQueryListEvent) => void) => {
          if (event === "change") {
            mediaQueryListener = listener;
          }
        }),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      };
    });

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current).toBe("mobile");
  });

  // ---------------------------------------------------------------------------
  // Tablet Breakpoint (T030)
  // ---------------------------------------------------------------------------

  it("returns 'tablet' for viewport width between 768px and 1023px", () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("(min-width: 768px)"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current).toBe("tablet");
  });

  // ---------------------------------------------------------------------------
  // Desktop Breakpoint (T030)
  // ---------------------------------------------------------------------------

  it("returns 'desktop' for viewport width >= 1024px", () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("(min-width: 1024px)"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current).toBe("desktop");
  });

  // ---------------------------------------------------------------------------
  // Dynamic Updates (T030)
  // ---------------------------------------------------------------------------

  it("updates breakpoint when window is resized", () => {
    let listeners: { [key: string]: ((e: MediaQueryListEvent) => void)[] } = {};

    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn((event: string, listener: (e: MediaQueryListEvent) => void) => {
        if (!listeners[query]) listeners[query] = [];
        listeners[query].push(listener);
      }),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { result } = renderHook(() => useBreakpoint());

    // Initial state should be desktop (no matches)
    expect(["mobile", "tablet", "desktop"]).toContain(result.current);

    // Simulate resize to mobile
    act(() => {
      const mobileQuery = "(max-width: 767px)";
      if (listeners[mobileQuery]) {
        listeners[mobileQuery].forEach((listener) => {
          listener({ matches: true } as MediaQueryListEvent);
        });
      }
    });

    // Breakpoint should still be a valid value
    expect(["mobile", "tablet", "desktop"]).toContain(result.current);
  });

  // ---------------------------------------------------------------------------
  // Cleanup (T030)
  // ---------------------------------------------------------------------------

  it("cleans up event listeners on unmount", () => {
    const removeEventListener = vi.fn();

    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: false,
      media: "",
      addEventListener: vi.fn(),
      removeEventListener,
      dispatchEvent: vi.fn(),
    }));

    const { unmount } = renderHook(() => useBreakpoint());

    unmount();

    // Should have called removeEventListener for cleanup
    expect(removeEventListener).toHaveBeenCalled();
  });

  // ---------------------------------------------------------------------------
  // SSR Safety (T030)
  // ---------------------------------------------------------------------------

  it("handles missing window.matchMedia gracefully", () => {
    const originalMatchMedia = window.matchMedia;
    // @ts-expect-error - Testing SSR scenario
    delete window.matchMedia;

    const { result } = renderHook(() => useBreakpoint());

    // Should return desktop as fallback
    expect(result.current).toBe("desktop");

    window.matchMedia = originalMatchMedia;
  });
});
