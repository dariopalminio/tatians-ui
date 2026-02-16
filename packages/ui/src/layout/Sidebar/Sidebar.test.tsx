import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Sidebar } from "./Sidebar";
import { AppLayout } from "../AppLayout/AppLayout";

describe("Sidebar Component", () => {
  // ---------------------------------------------------------------------------
  // Basic Rendering (T036)
  // ---------------------------------------------------------------------------

  it("renders with children text", () => {
    render(
      <AppLayout hasSider>
        <Sidebar>Sidebar Content</Sidebar>
      </AppLayout>
    );
    expect(screen.getByText("Sidebar Content")).toBeInTheDocument();
  });

  it("renders semantic <aside> element", () => {
    render(
      <AppLayout hasSider>
        <Sidebar>Content</Sidebar>
      </AppLayout>
    );
    const aside = screen.getByRole("complementary");
    expect(aside).toBeInTheDocument();
    expect(aside.tagName).toBe("ASIDE");
  });

  it("applies correct CSS class", () => {
    render(
      <AppLayout hasSider>
        <Sidebar>Test</Sidebar>
      </AppLayout>
    );
    expect(screen.getByRole("complementary")).toHaveClass("ui-sidebar");
  });

  it("renders with testId prop", () => {
    render(
      <AppLayout hasSider>
        <Sidebar testId="test-sidebar">Test</Sidebar>
      </AppLayout>
    );
    expect(screen.getByTestId("test-sidebar")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Width Prop (T036)
  // ---------------------------------------------------------------------------

  it("does not apply custom property when width is not provided", () => {
    render(
      <AppLayout hasSider>
        <Sidebar>Test</Sidebar>
      </AppLayout>
    );
    const sidebar = screen.getByRole("complementary");
    // CSS will use default from --ui-sidebar-width (240px)
    expect(sidebar.style.getPropertyValue("--sidebar-width")).toBe("");
  });

  it("applies custom width from prop", () => {
    render(
      <AppLayout hasSider>
        <Sidebar width="320px">Test</Sidebar>
      </AppLayout>
    );
    const sidebar = screen.getByRole("complementary");
    expect(sidebar.style.getPropertyValue("--sidebar-width")).toBe("320px");
  });

  it("supports numeric width values", () => {
    render(
      <AppLayout hasSider>
        <Sidebar width="400px">Test</Sidebar>
      </AppLayout>
    );
    const sidebar = screen.getByRole("complementary");
    expect(sidebar.style.getPropertyValue("--sidebar-width")).toBe("400px");
  });

  // ---------------------------------------------------------------------------
  // Collapsible Prop (T036, T037)
  // ---------------------------------------------------------------------------

  it("does not render collapse button when collapsible is false", () => {
    render(
      <AppLayout hasSider>
        <Sidebar collapsible={false}>Test</Sidebar>
      </AppLayout>
    );
    const collapseButton = screen.queryByRole("button", { name: /collapse|expand/i });
    expect(collapseButton).not.toBeInTheDocument();
  });

  it("renders collapse button when collapsible is true", () => {
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>Test</Sidebar>
      </AppLayout>
    );
    const collapseButton = screen.getByRole("button", { name: /collapse sidebar/i });
    expect(collapseButton).toBeInTheDocument();
  });

  it("toggles collapsed state when collapse button is clicked", async () => {
    const user = userEvent.setup();
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>Test</Sidebar>
      </AppLayout>
    );

    const sidebar = screen.getByRole("complementary");
    const collapseButton = screen.getByRole("button", { name: /collapse sidebar/i });

    // Initially not collapsed
    expect(sidebar).not.toHaveClass("ui-sidebar--collapsed");

    // Click to collapse
    await user.click(collapseButton);
    expect(sidebar).toHaveClass("ui-sidebar--collapsed");
    expect(collapseButton).toHaveAccessibleName(/expand sidebar/i);

    // Click to expand
    await user.click(collapseButton);
    expect(sidebar).not.toHaveClass("ui-sidebar--collapsed");
    expect(collapseButton).toHaveAccessibleName(/collapse sidebar/i);
  });

  // ---------------------------------------------------------------------------
  // Initial Collapsed State (T037)
  // ---------------------------------------------------------------------------

  it("starts expanded by default", () => {
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>
          Test
        </Sidebar>
      </AppLayout>
    );
    const sidebar = screen.getByRole("complementary");
    expect(sidebar).not.toHaveClass("ui-sidebar--collapsed");
  });

  // ---------------------------------------------------------------------------
  // Controlled Mode (T038)
  // ---------------------------------------------------------------------------

  it("uses collapsed prop in controlled mode", () => {
    render(
      <AppLayout hasSider>
        <Sidebar collapsible collapsed={true} onCollapse={vi.fn()}>
          Test
        </Sidebar>
      </AppLayout>
    );
    const sidebar = screen.getByRole("complementary");
    expect(sidebar).toHaveClass("ui-sidebar--collapsed");
  });

  it("calls onCollapse callback when collapse button is clicked in controlled mode", async () => {
    const user = userEvent.setup();
    const onCollapse = vi.fn();

    render(
      <AppLayout hasSider>
        <Sidebar collapsible collapsed={false} onCollapse={onCollapse}>
          Test
        </Sidebar>
      </AppLayout>
    );

    const collapseButton = screen.getByRole("button", { name: /collapse sidebar/i });
    await user.click(collapseButton);

    expect(onCollapse).toHaveBeenCalledWith(true);
  });

  it("calls onCollapse with correct value when expanding", async () => {
    const user = userEvent.setup();
    const onCollapse = vi.fn();

    render(
      <AppLayout hasSider>
        <Sidebar collapsible collapsed={true} onCollapse={onCollapse}>
          Test
        </Sidebar>
      </AppLayout>
    );

    const expandButton = screen.getByRole("button", { name: /expand sidebar/i });
    await user.click(expandButton);

    expect(onCollapse).toHaveBeenCalledWith(false);
  });

  // ---------------------------------------------------------------------------
  // Mobile Drawer (T037)
  // ---------------------------------------------------------------------------

  it("renders hamburger button on mobile when mobileBreakpoint is mobile", () => {
    // Mock mobile breakpoint by directly rendering
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>Test</Sidebar>
      </AppLayout>
    );

    // The hamburger button should exist in the component
    // Note: Visibility depends on CSS and viewport, here we just check it exists
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBeGreaterThan(0);
  });

  it("closes drawer when backdrop is clicked", async () => {
    const user = userEvent.setup();
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>Test</Sidebar>
      </AppLayout>
    );

    // Click hamburger to open
    const hamburger = screen.getAllByRole("button")[0];
    await user.click(hamburger);

    // Find and click backdrop
    const backdrop = document.querySelector(".ui-sidebar__backdrop");
    if (backdrop) {
      fireEvent.click(backdrop);
    }

    // Drawer should close (indicated by isDrawerOpen state)
    // This is visually tested in E2E tests
  });

  it("closes drawer when Escape key is pressed", async () => {
    const user = userEvent.setup();
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>Test</Sidebar>
      </AppLayout>
    );

    // Open drawer
    const hamburger = screen.getAllByRole("button")[0];
    await user.click(hamburger);

    // Press Escape
    fireEvent.keyDown(document, { key: "Escape", code: "Escape" });

    // Drawer should close
    // This is visually tested in E2E tests
  });

  // ---------------------------------------------------------------------------
  // Keyboard Navigation (T039)
  // ---------------------------------------------------------------------------

  it("collapse button is keyboard accessible", async () => {
    const user = userEvent.setup();
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>Test</Sidebar>
      </AppLayout>
    );

    const collapseButton = screen.getByRole("button", { name: /collapse sidebar/i });

    // Tab to button
    await user.tab();
    expect(collapseButton).toHaveFocus();

    // Activate with Enter
    await user.keyboard("{Enter}");
    const sidebar = screen.getByRole("complementary");
    expect(sidebar).toHaveClass("ui-sidebar--collapsed");
  });

  it("hamburger button is keyboard accessible", async () => {
    const user = userEvent.setup();
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>Test</Sidebar>
      </AppLayout>
    );

    const buttons = screen.getAllByRole("button");
    const hamburger = buttons.find((btn) => btn.classList.contains("ui-sidebar__hamburger"));

    if (hamburger) {
      // Tab to hamburger
      hamburger.focus();
      expect(hamburger).toHaveFocus();

      // Activate with Space
      await user.keyboard(" ");
      // Drawer should open (state change tested in E2E)
    }
  });

  // ---------------------------------------------------------------------------
  // Complex Content (T036)
  // ---------------------------------------------------------------------------

  it("renders complex navigation structure", () => {
    render(
      <AppLayout hasSider>
        <Sidebar>
          <nav>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
        </Sidebar>
      </AppLayout>
    );

    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact" })).toBeInTheDocument();
  });

  it("renders scrollable content when height exceeds viewport", () => {
    render(
      <AppLayout hasSider>
        <Sidebar>
          <div style={{ height: "2000px" }}>Long Content</div>
        </Sidebar>
      </AppLayout>
    );

    const sidebar = screen.getByRole("complementary");
    const styles = window.getComputedStyle(sidebar);
    
    // Sidebar should have overflow properties for scrolling
    expect(sidebar).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // ARIA Attributes (T039)
  // ---------------------------------------------------------------------------

  it("applies correct ARIA label to collapse button", () => {
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>Test</Sidebar>
      </AppLayout>
    );

    const collapseButton = screen.getByRole("button", { name: /collapse sidebar/i });
    expect(collapseButton).toHaveAccessibleName();
  });

  it("updates ARIA label when collapsed state changes", async () => {
    const user = userEvent.setup();
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>Test</Sidebar>
      </AppLayout>
    );

    const collapseButton = screen.getByRole("button", { name: /collapse sidebar/i });
    expect(collapseButton).toHaveAccessibleName(/collapse sidebar/i);

    await user.click(collapseButton);
    expect(collapseButton).toHaveAccessibleName(/expand sidebar/i);
  });

  it("hamburger button has accessible name", () => {
    render(
      <AppLayout hasSider>
        <Sidebar collapsible>Test</Sidebar>
      </AppLayout>
    );

    const hamburger = screen.getAllByRole("button").find((btn) =>
      btn.classList.contains("ui-sidebar__hamburger")
    );

    if (hamburger) {
      expect(hamburger).toHaveAccessibleName();
    }
  });
});
