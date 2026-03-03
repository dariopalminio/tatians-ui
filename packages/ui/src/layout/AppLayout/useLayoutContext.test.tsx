import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useLayoutContext } from "./useLayoutContext";
import { AppLayout } from "./AppLayout";

describe("useLayoutContext Hook", () => {
  // ---------------------------------------------------------------------------
  // Error Handling (T029, T033)
  // ---------------------------------------------------------------------------

  it("throws error when used outside AppLayout", () => {
    // Suppress console.error for this test
    const originalError = console.error;
    console.error = () => {};

    expect(() => {
      renderHook(() => useLayoutContext());
    }).toThrow("useLayoutContext must be used within an AppLayout component");

    console.error = originalError;
  });

  it("provides descriptive error message", () => {
    const originalError = console.error;
    console.error = () => {};

    try {
      renderHook(() => useLayoutContext());
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
      expect((error as Error).message).toContain("useLayoutContext must be used within an AppLayout");
    }

    console.error = originalError;
  });

  // ---------------------------------------------------------------------------
  // Context Values (T029)
  // ---------------------------------------------------------------------------

  it("returns context values when used inside AppLayout", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AppLayout hasSider>{children}</AppLayout>
    );

    const { result } = renderHook(() => useLayoutContext(), { wrapper });

    expect(result.current).toBeDefined();
    expect(result.current.breakpoint).toBeDefined();
    expect(result.current.siderCollapsed).toBeDefined();
    expect(result.current.setSiderCollapsed).toBeDefined();
    expect(result.current.sidebarMode).toBeDefined();
    expect(result.current.sidebarOpen).toBeDefined();
    expect(result.current.toggleSidebar).toBeDefined();
    expect(result.current.hasSider).toBe(true);
  });

  it("provides correct breakpoint value", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AppLayout>{children}</AppLayout>
    );

    const { result } = renderHook(() => useLayoutContext(), { wrapper });

    // breakpoint should be one of: mobile, tablet, desktop
    expect(['mobile', 'tablet', 'desktop']).toContain(result.current.breakpoint);
  });

  it("provides initial siderCollapsed as false (default open)", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AppLayout hasSider>{children}</AppLayout>
    );

    const { result } = renderHook(() => useLayoutContext(), { wrapper });

    expect(result.current.siderCollapsed).toBe(false);
  });

  it("reflects hasSider prop value", () => {
    const wrapperWithSider = ({ children }: { children: React.ReactNode }) => (
      <AppLayout hasSider>{children}</AppLayout>
    );

    const wrapperWithoutSider = ({ children }: { children: React.ReactNode }) => (
      <AppLayout hasSider={false}>{children}</AppLayout>
    );

    const { result: resultWith } = renderHook(() => useLayoutContext(), { wrapper: wrapperWithSider });
    const { result: resultWithout } = renderHook(() => useLayoutContext(), { wrapper: wrapperWithoutSider });

    expect(resultWith.current.hasSider).toBe(true);
    expect(resultWithout.current.hasSider).toBe(false);
  });

  // ---------------------------------------------------------------------------
  // Function References (T029)
  // ---------------------------------------------------------------------------

  it("provides setSiderCollapsed function", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AppLayout hasSider>{children}</AppLayout>
    );

    const { result } = renderHook(() => useLayoutContext(), { wrapper });

    expect(typeof result.current.setSiderCollapsed).toBe("function");
  });

  it("provides sidebar toggle functions", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AppLayout hasSider>{children}</AppLayout>
    );

    const { result } = renderHook(() => useLayoutContext(), { wrapper });

    expect(typeof result.current.toggleSidebar).toBe("function");
    expect(typeof result.current.openSidebar).toBe("function");
    expect(typeof result.current.closeSidebar).toBe("function");
  });
});
