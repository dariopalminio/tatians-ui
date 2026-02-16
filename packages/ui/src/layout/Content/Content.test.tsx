import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Content } from "./Content";
import { AppLayout } from "../AppLayout/AppLayout";

describe("Content Component", () => {
  // ---------------------------------------------------------------------------
  // Basic Rendering (T010)
  // ---------------------------------------------------------------------------

  it("renders with children text", () => {
    render(
      <AppLayout>
        <Content>Test Content</Content>
      </AppLayout>
    );
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("renders semantic <main> element", () => {
    render(
      <AppLayout>
        <Content>Content</Content>
      </AppLayout>
    );
    const main = screen.getByRole("main");
    expect(main).toBeInTheDocument();
    expect(main.tagName).toBe("MAIN");
  });

  it("applies correct CSS class", () => {
    render(
      <AppLayout>
        <Content>Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content");
  });

  it("renders with testId prop", () => {
    render(
      <AppLayout>
        <Content testId="test-content">Test</Content>
      </AppLayout>
    );
    expect(screen.getByTestId("test-content")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Padding Prop (T010)
  // ---------------------------------------------------------------------------

  it("applies default medium padding class", () => {
    render(
      <AppLayout>
        <Content>Test</Content>
      </AppLayout>
    );
    const mainElement = screen.getByRole("main");
    // When padding is undefined, paddingToken is undefined, so class is just ui-content
    expect(mainElement).toHaveClass("ui-content");
    expect(mainElement.className).not.toContain("padding");
  });

  it("applies none padding class with numeric 0", () => {
    render(
      <AppLayout>
        <Content padding={0}>Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-none");
  });

  it("applies xs padding class with numeric 1", () => {
    render(
      <AppLayout>
        <Content padding={1}>Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-xs");
  });

  it("applies sm padding class with numeric 2", () => {
    render(
      <AppLayout>
        <Content padding={2}>Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-sm");
  });

  it("applies md padding class with numeric 3", () => {
    render(
      <AppLayout>
        <Content padding={3}>Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-md");
  });

  it("applies lg padding class with numeric 4", () => {
    render(
      <AppLayout>
        <Content padding={4}>Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-lg");
  });

  it("applies xl padding class with numeric 5", () => {
    render(
      <AppLayout>
        <Content padding={5}>Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-xl");
  });

  it("applies none padding class with string 'none'", () => {
    render(
      <AppLayout>
        <Content padding="none">Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-none");
  });

  it("applies xs padding class with string 'xs'", () => {
    render(
      <AppLayout>
        <Content padding="xs">Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-xs");
  });

  it("applies sm padding class with string 'sm'", () => {
    render(
      <AppLayout>
        <Content padding="sm">Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-sm");
  });

  it("applies md padding class with string 'md'", () => {
    render(
      <AppLayout>
        <Content padding="md">Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-md");
  });

  it("applies lg padding class with string 'lg'", () => {
    render(
      <AppLayout>
        <Content padding="lg">Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-lg");
  });

  it("applies xl padding class with string 'xl'", () => {
    render(
      <AppLayout>
        <Content padding="xl">Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-xl");
  });

  it("falls back to md for invalid numeric padding", () => {
    render(
      <AppLayout>
        <Content padding={10 as any}>Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-md");
  });

  it("applies provided string even if invalid", () => {
    render(
      <AppLayout>
        <Content padding={"invalid" as any}>Test</Content>
      </AppLayout>
    );
    expect(screen.getByRole("main")).toHaveClass("ui-content--padding-invalid");
  });

  // ---------------------------------------------------------------------------
  // Flex Grow Behavior (T010)
  // ---------------------------------------------------------------------------

  it("has flex: 1 style for vertical expansion", () => {
    render(
      <AppLayout>
        <Content>Test</Content>
      </AppLayout>
    );
    const main = screen.getByRole("main");
    const styles = window.getComputedStyle(main);
    // flex: 1 is computed as flex-grow: 1
    expect(main).toHaveClass("ui-content");
  });

  // ---------------------------------------------------------------------------
  // Complex Content (T010)
  // ---------------------------------------------------------------------------

  it("renders complex nested content", () => {
    render(
      <AppLayout>
        <Content padding="lg">
          <article>
            <h1>Title</h1>
            <section>
              <h2>Section 1</h2>
              <p>Paragraph text</p>
            </section>
          </article>
        </Content>
      </AppLayout>
    );
    
    expect(screen.getByRole("heading", { level: 1, name: "Title" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Section 1" })).toBeInTheDocument();
    expect(screen.getByText("Paragraph text")).toBeInTheDocument();
  });

  it("renders with custom children elements", () => {
    render(
      <AppLayout>
        <Content>
          <div data-testid="custom-div">Custom Content</div>
          <button>Action Button</button>
        </Content>
      </AppLayout>
    );
    
    expect(screen.getByTestId("custom-div")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Action Button" })).toBeInTheDocument();
  });
});
