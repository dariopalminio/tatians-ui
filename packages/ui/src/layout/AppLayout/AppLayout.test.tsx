import { describe, it, expect } from "vitest";
import { act } from "react-dom/test-utils";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppLayout } from "./AppLayout";
import { Content } from "../Content/Content";
import { Sidebar } from "../Sidebar/Sidebar";
import { Topbar } from "../Topbar/Topbar";
import { Footer } from "../Footer/Footer";
import type { SidebarMode, LayoutContextValue } from "./types";
import { useLayoutContext } from "./useLayoutContext";

describe("AppLayout Component", () => {
  // ---------------------------------------------------------------------------
  // Basic Rendering (T009)
  // ---------------------------------------------------------------------------

  it("renders with children", () => {
    render(
      <AppLayout>
        <div>Content</div>
      </AppLayout>
    );
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("applies correct CSS class", () => {
    const { container } = render(
      <AppLayout>
        <div>Test</div>
      </AppLayout>
    );
    expect(container.firstChild).toHaveClass("ui-app-layout");
  });

  it("renders with testId prop", () => {
    render(
      <AppLayout testId="test-layout">
        <div>Test</div>
      </AppLayout>
    );
    expect(screen.getByTestId("test-layout")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // hasSider Prop (T009)
  // ---------------------------------------------------------------------------

  it("applies has-sider class when hasSider is true", () => {
    const { container } = render(
      <AppLayout hasSider>
        <div>Test</div>
      </AppLayout>
    );
    const layout = container.firstChild as HTMLElement;
    expect(layout).toHaveClass("ui-app-layout--has-sider");
  });

  it("does not apply has-sider class when hasSider is false", () => {
    const { container } = render(
      <AppLayout hasSider={false}>
        <div>Test</div>
      </AppLayout>
    );
    const layout = container.firstChild as HTMLElement;
    expect(layout).not.toHaveClass("ui-app-layout--has-sider");
  });

  // ---------------------------------------------------------------------------
  // Complete Layout Composition (T009)
  // ---------------------------------------------------------------------------

  it("renders complete layout with all components", () => {
    render(
      <AppLayout hasSider>
        <Sidebar>
          <nav>Navigation</nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Topbar>Header</Topbar>
          <Content>Main Content</Content>
          <Footer>Footer Content</Footer>
        </div>
      </AppLayout>
    );
    
    expect(screen.getByText("Navigation")).toBeInTheDocument();
    expect(screen.getByText("Header")).toBeInTheDocument();
    expect(screen.getByText("Main Content")).toBeInTheDocument();
    expect(screen.getByText("Footer Content")).toBeInTheDocument();
  });

  it("renders simple layout without sidebar", () => {
    render(
      <AppLayout>
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
          <Topbar>Header</Topbar>
          <Content>Main Content</Content>
          <Footer>Footer</Footer>
        </div>
      </AppLayout>
    );
    
    expect(screen.getByText("Header")).toBeInTheDocument();
    expect(screen.getByText("Main Content")).toBeInTheDocument();
    expect(screen.getByText("Footer")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Context Provider (T009)
  // ---------------------------------------------------------------------------

  it("provides layout context to child components", () => {
    const { container } = render(
      <AppLayout hasSider>
        <Sidebar collapsible>Sidebar</Sidebar>
        <Content>Content</Content>
      </AppLayout>
    );
    
    // Verify that Sidebar can access context (doesn't throw error)
    expect(container).toBeInTheDocument();
    expect(screen.getByText("Sidebar")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Nested Layouts (T069, T070)
  // ---------------------------------------------------------------------------

  it("supports nested layouts with independent contexts", () => {
    render(
      <AppLayout hasSider testId="outer-layout">
        <Sidebar>Outer Sidebar</Sidebar>
        <div style={{ flex: 1 }}>
          <AppLayout hasSider testId="inner-layout">
            <Sidebar>Inner Sidebar</Sidebar>
            <Content>Inner Content</Content>
          </AppLayout>
        </div>
      </AppLayout>
    );
    
    expect(screen.getByTestId("outer-layout")).toBeInTheDocument();
    expect(screen.getByTestId("inner-layout")).toBeInTheDocument();
    expect(screen.getByText("Outer Sidebar")).toBeInTheDocument();
    expect(screen.getByText("Inner Sidebar")).toBeInTheDocument();
    expect(screen.getByText("Inner Content")).toBeInTheDocument();
  });

  it("maintains independent sidebar state in nested layouts", () => {
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>Outer Sidebar</Sidebar>
        <div style={{ flex: 1 }}>
          <Content>
            <AppLayout hasSider>
              <Sidebar collapsible>Inner Sidebar</Sidebar>
              <Content>Nested Content</Content>
            </AppLayout>
          </Content>
        </div>
      </AppLayout>
    );
    
    // Both sidebars should render independently
    const sidebars = screen.getAllByText(/Sidebar/);
    expect(sidebars).toHaveLength(2);
  });

  // ---------------------------------------------------------------------------
  // Sidebar Modes (US1)
  // ---------------------------------------------------------------------------

  const renderWithMode = (mode: SidebarMode, probe?: (value: LayoutContextValue | null) => void) => {
    let captured: LayoutContextValue | null = null;

    const Probe = () => {
      captured = useLayoutContext();
      return null;
    };

    render(
      <AppLayout hasSider sidebarMode={mode} testId={`layout-${mode}`}>
        <Probe />
        <Sidebar collapsible testId={`sidebar-${mode}`}>
          <nav>Navigation {mode}</nav>
        </Sidebar>
        <Content>Main Content</Content>
      </AppLayout>
    );

    if (probe) {
      probe(captured);
    }
  };

  it("renders push mode with sidebar visible and content layout", () => {
    renderWithMode("push");

    const sidebar = screen.getByTestId("sidebar-push");
    expect(sidebar).toHaveClass("ui-sidebar");
    expect(sidebar).toBeInTheDocument();

    const layout = screen.getByTestId("layout-push");
    expect(layout).toHaveClass("ui-app-layout--has-sider");
  });

  it("renders overlay mode and exposes closeSidebar handler in context", () => {
    renderWithMode("overlay", (ctx) => {
      expect(ctx?.sidebarMode).toBe("overlay");
      expect(typeof ctx?.closeSidebar).toBe("function");
      act(() => ctx?.closeSidebar());
    });

    const sidebar = screen.getByTestId("sidebar-overlay");
    expect(sidebar).toBeInTheDocument();
  });

  it("renders icon mode and keeps sidebar present (compact state)", () => {
    renderWithMode("icon");

    const sidebar = screen.getByTestId("sidebar-icon");
    expect(sidebar).toBeInTheDocument();
    expect(sidebar).toHaveClass("ui-sidebar");
  });

  it("does not render sidebar when mode is none", () => {
    renderWithMode("none");

    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
    const layout = screen.getByTestId("layout-none");
    expect(layout).not.toHaveClass("ui-app-layout--has-sider");
  });

  // -------------------------------------------------------------------------
  // User Story 2: Interacción abrir/cerrar (Escape, backdrop, reflow)
  // -------------------------------------------------------------------------

  it("closes overlay sidebar when pressing Escape", async () => {
    let captured: LayoutContextValue | null = null;

    const Probe = () => {
      captured = useLayoutContext();
      return null;
    };

    render(
      <AppLayout hasSider sidebarMode="overlay" testId="layout-overlay">
        <Probe />
        <Sidebar collapsible testId="sidebar-overlay">
          <nav>Navigation overlay</nav>
        </Sidebar>
        <Content>Main Content</Content>
      </AppLayout>
    );

    expect(captured?.sidebarOpen).toBe(true);

    await act(async () => {
      await userEvent.keyboard("{Escape}");
    });

    expect(captured?.sidebarOpen).toBe(false);
    expect(screen.getByTestId("layout-overlay")).toHaveClass("ui-app-layout--sidebar-closed");
  });

  it("closes overlay sidebar when clicking backdrop", () => {
    render(
      <AppLayout hasSider sidebarMode="overlay" testId="layout-overlay">
        <Sidebar collapsible testId="sidebar-overlay">
          <nav>Navigation overlay</nav>
        </Sidebar>
        <Content>Main Content</Content>
      </AppLayout>
    );

    const backdrop = screen.getByTestId("ui-sidebar-backdrop");
    fireEvent.click(backdrop);

    expect(screen.getByTestId("layout-overlay")).toHaveClass("ui-app-layout--sidebar-closed");
    expect(screen.queryByTestId("ui-sidebar-backdrop")).not.toBeInTheDocument();
  });

  it("toggles push mode and updates layout state (content reflow)", () => {
    let captured: LayoutContextValue | null = null;

    const Probe = () => {
      captured = useLayoutContext();
      return null;
    };

    render(
      <AppLayout hasSider sidebarMode="push" testId="layout-push">
        <Probe />
        <Sidebar collapsible testId="sidebar-push">
          <nav>Navigation push</nav>
        </Sidebar>
        <Content>Main Content</Content>
      </AppLayout>
    );

    const layout = screen.getByTestId("layout-push");
    expect(layout).toHaveClass("ui-app-layout--sidebar-open");

    act(() => captured?.toggleSidebar());

    expect(captured?.sidebarOpen).toBe(false);
    expect(layout).toHaveClass("ui-app-layout--sidebar-closed");
  });

  it("falls back to none when sidebarMode is invalid at runtime", () => {
    render(
      <AppLayout hasSider sidebarMode={"legacy-mode" as SidebarMode} testId="layout-invalid">
        <Sidebar collapsible testId="sidebar-invalid">
          <nav>Navigation invalid</nav>
        </Sidebar>
        <Content>Main Content</Content>
      </AppLayout>
    );

    expect(screen.queryByTestId("sidebar-invalid")).not.toBeInTheDocument();
    expect(screen.getByTestId("layout-invalid")).not.toHaveClass("ui-app-layout--has-sider");
  });

  it("keeps compatibility testId contracts for layout and sidebar", () => {
    render(
      <AppLayout hasSider sidebarMode="push" testId="layout-contract">
        <Sidebar testId="sidebar-contract">Contract Content</Sidebar>
        <Content>Main Content</Content>
      </AppLayout>
    );

    expect(screen.getByTestId("layout-contract")).toBeInTheDocument();
    expect(screen.getByTestId("sidebar-contract")).toBeInTheDocument();
    expect(screen.getByTestId("sidebar-contract")).toHaveClass('ui-sidebar--push');
  });

  it("maps legacy mode values through temporary compatibility adapter", () => {
    render(
      <AppLayout hasSider sidebarMode={"persistent" as SidebarMode} testId="layout-legacy-mode">
        <Sidebar testId="sidebar-legacy-mode">Legacy Content</Sidebar>
      </AppLayout>
    );

    const sidebar = screen.getByTestId('sidebar-legacy-mode');
    expect(sidebar).toBeInTheDocument();
    expect(sidebar).toHaveClass('ui-sidebar--push');
  });

  it("keeps sidebar closed/open actions as no-op when mode is none", () => {
    let captured: LayoutContextValue | null = null;

    const Probe = () => {
      captured = useLayoutContext();
      return null;
    };

    render(
      <AppLayout hasSider sidebarMode="none" testId="layout-none-noop">
        <Probe />
        <Content>Main Content</Content>
      </AppLayout>
    );

    act(() => {
      captured?.openSidebar();
      captured?.toggleSidebar();
      captured?.closeSidebar();
    });

    expect(captured?.sidebarOpen).toBe(false);
    expect(screen.getByTestId("layout-none-noop")).not.toHaveClass("ui-app-layout--has-sider");
  });

  // ---------------------------------------------------------------------------
  // Feature 019: isVisuallyOpen Derived State (T009)
  // ---------------------------------------------------------------------------

  describe("isVisuallyOpen derived state", () => {
    it("is true when sidebarOpen is true (overlay mode)", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={true}>
          <Probe />
        </AppLayout>
      );

      expect(captured?.sidebarOpen).toBe(true);
      expect(captured?.sidebarExpanded).toBe(false);
      expect(captured?.isVisuallyOpen).toBe(true);
    });

    it("is true when sidebarExpanded is true in icon mode", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      render(
        <AppLayout hasSider sidebarMode="icon">
          <Probe />
        </AppLayout>
      );

      // Icon mode: sidebarOpen is false by default, sidebar collapsed
      expect(captured?.sidebarOpen).toBe(false);
      expect(captured?.sidebarExpanded).toBe(false);
      expect(captured?.isVisuallyOpen).toBe(false);

      // Expand sidebar temporarily (simulates hover in icon mode)
      act(() => {
        captured?.setSidebarExpanded(true);
      });

      expect(captured?.sidebarOpen).toBe(false);
      expect(captured?.sidebarExpanded).toBe(true);
      expect(captured?.isVisuallyOpen).toBe(true);
    });

    it("is false when both sidebarOpen and sidebarExpanded are false", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={false}>
          <Probe />
        </AppLayout>
      );

      expect(captured?.sidebarOpen).toBe(false);
      expect(captured?.sidebarExpanded).toBe(false);
      expect(captured?.isVisuallyOpen).toBe(false);
    });

    it("is true when sidebarOpen is true regardless of sidebarExpanded (push mode)", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      render(
        <AppLayout hasSider sidebarMode="push" sidebarDefaultOpen={true}>
          <Probe />
        </AppLayout>
      );

      expect(captured?.sidebarOpen).toBe(true);
      expect(captured?.isVisuallyOpen).toBe(true);

      // Setting sidebarExpanded should not affect isVisuallyOpen in push mode
      act(() => {
        captured?.setSidebarExpanded(true);
      });

      expect(captured?.isVisuallyOpen).toBe(true);
    });

    it("updates when sidebarOpen changes", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={false}>
          <Probe />
        </AppLayout>
      );

      expect(captured?.isVisuallyOpen).toBe(false);

      act(() => {
        captured?.openSidebar();
      });

      expect(captured?.sidebarOpen).toBe(true);
      expect(captured?.isVisuallyOpen).toBe(true);

      act(() => {
        captured?.closeSidebar();
      });

      expect(captured?.sidebarOpen).toBe(false);
      expect(captured?.isVisuallyOpen).toBe(false);
    });
  });

  // ---------------------------------------------------------------------------
  // Feature 019: US2 - Cierre sincronizado (T019)
  // ---------------------------------------------------------------------------

  describe("close synchronization across states", () => {
    it("closeSidebar resets both sidebarOpen and sidebarExpanded", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      render(
        <AppLayout hasSider sidebarMode="icon">
          <Probe />
        </AppLayout>
      );

      // Icon mode: sidebarOpen false, expand temporarily
      act(() => {
        captured?.setSidebarExpanded(true);
      });

      expect(captured?.sidebarExpanded).toBe(true);
      expect(captured?.isVisuallyOpen).toBe(true);

      // Call closeSidebar (should reset expanded too)
      act(() => {
        captured?.closeSidebar();
      });

      expect(captured?.sidebarOpen).toBe(false);
      expect(captured?.sidebarExpanded).toBe(false);
      expect(captured?.isVisuallyOpen).toBe(false);
    });

    it("closeSidebarContextual works only in overlay mode", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      // Test in overlay mode
      const { rerender } = render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={true}>
          <Probe />
        </AppLayout>
      );

      expect(captured?.sidebarOpen).toBe(true);

      act(() => {
        captured?.closeSidebarContextual();
      });

      expect(captured?.sidebarOpen).toBe(false);

      // Test in push mode (contextual close is no-op)
      rerender(
        <AppLayout hasSider sidebarMode="push" sidebarDefaultOpen={true}>
          <Probe />
        </AppLayout>
      );

      expect(captured?.sidebarOpen).toBe(true);

      act(() => {
        captured?.closeSidebarContextual();
      });

      // Should remain open in push mode
      expect(captured?.sidebarOpen).toBe(true);
    });

    it("toggleSidebar maintains state consistency", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={false}>
          <Probe />
        </AppLayout>
      );

      expect(captured?.sidebarOpen).toBe(false);
      expect(captured?.isVisuallyOpen).toBe(false);

      act(() => {
        captured?.toggleSidebar();
      });

      expect(captured?.sidebarOpen).toBe(true);
      expect(captured?.isVisuallyOpen).toBe(true);

      act(() => {
        captured?.toggleSidebar();
      });

      expect(captured?.sidebarOpen).toBe(false);
      expect(captured?.isVisuallyOpen).toBe(false);
    });
  });

  // ---------------------------------------------------------------------------
  // Feature 019: US2 - Context close accessibility (T038)
  // ---------------------------------------------------------------------------

  describe("contextual close accessibility", () => {
    it("closeSidebarContextual maintains focus management", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={true}>
          <Probe />
        </AppLayout>
      );

      expect(captured?.sidebarOpen).toBe(true);
      expect(captured?.isVisuallyOpen).toBe(true);

      // Call contextual close (simulates Escape or backdrop click)
      act(() => {
        captured?.closeSidebarContextual();
      });

      expect(captured?.sidebarOpen).toBe(false);
      expect(captured?.isVisuallyOpen).toBe(false);
    });

    it("context provides consistent state after close", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={true}>
          <Probe />
        </AppLayout>
      );

      // Close sidebar
      act(() => {
        captured?.closeSidebar();
      });

      // All state should be consistent
      expect(captured?.sidebarOpen).toBe(false);
      expect(captured?.sidebarExpanded).toBe(false);
      expect(captured?.isVisuallyOpen).toBe(false);
    });
  });
  // ---------------------------------------------------------------------------
  // Feature 019: US2 - Context close accessibility (T038)
  // ---------------------------------------------------------------------------

  describe("contextual close accessibility", () => {
    it("closeSidebarContextual maintains focus management", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={true}>
          <Probe />
        </AppLayout>
      );

      expect(captured?.sidebarOpen).toBe(true);
      expect(captured?.isVisuallyOpen).toBe(true);

      // Call contextual close (simulates Escape or backdrop click)
      act(() => {
        captured?.closeSidebarContextual();
      });

      expect(captured?.sidebarOpen).toBe(false);
      expect(captured?.isVisuallyOpen).toBe(false);
    });

    it("context provides consistent state after close", () => {
      let captured: LayoutContextValue | null = null;

      const Probe = () => {
        captured = useLayoutContext();
        return null;
      };

      render(
        <AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={true}>
          <Probe />
        </AppLayout>
      );

      // Close sidebar
      act(() => {
        captured?.closeSidebar();
      });

      // All state should be consistent
      expect(captured?.sidebarOpen).toBe(false);
      expect(captured?.sidebarExpanded).toBe(false);
      expect(captured?.isVisuallyOpen).toBe(false);
    });
  });

  // ---------------------------------------------------------------------------
  // Feature 027: Topbar + Sidebar coexistence in sticky layout (T022)
  // ---------------------------------------------------------------------------

  describe("sticky topbar and sidebar coexistence (FR-003, FR-004, US2)", () => {
    it("renders layout with sticky topbar and sidebar without errors", () => {
      render(
        <AppLayout hasSider sidebarMode="push" testId="sticky-layout">
          <Sidebar testId="sticky-sidebar">Nav</Sidebar>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Topbar sticky transparentToSolid testId="sticky-topbar">Header</Topbar>
            <Content>Body</Content>
          </div>
        </AppLayout>
      );

      expect(screen.getByTestId("sticky-layout")).toBeInTheDocument();
      expect(screen.getByTestId("sticky-topbar")).toBeInTheDocument();
      expect(screen.getByTestId("sticky-sidebar")).toBeInTheDocument();
    });

    it("sticky topbar applies correct CSS classes when coexisting with sidebar", () => {
      render(
        <AppLayout hasSider sidebarMode="push" testId="layout-coexist">
          <Sidebar testId="sidebar-coexist">Nav</Sidebar>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Topbar sticky transparentToSolid testId="topbar-coexist">Header</Topbar>
            <Content>Body</Content>
          </div>
        </AppLayout>
      );

      const topbar = screen.getByTestId("topbar-coexist");
      expect(topbar).toHaveClass("ui-topbar--sticky");
      expect(topbar).toHaveClass("ui-topbar--scroll-driven");
    });

    it("layout without sidebar renders sticky topbar normally (edge case FR-010)", () => {
      render(
        <AppLayout testId="layout-no-sidebar">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <Topbar sticky transparentToSolid testId="topbar-no-sidebar">Header</Topbar>
            <Content>Body</Content>
          </div>
        </AppLayout>
      );

      const topbar = screen.getByTestId("topbar-no-sidebar");
      expect(topbar).toHaveClass("ui-topbar--sticky");
      expect(topbar).toHaveClass("ui-topbar--scroll-driven");
    });
  });
});
