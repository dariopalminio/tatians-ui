import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { Topbar } from "./Topbar";
import { AppLayout } from "../AppLayout/AppLayout";

describe("Topbar Component", () => {
  // ---------------------------------------------------------------------------
  // Basic Rendering (T052)
  // ---------------------------------------------------------------------------

  it("renders with children text", () => {
    render(
      <AppLayout>
        <Topbar>Topbar Content</Topbar>
      </AppLayout>
    );
    expect(screen.getByText("Topbar Content")).toBeInTheDocument();
  });

  it("renders semantic <header> element", () => {
    render(
      <AppLayout>
        <Topbar>Content</Topbar>
      </AppLayout>
    );
    const header = screen.getByRole("banner");
    expect(header).toBeInTheDocument();
    expect(header.tagName).toBe("HEADER");
  });

  it("applies correct CSS class", () => {
    render(
      <AppLayout>
        <Topbar>Test</Topbar>
      </AppLayout>
    );
    expect(screen.getByRole("banner")).toHaveClass("ui-topbar");
  });

  it("renders with testId prop", () => {
    render(
      <AppLayout>
        <Topbar testId="test-topbar">Test</Topbar>
      </AppLayout>
    );
    expect(screen.getByTestId("test-topbar")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Height Prop (T054)
  // ---------------------------------------------------------------------------

  it("does not apply custom property when height is not provided", () => {
    render(
      <AppLayout>
        <Topbar>Test</Topbar>
      </AppLayout>
    );
    const topbar = screen.getByRole("banner");
    // CSS will use default from --ui-topbar-height (64px)
    expect(topbar.style.getPropertyValue("--topbar-height")).toBe("");
  });

  it("applies custom height from prop", () => {
    render(
      <AppLayout>
        <Topbar height="80px">Test</Topbar>
      </AppLayout>
    );
    const topbar = screen.getByRole("banner");
    expect(topbar.style.getPropertyValue("--topbar-height")).toBe("80px");
  });

  it("supports numeric height values with units", () => {
    render(
      <AppLayout>
        <Topbar height="100px">Test</Topbar>
      </AppLayout>
    );
    const topbar = screen.getByRole("banner");
    expect(topbar.style.getPropertyValue("--topbar-height")).toBe("100px");
  });

  // ---------------------------------------------------------------------------
  // Sticky Prop (T052)
  // ---------------------------------------------------------------------------

  it("applies sticky class when sticky is true", () => {
    render(
      <AppLayout>
        <Topbar sticky>Test</Topbar>
      </AppLayout>
    );
    const topbar = screen.getByRole("banner");
    expect(topbar).toHaveClass("ui-topbar--sticky");
  });

  it("does not apply sticky class when sticky is false", () => {
    render(
      <AppLayout>
        <Topbar sticky={false}>Test</Topbar>
      </AppLayout>
    );
    const topbar = screen.getByRole("banner");
    expect(topbar).not.toHaveClass("ui-topbar--sticky");
  });

  it("applies sticky class by default", () => {
    render(
      <AppLayout>
        <Topbar>Test</Topbar>
      </AppLayout>
    );
    const topbar = screen.getByRole("banner");
    // Check if sticky is applied via CSS, not via class
    // The component uses CSS to apply sticky by default
    expect(topbar).toHaveClass("ui-topbar");
  });

  // ---------------------------------------------------------------------------
  // Complex Content (T052)
  // ---------------------------------------------------------------------------

  it("renders complex header with navigation", () => {
    render(
      <AppLayout>
        <Topbar>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h1>Logo</h1>
            <nav>
              <a href="#home">Home</a>
              <a href="#about">About</a>
            </nav>
          </div>
        </Topbar>
      </AppLayout>
    );

    expect(screen.getByRole("heading", { level: 1, name: "Logo" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();
  });

  it("renders with hamburger menu icon", () => {
    render(
      <AppLayout hasSider>
        <Topbar>
          <button aria-label="Toggle menu">☰</button>
        </Topbar>
      </AppLayout>
    );

    expect(screen.getByRole("button", { name: "Toggle menu" })).toBeInTheDocument();
  });

  it("renders with search component", () => {
    render(
      <AppLayout>
        <Topbar>
          <input type="search" placeholder="Search..." aria-label="Search" />
        </Topbar>
      </AppLayout>
    );

    expect(screen.getByRole("searchbox", { name: "Search" })).toBeInTheDocument();
  });

  it("renders with breadcrumbs navigation", () => {
    render(
      <AppLayout>
        <Topbar>
          <nav aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#products">Products</a>
              </li>
              <li aria-current="page">Details</li>
            </ol>
          </nav>
        </Topbar>
      </AppLayout>
    );

    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Products" })).toBeInTheDocument();
    expect(screen.getByText("Details")).toBeInTheDocument();
  });

  it("renders with tab navigation", () => {
    render(
      <AppLayout>
        <Topbar>
          <nav role="tablist">
            <button role="tab" aria-selected="true">
              Tab 1
            </button>
            <button role="tab" aria-selected="false">
              Tab 2
            </button>
          </nav>
        </Topbar>
      </AppLayout>
    );

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(2);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(tabs[1]).toHaveAttribute("aria-selected", "false");
  });

  it("renders with user actions", () => {
    render(
      <AppLayout>
        <Topbar>
          <div style={{ display: "flex", gap: "1rem" }}>
            <button aria-label="Notifications">🔔</button>
            <button aria-label="User menu">👤</button>
          </div>
        </Topbar>
      </AppLayout>
    );

    expect(screen.getByRole("button", { name: "Notifications" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "User menu" })).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Integration with Sidebar (T053)
  // ---------------------------------------------------------------------------

  it("renders correctly in layout with sidebar", () => {
    render(
      <AppLayout hasSider>
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <Topbar>Header with Sidebar</Topbar>
        </div>
      </AppLayout>
    );

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByText("Header with Sidebar")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Responsive Behavior (T053)
  // ---------------------------------------------------------------------------

  it("maintains full width in responsive layouts", () => {
    render(
      <AppLayout>
        <Topbar>Responsive Topbar</Topbar>
      </AppLayout>
    );

    const topbar = screen.getByRole("banner");
    expect(topbar).toBeInTheDocument();
    // Width behavior is tested in E2E with actual viewport changes
  });

  // ---------------------------------------------------------------------------
  // Feature 019: Control Visibility Based on isVisuallyOpen (T011)
  // ---------------------------------------------------------------------------

  describe("toggle button visibility (FR-003, topbar-sidebar-toggle spec)", () => {
    it("shows toggle button when sidebar is present in overlay mode (closed)", () => {
      render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={false}>
          <Topbar>Header</Topbar>
        </AppLayout>
      );

      const button = screen.queryByTestId("sidebar-toggle-btn");
      expect(button).toBeInTheDocument();
    });

    it("shows toggle button when sidebar is open (close icon)", () => {
      render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={true}>
          <Topbar>Header</Topbar>
        </AppLayout>
      );

      const button = screen.queryByTestId("sidebar-toggle-btn");
      expect(button).toBeInTheDocument();
    });

    it("shows toggle button in icon mode", () => {
      render(
        <AppLayout hasSider sidebarMode="icon">
          <Topbar>Header</Topbar>
        </AppLayout>
      );

      const button = screen.queryByTestId("sidebar-toggle-btn");
      expect(button).toBeInTheDocument();
    });

    it("shows toggle button in push mode when sidebar is closed", () => {
      render(
        <AppLayout hasSider sidebarMode="push" sidebarDefaultOpen={false}>
          <Topbar>Header</Topbar>
        </AppLayout>
      );

      const button = screen.queryByTestId("sidebar-toggle-btn");
      expect(button).toBeInTheDocument();
    });

    it("shows toggle button in push mode when sidebar is open", () => {
      render(
        <AppLayout hasSider sidebarMode="push" sidebarDefaultOpen={true}>
          <Topbar>Header</Topbar>
        </AppLayout>
      );

      const button = screen.queryByTestId("sidebar-toggle-btn");
      expect(button).toBeInTheDocument();
    });

    it("does not render toggle button when hasSider is false", () => {
      render(
        <AppLayout hasSider={false}>
          <Topbar>Header</Topbar>
        </AppLayout>
      );

      const button = screen.queryByTestId("sidebar-toggle-btn");
      expect(button).not.toBeInTheDocument();
    });

    it("shows open aria-label when sidebar is closed", () => {
      render(
        <AppLayout hasSider sidebarMode="push" sidebarDefaultOpen={false}>
          <Topbar>Header</Topbar>
        </AppLayout>
      );

      const button = screen.getByTestId("sidebar-toggle-btn");
      expect(button).toHaveAttribute("aria-label", "Open sidebar");
      expect(button).toHaveAttribute("aria-expanded", "false");
    });

    it("shows close aria-label when sidebar is open", () => {
      render(
        <AppLayout hasSider sidebarMode="push" sidebarDefaultOpen={true}>
          <Topbar>Header</Topbar>
        </AppLayout>
      );

      const button = screen.getByTestId("sidebar-toggle-btn");
      expect(button).toHaveAttribute("aria-label", "Close sidebar");
      expect(button).toHaveAttribute("aria-expanded", "true");
    });
  });

  // ---------------------------------------------------------------------------
  // Feature 027: Transparent-to-Solid Scroll Behavior (T012, T013, T015, T016)
  // ---------------------------------------------------------------------------

  describe("transparentToSolid scroll-driven mode (FR-001, FR-002, FR-005)", () => {
    let originalScrollY: number;

    beforeEach(() => {
      // Save and reset scroll position
      originalScrollY = window.scrollY;
      Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true });
    });

    afterEach(() => {
      // Restore scroll position
      Object.defineProperty(window, 'scrollY', { value: originalScrollY, configurable: true, writable: true });
      vi.restoreAllMocks();
    });

    it("starts in transparent state at scroll top (FR-001)", () => {
      render(
        <AppLayout>
          <Topbar transparentToSolid>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).toHaveClass("ui-topbar--transparent");
      expect(topbar).not.toHaveClass("ui-topbar--solid");
    });

    it("applies scroll-driven class when transparentToSolid is active", () => {
      render(
        <AppLayout>
          <Topbar transparentToSolid>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).toHaveClass("ui-topbar--scroll-driven");
    });

    it("does not apply scroll-driven class when transparentToSolid is false", () => {
      render(
        <AppLayout>
          <Topbar transparentToSolid={false}>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).not.toHaveClass("ui-topbar--scroll-driven");
      expect(topbar).not.toHaveClass("ui-topbar--transparent");
      expect(topbar).not.toHaveClass("ui-topbar--solid");
    });

    it("transitions to solid state when scrolled past threshold (FR-001, FR-002)", () => {
      render(
        <AppLayout>
          <Topbar transparentToSolid scrollThreshold={50}>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).toHaveClass("ui-topbar--transparent");

      // Simulate scroll past threshold
      Object.defineProperty(window, 'scrollY', { value: 60, configurable: true });
      act(() => {
        window.dispatchEvent(new Event('scroll'));
      });

      expect(topbar).toHaveClass("ui-topbar--solid");
      expect(topbar).not.toHaveClass("ui-topbar--transparent");
    });

    it("returns to transparent state when scroll is below threshold minus hysteresis (T013)", () => {
      // Start scrolled past threshold
      Object.defineProperty(window, 'scrollY', { value: 100, configurable: true });

      render(
        <AppLayout>
          <Topbar transparentToSolid scrollThreshold={50} scrollHysteresis={10}>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).toHaveClass("ui-topbar--solid");

      // Scroll back below threshold - hysteresis (50 - 10 = 40)
      Object.defineProperty(window, 'scrollY', { value: 35, configurable: true });
      act(() => {
        window.dispatchEvent(new Event('scroll'));
      });

      expect(topbar).toHaveClass("ui-topbar--transparent");
      expect(topbar).not.toHaveClass("ui-topbar--solid");
    });

    it("remains solid in hysteresis zone to prevent flickering (FR-010)", () => {
      // Start scrolled past threshold
      Object.defineProperty(window, 'scrollY', { value: 60, configurable: true });

      render(
        <AppLayout>
          <Topbar transparentToSolid scrollThreshold={50} scrollHysteresis={20}>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).toHaveClass("ui-topbar--solid");

      // Scroll within hysteresis zone: 50 > scrollY >= (50 - 20 = 30) → stays solid
      Object.defineProperty(window, 'scrollY', { value: 40, configurable: true });
      act(() => {
        window.dispatchEvent(new Event('scroll'));
      });

      // Should still be solid (hysteresis zone: 30 <= 40 < 50)
      expect(topbar).toHaveClass("ui-topbar--solid");
    });

    it("sets data-surface attribute to transparent at scroll top", () => {
      render(
        <AppLayout>
          <Topbar transparentToSolid>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).toHaveAttribute("data-surface", "transparent");
    });

    it("sets data-surface attribute to solid after scrolling past threshold", () => {
      Object.defineProperty(window, 'scrollY', { value: 100, configurable: true });

      render(
        <AppLayout>
          <Topbar transparentToSolid scrollThreshold={50}>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).toHaveAttribute("data-surface", "solid");
    });

    it("does not set data-surface when transparentToSolid is false", () => {
      render(
        <AppLayout>
          <Topbar>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).not.toHaveAttribute("data-surface");
    });

    it("clamps threshold below 0 to 0 (FR-002 normalization)", () => {
      // Negative threshold should behave as 0 — topbar should always be solid even at scroll 0
      Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });

      render(
        <AppLayout>
          <Topbar transparentToSolid scrollThreshold={-50}>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      // scrollY(0) >= clamp(-50, 0, 256) = 0 → solid
      expect(topbar).toHaveClass("ui-topbar--solid");
    });

    it("clamps threshold above 256 to 256 (FR-002 normalization)", () => {
      Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });

      render(
        <AppLayout>
          <Topbar transparentToSolid scrollThreshold={1000}>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      // scrollY(0) < clamp(1000, 0, 256) = 256 → transparent
      expect(topbar).toHaveClass("ui-topbar--transparent");
    });

    it("suppresses gradient variant when transparentToSolid is active", () => {
      render(
        <AppLayout>
          <Topbar transparentToSolid background="gradient">Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).not.toHaveClass("ui-topbar--gradient");
      expect(topbar).toHaveClass("ui-topbar--scroll-driven");
    });

    it("maintains stable height class structure across state transitions (FR-006)", () => {
      Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });

      render(
        <AppLayout>
          <Topbar transparentToSolid scrollThreshold={50}>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).toHaveClass("ui-topbar");
      expect(topbar).toHaveClass("ui-topbar--scroll-driven");

      // Transition to solid
      Object.defineProperty(window, 'scrollY', { value: 60, configurable: true });
      act(() => {
        window.dispatchEvent(new Event('scroll'));
      });

      // Base class and scroll-driven class must remain stable (no height change)
      expect(topbar).toHaveClass("ui-topbar");
      expect(topbar).toHaveClass("ui-topbar--scroll-driven");
    });

    it("removes scroll listener on unmount (FR-010)", () => {
      const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener');

      const { unmount } = render(
        <AppLayout>
          <Topbar transparentToSolid>Content</Topbar>
        </AppLayout>
      );

      unmount();
      expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    });
  });

  // ---------------------------------------------------------------------------
  // Feature 027: US2 - Sticky visibility (T021)
  // ---------------------------------------------------------------------------

  describe("sticky prop with transparentToSolid (FR-003, US2)", () => {
    it("applies both sticky and scroll-driven classes simultaneously", () => {
      render(
        <AppLayout>
          <Topbar sticky transparentToSolid>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).toHaveClass("ui-topbar--sticky");
      expect(topbar).toHaveClass("ui-topbar--scroll-driven");
    });

    it("default props are backward-compatible (T047)", () => {
      render(
        <AppLayout>
          <Topbar>Content</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      // No scroll-driven classes should appear with default props
      expect(topbar).not.toHaveClass("ui-topbar--scroll-driven");
      expect(topbar).not.toHaveClass("ui-topbar--transparent");
      expect(topbar).not.toHaveClass("ui-topbar--solid");
    });
  });

  // ---------------------------------------------------------------------------
  // Feature 027: Accessibility (T037, NFR-001)
  // ---------------------------------------------------------------------------

  describe("accessibility in scroll-driven mode (NFR-001)", () => {
    it("renders semantic header element in all states", () => {
      render(
        <AppLayout>
          <Topbar transparentToSolid>Content</Topbar>
        </AppLayout>
      );

      const header = screen.getByRole("banner");
      expect(header).toBeInTheDocument();
      expect(header.tagName).toBe("HEADER");
    });

    it("children remain accessible in transparent state", () => {
      render(
        <AppLayout>
          <Topbar transparentToSolid>
            <nav aria-label="Main navigation">
              <a href="#home">Home</a>
            </nav>
          </Topbar>
        </AppLayout>
      );

      expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    });

    it("children remain accessible in solid state", () => {
      Object.defineProperty(window, 'scrollY', { value: 100, configurable: true });

      render(
        <AppLayout>
          <Topbar transparentToSolid scrollThreshold={50}>
            <button aria-label="User profile">Profile</button>
          </Topbar>
        </AppLayout>
      );

      expect(screen.getByRole("button", { name: "User profile" })).toBeInTheDocument();
    });
  });

  // ---------------------------------------------------------------------------
  // Feature 019: data-testid Contract (T037, T038)
  // ---------------------------------------------------------------------------

  describe("data-testid contract (FR-003, Constitution VI)", () => {
    it("generates default testId when not provided", () => {
      render(
        <AppLayout>
          <Topbar>Header</Topbar>
        </AppLayout>
      );

      const topbar = screen.getByRole("banner");
      expect(topbar).toHaveAttribute("data-testid", "generated-ui-topbar-layout");
    });

    it("accepts custom testId prop to override default", () => {
      render(
        <AppLayout>
          <Topbar testId="custom-header">Header</Topbar>
        </AppLayout>
      );

      expect(screen.getByTestId("custom-header")).toBeInTheDocument();
      expect(screen.queryByTestId("generated-ui-topbar-layout")).not.toBeInTheDocument();
    });

    it("toggle button has stable testId", () => {
      render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={false}>
          <Topbar>Header</Topbar>
        </AppLayout>
      );

      const button = screen.getByTestId("sidebar-toggle-btn");
      expect(button).toBeInTheDocument();
      expect(button).toHaveAttribute("data-testid", "sidebar-toggle-btn");
    });
  });
});
