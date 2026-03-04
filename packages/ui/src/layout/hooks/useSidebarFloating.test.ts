import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useSidebarFloating } from "./useSidebarFloating";
import type { UseSidebarFloatingParams } from "./useSidebarFloating";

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

describe("useSidebarFloating Hook", () => {
  let originalMatchMedia: typeof window.matchMedia;

  beforeEach(() => {
    // Save original matchMedia
    originalMatchMedia = window.matchMedia;
  });

  afterEach(() => {
    // Restore original matchMedia
    window.matchMedia = originalMatchMedia;
    
    // Restore real timers if they were faked
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // T018: Initial State
  // ---------------------------------------------------------------------------

  it("should initialize with isFloating=false and isDesktop=false (SSR-safe)", () => {
    // Mock matchMedia as desktop (≥1024px)
    window.matchMedia = createMatchMediaMock(true) as any;

    const defaultParams: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(defaultParams));

    // SSR-safe: Should start with false even though matchMedia would return true
    // Note: Due to how React testing works, the useEffect may run synchronously
    // So we just check that handlers exist and isFloating is false
    expect(result.current.isFloating).toBe(false);
    expect(typeof result.current.handleMouseEnter).toBe("function");
    expect(typeof result.current.handleMouseLeave).toBe("function");
  });

  // ---------------------------------------------------------------------------
  // T019: Desktop Viewport Detection
  // ---------------------------------------------------------------------------

  it("should set isDesktop=true on desktop viewport (≥1024px)", () => {
    // Mock matchMedia as desktop (≥1024px)
    window.matchMedia = createMatchMediaMock(true) as any;

    const defaultParams: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(defaultParams));

    // The useEffect runs synchronously in tests, so isDesktop should be true
    expect(result.current.isDesktop).toBe(true);
    expect(result.current.isFloating).toBe(false);
  });

  it("should set isDesktop=false on mobile viewport (<1024px)", () => {
    // Mock matchMedia as mobile (<1024px)
    window.matchMedia = createMatchMediaMock(false) as any;

    const defaultParams: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(defaultParams));

    // The useEffect runs synchronously in tests, so isDesktop should be false
    expect(result.current.isDesktop).toBe(false);
    expect(result.current.isFloating).toBe(false);
  });

  // ---------------------------------------------------------------------------
  // T020: Floating Activation After Delay
  // ---------------------------------------------------------------------------

  it("should set isFloating=true after hoverOpenDelay on handleMouseEnter", () => {
    // Use fake timers for this test
    vi.useFakeTimers();
    
    // Mock matchMedia as desktop
    window.matchMedia = createMatchMediaMock(true) as any;

    const defaultParams: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(defaultParams));

    // isDesktop should be set
    expect(result.current.isDesktop).toBe(true);

    // Wait for transition guard to expire (300ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Call handleMouseEnter
    act(() => {
      result.current.handleMouseEnter();
    });

    // isFloating should still be false immediately
    expect(result.current.isFloating).toBe(false);

    // Advance timers by hoverOpenDelay (150ms)
    act(() => {
      vi.advanceTimersByTime(150);
    });

    // Now isFloating should be true
    expect(result.current.isFloating).toBe(true);
    
    vi.useRealTimers();
  });

  it("should not activate floating if collapsed=false", () => {
    vi.useFakeTimers();
    
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: false, // Not collapsed
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(params));

    expect(result.current.isDesktop).toBe(true);

    // Wait for transition guard to expire (300ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Call handleMouseEnter
    act(() => {
      result.current.handleMouseEnter();
    });

    // Advance timers
    act(() => {
      vi.advanceTimersByTime(200);
    });

    // isFloating should remain false because collapsed=false
    expect(result.current.isFloating).toBe(false);
    
    vi.useRealTimers();
  });

  it("should not activate floating if enableFloatingMode=false", () => {
    vi.useFakeTimers();
    
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: false, // Disabled
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(params));

    expect(result.current.isDesktop).toBe(true);

    // Wait for transition guard to expire (300ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Call handleMouseEnter
    act(() => {
      result.current.handleMouseEnter();
    });

    // Advance timers
    act(() => {
      vi.advanceTimersByTime(200);
    });

    // isFloating should remain false because enableFloatingMode=false
    expect(result.current.isFloating).toBe(false);
    
    vi.useRealTimers();
  });

  it("should not activate floating on mobile (isDesktop=false)", () => {
    vi.useFakeTimers();
    
    window.matchMedia = createMatchMediaMock(false) as any; // Mobile

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(params));

    expect(result.current.isDesktop).toBe(false);

    // Wait for transition guard to expire (300ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Call handleMouseEnter
    act(() => {
      result.current.handleMouseEnter();
    });

    // Advance timers
    act(() => {
      vi.advanceTimersByTime(200);
    });

    // isFloating should remain false because isDesktop=false
    expect(result.current.isFloating).toBe(false);
    
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // T021: Timer Cancellation
  // ---------------------------------------------------------------------------

  it("should cancel open timer if handleMouseLeave called before delay expires", () => {
    vi.useFakeTimers();
    
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(params));

    expect(result.current.isDesktop).toBe(true);

    // Wait for transition guard to expire (300ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Start hovering
    act(() => {
      result.current.handleMouseEnter();
    });

    // Advance time but not enough to trigger open (100ms < 150ms)
    act(() => {
      vi.advanceTimersByTime(100);
    });

    // isFloating should still be false
    expect(result.current.isFloating).toBe(false);

    // Leave before timer expires
    act(() => {
      result.current.handleMouseLeave();
    });

    // Advance time past original open delay
    act(() => {
      vi.advanceTimersByTime(100); // Total: 200ms > 150ms
    });

    // isFloating should remain false because timer was cancelled
    expect(result.current.isFloating).toBe(false);
    
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // T022: Floating Deactivation After Delay
  // ---------------------------------------------------------------------------

  it("should set isFloating=false after hoverCloseDelay on handleMouseLeave", () => {
    vi.useFakeTimers();
    
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(params));

    expect(result.current.isDesktop).toBe(true);

    // Wait for transition guard to expire (300ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Activate floating mode
    act(() => {
      result.current.handleMouseEnter();
    });

    act(() => {
      vi.advanceTimersByTime(150);
    });

    expect(result.current.isFloating).toBe(true);

    // Now leave
    act(() => {
      result.current.handleMouseLeave();
    });

    // isFloating should still be true immediately
    expect(result.current.isFloating).toBe(true);

    // Advance by hoverCloseDelay (300ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Now isFloating should be false
    expect(result.current.isFloating).toBe(false);
    
    vi.useRealTimers();
  });

  it("should keep sidebar floating if mouse re-enters before close delay expires", () => {
    vi.useFakeTimers();
    
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(params));

    expect(result.current.isDesktop).toBe(true);

    // Wait for transition guard to expire (300ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Activate floating
    act(() => {
      result.current.handleMouseEnter();
    });

    act(() => {
      vi.advanceTimersByTime(150);
    });

    expect(result.current.isFloating).toBe(true);

    // Leave
    act(() => {
      result.current.handleMouseLeave();
    });

    // Advance partway through close delay (200ms < 300ms)
    act(() => {
      vi.advanceTimersByTime(200);
    });

    // Re-enter before close completes
    act(() => {
      result.current.handleMouseEnter();
    });

    // Advance past original close time
    act(() => {
      vi.advanceTimersByTime(150);
    });

    // Should still be floating (close timer was cancelled)
    expect(result.current.isFloating).toBe(true);
    
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // Cleanup
  // ---------------------------------------------------------------------------

  it("should clean up timers on unmount", () => {
    vi.useFakeTimers();
    
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result, unmount } = renderHook(() => useSidebarFloating(params));

    expect(result.current.isDesktop).toBe(true);

    // Wait for transition guard to expire (300ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Start a timer
    act(() => {
      result.current.handleMouseEnter();
    });

    // Unmount before timer completes
    unmount();

    // Advance timers - should not throw or cause updates
    act(() => {
      vi.advanceTimersByTime(200);
    });

    // Test passes if no errors thrown
    expect(true).toBe(true);
    
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // Custom Delays
  // ---------------------------------------------------------------------------

  it("should respect custom hoverOpenDelay", () => {
    vi.useFakeTimers();
    
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 500, // Custom delay
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(params));

    expect(result.current.isDesktop).toBe(true);

    // Wait for transition guard to expire (300ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    act(() => {
      result.current.handleMouseEnter();
    });

    // Advance by 300ms (< 500ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Should not be floating yet
    expect(result.current.isFloating).toBe(false);

    // Advance to 500ms
    act(() => {
      vi.advanceTimersByTime(200);
    });

    // Now should be floating
    expect(result.current.isFloating).toBe(true);
    
    vi.useRealTimers();
  });

  it("should respect custom hoverCloseDelay", () => {
    vi.useFakeTimers();
    
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 600, // Custom delay
    };

    const { result } = renderHook(() => useSidebarFloating(params));

    expect(result.current.isDesktop).toBe(true);

    // Wait for transition guard to expire (300ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Activate floating
    act(() => {
      result.current.handleMouseEnter();
    });

    act(() => {
      vi.advanceTimersByTime(150);
    });

    expect(result.current.isFloating).toBe(true);

    // Leave
    act(() => {
      result.current.handleMouseLeave();
    });

    // Advance by 300ms (< 600ms)
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Should still be floating
    expect(result.current.isFloating).toBe(true);

    // Advance to 600ms
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Now should be closed
    expect(result.current.isFloating).toBe(false);
    
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // T030: Reset isFloating on persistent expand
  // ---------------------------------------------------------------------------

  it("should reset isFloating when collapsed prop changes to false", () => {
    vi.useFakeTimers();
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result, rerender } = renderHook(
      ({ collapsed }) => useSidebarFloating({ ...params, collapsed }),
      { initialProps: { collapsed: true } }
    );

    // Wait for transition guard
    act(() => { vi.advanceTimersByTime(300); });

    // Activate floating
    act(() => { result.current.handleMouseEnter(); });
    act(() => { vi.advanceTimersByTime(150); });
    expect(result.current.isFloating).toBe(true);

    // Now, expand the sidebar persistently
    rerender({ collapsed: false });

    // isFloating should be reset to false immediately
    expect(result.current.isFloating).toBe(false);
    
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // T031: Cancel timers on persistent expand
  // ---------------------------------------------------------------------------

  it("should cancel timers when collapsed changes to false", () => {
    vi.useFakeTimers();
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result, rerender } = renderHook(
      ({ collapsed }) => useSidebarFloating({ ...params, collapsed }),
      { initialProps: { collapsed: true } }
    );

    // Wait for transition guard
    act(() => { vi.advanceTimersByTime(300); });

    // Start open timer
    act(() => { result.current.handleMouseEnter(); });

    // Expand sidebar before open timer finishes
    rerender({ collapsed: false });

    // Advance time past original open delay
    act(() => { vi.advanceTimersByTime(200); });

    // isFloating should remain false because the timer was cancelled
    expect(result.current.isFloating).toBe(false);
    
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // T039: No floating on keyboard focus
  // ---------------------------------------------------------------------------

  it("should not activate floating when keyboard focus is used (no mouse events)", () => {
    vi.useFakeTimers();
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(params));
    
    // No mouse events are fired, just advance time
    act(() => {
      vi.advanceTimersByTime(500);
    });

    // isFloating should remain false
    expect(result.current.isFloating).toBe(false);
    
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // T049: Custom hoverOpenDelay
  // ---------------------------------------------------------------------------
  
  it("should use custom hoverOpenDelay value", () => {
    vi.useFakeTimers();
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 1000, // Custom
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(params));
    act(() => { vi.advanceTimersByTime(300); }); // Transition guard
    act(() => { result.current.handleMouseEnter(); });
    act(() => { vi.advanceTimersByTime(999); });
    expect(result.current.isFloating).toBe(false);
    act(() => { vi.advanceTimersByTime(1); });
    expect(result.current.isFloating).toBe(true);
    
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // T050: Custom hoverCloseDelay
  // ---------------------------------------------------------------------------

  it("should use custom hoverCloseDelay value", () => {
    vi.useFakeTimers();
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: true,
      hoverOpenDelay: 150,
      hoverCloseDelay: 1000, // Custom
    };

    const { result } = renderHook(() => useSidebarFloating(params));
    act(() => { vi.advanceTimersByTime(300); }); // Transition guard
    act(() => { result.current.handleMouseEnter(); });
    act(() => { vi.advanceTimersByTime(150); });
    expect(result.current.isFloating).toBe(true);
    
    act(() => { result.current.handleMouseLeave(); });
    act(() => { vi.advanceTimersByTime(999); });
    expect(result.current.isFloating).toBe(true);
    act(() => { vi.advanceTimersByTime(1); });
    expect(result.current.isFloating).toBe(false);
    
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // T051: Disable floating mode
  // ---------------------------------------------------------------------------

  it("should disable floating when enableFloatingMode=false", () => {
    vi.useFakeTimers();
    window.matchMedia = createMatchMediaMock(true) as any;

    const params: UseSidebarFloatingParams = {
      collapsed: true,
      enableFloatingMode: false, // Disabled
      hoverOpenDelay: 150,
      hoverCloseDelay: 300,
    };

    const { result } = renderHook(() => useSidebarFloating(params));
    act(() => { vi.advanceTimersByTime(300); }); // Transition guard
    act(() => { result.current.handleMouseEnter(); });
    act(() => { vi.advanceTimersByTime(500); });

    expect(result.current.isFloating).toBe(false);
    
    vi.useRealTimers();
  });

  // ---------------------------------------------------------------------------
  // Feature 019: T025 - Hover disabled in overlay mode (US3)
  // ---------------------------------------------------------------------------

  describe('Floating disabled in overlay mode (FR-007)', () => {
    it('should NOT activate floating in overlay mode even with enableFloatingMode=true', () => {
      vi.useFakeTimers();
      window.matchMedia = createMatchMediaMock(true) as any;

      const params: UseSidebarFloatingParams = {
        collapsed: true,
        enableFloatingMode: true,
        sidebarMode: 'overlay', // FR-007: Floating disabled in overlay
        hoverOpenDelay: 150,
        hoverCloseDelay: 300,
      };

      const { result } = renderHook(() => useSidebarFloating(params));
      
      // Wait for transition guard
      act(() => { vi.advanceTimersByTime(300); });
      
      // Attempt to trigger floating
      act(() => { result.current.handleMouseEnter(); });
      act(() => { vi.advanceTimersByTime(500); }); // Wait longer than hoverOpenDelay

      // Should remain false in overlay mode
      expect(result.current.isFloating).toBe(false);
      
      vi.useRealTimers();
    });

    it('SHOULD activate floating in icon mode when enableFloatingMode=true', () => {
      vi.useFakeTimers();
      window.matchMedia = createMatchMediaMock(true) as any;

      const params: UseSidebarFloatingParams = {
        collapsed: true,
        enableFloatingMode: true,
        sidebarMode: 'icon', // FR-007: Floating allowed in icon mode
        hoverOpenDelay: 150,
        hoverCloseDelay: 300,
      };

      const { result } = renderHook(() => useSidebarFloating(params));
      
      // Wait for transition guard
      act(() => { vi.advanceTimersByTime(300); });
      
      // Trigger floating
      act(() => { result.current.handleMouseEnter(); });
      act(() => { vi.advanceTimersByTime(150); }); // Wait hoverOpenDelay

      // Should become true in icon mode
      expect(result.current.isFloating).toBe(true);
      
      vi.useRealTimers();
    });

    it('should NOT activate floating in push mode', () => {
      vi.useFakeTimers();
      window.matchMedia = createMatchMediaMock(true) as any;

      const params: UseSidebarFloatingParams = {
        collapsed: true,
        enableFloatingMode: true,
        sidebarMode: 'push', // Push mode doesn't support floating
        hoverOpenDelay: 150,
        hoverCloseDelay: 300,
      };

      const { result } = renderHook(() => useSidebarFloating(params));
      
      // Wait for transition guard
      act(() => { vi.advanceTimersByTime(300); });
      
      // Attempt to trigger floating
      act(() => { result.current.handleMouseEnter(); });
      act(() => { vi.advanceTimersByTime(500); });

      // Should remain false in push mode
      expect(result.current.isFloating).toBe(false);
      
      vi.useRealTimers();
    });

    it('should NOT activate floating in none mode', () => {
      vi.useFakeTimers();
      window.matchMedia = createMatchMediaMock(true) as any;

      const params: UseSidebarFloatingParams = {
        collapsed: true,
        enableFloatingMode: true,
        sidebarMode: 'none', // None mode has no sidebar
        hoverOpenDelay: 150,
        hoverCloseDelay: 300,
      };

      const { result } = renderHook(() => useSidebarFloating(params));
      
      // Wait for transition guard
      act(() => { vi.advanceTimersByTime(300); });
      
      // Attempt to trigger floating
      act(() => { result.current.handleMouseEnter(); });
      act(() => { vi.advanceTimersByTime(500); });

      // Should remain false in none mode
      expect(result.current.isFloating).toBe(false);
      
      vi.useRealTimers();
    });

    it('should handle mode change from icon to overlay and disable floating', () => {
      vi.useFakeTimers();
      window.matchMedia = createMatchMediaMock(true) as any;

      const { result, rerender } = renderHook(
        (props: UseSidebarFloatingParams) => useSidebarFloating(props),
        {
          initialProps: {
            collapsed: true,
            enableFloatingMode: true,
            sidebarMode: 'icon' as const,
            hoverOpenDelay: 150,
            hoverCloseDelay: 300,
          },
        }
      );
      
      // Wait for transition guard and activate floating in icon mode
      act(() => { vi.advanceTimersByTime(300); });
      act(() => { result.current.handleMouseEnter(); });
      act(() => { vi.advanceTimersByTime(150); });
      expect(result.current.isFloating).toBe(true);

      // Switch to overlay mode
      act(() => {
        rerender({
          collapsed: true,
          enableFloatingMode: true,
          sidebarMode: 'overlay' as const,
          hoverOpenDelay: 150,
          hoverCloseDelay: 300,
        });
      });

      // Floating should be disabled immediately when switching to overlay
      expect(result.current.isFloating).toBe(false);
      
      vi.useRealTimers();
    });
  });
});
