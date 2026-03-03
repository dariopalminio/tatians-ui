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

  it("renders persistent mode with sidebar visible and content layout", () => {
    renderWithMode("persistent");

    const sidebar = screen.getByTestId("sidebar-persistent");
    expect(sidebar).toHaveClass("ui-sidebar");
    expect(sidebar).toBeInTheDocument();

    const layout = screen.getByTestId("layout-persistent");
    expect(layout).toHaveClass("ui-app-layout--has-sider");
  });

  it("renders floating mode and exposes closeSidebar handler in context", () => {
    renderWithMode("floating", (ctx) => {
      expect(ctx?.sidebarMode).toBe("floating");
      expect(typeof ctx?.closeSidebar).toBe("function");
      act(() => ctx?.closeSidebar());
    });

    const sidebar = screen.getByTestId("sidebar-floating");
    expect(sidebar).toBeInTheDocument();
  });

  it("renders mini mode and keeps sidebar present (compact state)", () => {
    renderWithMode("mini");

    const sidebar = screen.getByTestId("sidebar-mini");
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

  it("closes floating sidebar when pressing Escape", async () => {
    let captured: LayoutContextValue | null = null;

    const Probe = () => {
      captured = useLayoutContext();
      return null;
    };

    render(
      <AppLayout hasSider sidebarMode="floating" testId="layout-floating">
        <Probe />
        <Sidebar collapsible testId="sidebar-floating">
          <nav>Navigation floating</nav>
        </Sidebar>
        <Content>Main Content</Content>
      </AppLayout>
    );

    expect(captured?.sidebarOpen).toBe(true);

    await act(async () => {
      await userEvent.keyboard("{Escape}");
    });

    expect(captured?.sidebarOpen).toBe(false);
    expect(screen.getByTestId("layout-floating")).toHaveClass("ui-app-layout--sidebar-closed");
  });

  it("closes floating sidebar when clicking backdrop", () => {
    render(
      <AppLayout hasSider sidebarMode="floating" testId="layout-floating">
        <Sidebar collapsible testId="sidebar-floating">
          <nav>Navigation floating</nav>
        </Sidebar>
        <Content>Main Content</Content>
      </AppLayout>
    );

    const backdrop = screen.getByTestId("ui-sidebar-backdrop");
    fireEvent.click(backdrop);

    expect(screen.getByTestId("layout-floating")).toHaveClass("ui-app-layout--sidebar-closed");
    expect(screen.queryByTestId("ui-sidebar-backdrop")).not.toBeInTheDocument();
  });

  it("toggles persistent mode and updates layout state (content reflow)", () => {
    let captured: LayoutContextValue | null = null;

    const Probe = () => {
      captured = useLayoutContext();
      return null;
    };

    render(
      <AppLayout hasSider sidebarMode="persistent" testId="layout-persistent">
        <Probe />
        <Sidebar collapsible testId="sidebar-persistent">
          <nav>Navigation persistent</nav>
        </Sidebar>
        <Content>Main Content</Content>
      </AppLayout>
    );

    const layout = screen.getByTestId("layout-persistent");
    expect(layout).toHaveClass("ui-app-layout--sidebar-open");

    act(() => captured?.toggleSidebar());

    expect(captured?.sidebarOpen).toBe(false);
    expect(layout).toHaveClass("ui-app-layout--sidebar-closed");
  });
});
