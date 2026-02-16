import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "./Footer";
import { AppLayout } from "../AppLayout/AppLayout";

describe("Footer Component", () => {
  // ---------------------------------------------------------------------------
  // Basic Rendering (T063)
  // ---------------------------------------------------------------------------

  it("renders with children text", () => {
    render(
      <AppLayout>
        <Footer>Footer Content</Footer>
      </AppLayout>
    );
    expect(screen.getByText("Footer Content")).toBeInTheDocument();
  });

  it("renders semantic <footer> element", () => {
    render(
      <AppLayout>
        <Footer>Content</Footer>
      </AppLayout>
    );
    const footer = screen.getByRole("contentinfo");
    expect(footer).toBeInTheDocument();
    expect(footer.tagName).toBe("FOOTER");
  });

  it("applies correct CSS class", () => {
    render(
      <AppLayout>
        <Footer>Test</Footer>
      </AppLayout>
    );
    expect(screen.getByRole("contentinfo")).toHaveClass("ui-footer");
  });

  it("renders with testId prop", () => {
    render(
      <AppLayout>
        <Footer testId="test-footer">Test</Footer>
      </AppLayout>
    );
    expect(screen.getByTestId("test-footer")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Height Prop (T063)
  // ---------------------------------------------------------------------------

  it("applies default height of auto", () => {
    render(
      <AppLayout>
        <Footer>Test</Footer>
      </AppLayout>
    );
    const footer = screen.getByRole("contentinfo");
    const heightValue = footer.style.getPropertyValue("--footer-height");
    // Default is "auto" or empty
    expect(heightValue === "auto" || heightValue === "").toBe(true);
  });

  it("applies custom height from prop", () => {
    render(
      <AppLayout>
        <Footer height="100px">Test</Footer>
      </AppLayout>
    );
    const footer = screen.getByRole("contentinfo");
    expect(footer.style.getPropertyValue("--footer-height")).toBe("100px");
  });

  it("supports numeric height values with units", () => {
    render(
      <AppLayout>
        <Footer height="120px">Test</Footer>
      </AppLayout>
    );
    const footer = screen.getByRole("contentinfo");
    expect(footer.style.getPropertyValue("--footer-height")).toBe("120px");
  });

  // ---------------------------------------------------------------------------
  // Complex Content (T063)
  // ---------------------------------------------------------------------------

  it("renders simple copyright text", () => {
    render(
      <AppLayout>
        <Footer>
          <p>© 2025 My Company. All rights reserved.</p>
        </Footer>
      </AppLayout>
    );

    expect(screen.getByText(/© 2025 My Company/)).toBeInTheDocument();
  });

  it("renders footer with multiple links", () => {
    render(
      <AppLayout>
        <Footer>
          <nav>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact</a>
          </nav>
        </Footer>
      </AppLayout>
    );

    expect(screen.getByRole("link", { name: "Privacy Policy" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Terms of Service" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact" })).toBeInTheDocument();
  });

  it("renders footer with social media links", () => {
    render(
      <AppLayout>
        <Footer>
          <div>
            <a href="#twitter" aria-label="Twitter">
              Twitter
            </a>
            <a href="#github" aria-label="GitHub">
              GitHub
            </a>
            <a href="#linkedin" aria-label="LinkedIn">
              LinkedIn
            </a>
          </div>
        </Footer>
      </AppLayout>
    );

    expect(screen.getByRole("link", { name: "Twitter" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
  });

  it("renders multi-column footer layout", () => {
    render(
      <AppLayout>
        <Footer>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
            <div>
              <h3>Company</h3>
              <a href="#about">About</a>
            </div>
            <div>
              <h3>Products</h3>
              <a href="#products">All Products</a>
            </div>
            <div>
              <h3>Support</h3>
              <a href="#help">Help Center</a>
            </div>
          </div>
        </Footer>
      </AppLayout>
    );

    expect(screen.getByRole("heading", { level: 3, name: "Company" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Products" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Support" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "All Products" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Help Center" })).toBeInTheDocument();
  });

  it("renders footer with newsletter signup", () => {
    render(
      <AppLayout>
        <Footer>
          <form>
            <label htmlFor="email">Subscribe to our newsletter</label>
            <input type="email" id="email" placeholder="Your email" />
            <button type="submit">Subscribe</button>
          </form>
        </Footer>
      </AppLayout>
    );

    expect(screen.getByLabelText("Subscribe to our newsletter")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Your email")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Subscribe" })).toBeInTheDocument();
  });

  it("renders minimal footer", () => {
    render(
      <AppLayout>
        <Footer>
          <small>© 2025 Company</small>
        </Footer>
      </AppLayout>
    );

    expect(screen.getByText("© 2025 Company")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Integration with Layout (T063)
  // ---------------------------------------------------------------------------

  it("renders correctly at bottom of layout", () => {
    render(
      <AppLayout>
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
          <Footer>Footer at Bottom</Footer>
        </div>
      </AppLayout>
    );

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByText("Footer at Bottom")).toBeInTheDocument();
  });

  it("renders correctly in layout with sidebar", () => {
    render(
      <AppLayout hasSider>
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <Footer>Footer with Sidebar</Footer>
        </div>
      </AppLayout>
    );

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByText("Footer with Sidebar")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Responsive Content (T063)
  // ---------------------------------------------------------------------------

  it("renders responsive footer content", () => {
    render(
      <AppLayout>
        <Footer>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            <div>Mobile Friendly</div>
            <div>Responsive</div>
          </div>
        </Footer>
      </AppLayout>
    );

    expect(screen.getByText("Mobile Friendly")).toBeInTheDocument();
    expect(screen.getByText("Responsive")).toBeInTheDocument();
  });
});
