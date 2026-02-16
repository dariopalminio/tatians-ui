import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AppLayout } from "./AppLayout";
import { Content } from "../Content/Content";
import { Sidebar } from "../Sidebar/Sidebar";
import { Topbar } from "../Topbar/Topbar";
import { Footer } from "../Footer/Footer";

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
});
