import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Code } from "./Code";

describe("Code", () => {
  // ── US1: Inline render ────────────────────────────────────────────────

  describe("Inline render (US1)", () => {
    it("renders with default testId", () => {
      render(<Code>npm install</Code>);
      expect(screen.getByTestId("ui-code-inline")).toBeInTheDocument();
    });

    it("accepts custom testId", () => {
      render(<Code testId="my-code">foo</Code>);
      expect(screen.getByTestId("my-code")).toBeInTheDocument();
    });

    it("renders children as text", () => {
      render(<Code>const x = 1;</Code>);
      expect(screen.getByText("const x = 1;")).toBeInTheDocument();
    });

    it("renders as a <code> element", () => {
      render(<Code testId="test-code">foo</Code>);
      expect(screen.getByTestId("test-code").tagName).toBe("CODE");
    });

    it("renders inline within a paragraph", () => {
      render(
        <p>
          Use <Code testId="inline-code">npm install</Code> to get started.
        </p>
      );
      expect(screen.getByTestId("inline-code")).toBeInTheDocument();
      expect(screen.getByText("npm install")).toBeInTheDocument();
    });

    it("renders empty without errors", () => {
      render(<Code testId="empty-code" />);
      expect(screen.getByTestId("empty-code")).toBeInTheDocument();
    });

    it("renders special characters as literal text", () => {
      render(<Code testId="special-code">{"{ key: 'value' }"}</Code>);
      expect(screen.getByTestId("special-code")).toHaveTextContent("{ key: 'value' }");
    });

    it("renders angle brackets as literal text", () => {
      render(<Code testId="angle-code">{"<Component />"}</Code>);
      expect(screen.getByTestId("angle-code")).toHaveTextContent("<Component />");
    });

    it("applies base ui-code class", () => {
      render(<Code>test</Code>);
      expect(screen.getByTestId("ui-code-inline")).toHaveClass("ui-code");
    });

    it("renders multiple instances inline independently", () => {
      render(
        <p>
          Use <Code testId="code-1">foo</Code> and <Code testId="code-2">bar</Code>.
        </p>
      );
      expect(screen.getByTestId("code-1")).toBeInTheDocument();
      expect(screen.getByTestId("code-2")).toBeInTheDocument();
      expect(screen.getByTestId("code-1")).toHaveTextContent("foo");
      expect(screen.getByTestId("code-2")).toHaveTextContent("bar");
    });

    it("applies custom className", () => {
      render(<Code className="extra-class">test</Code>);
      expect(screen.getByTestId("ui-code-inline")).toHaveClass("extra-class");
    });

    it("can be consumed from the public API", () => {
      render(<Code testId="api-code">import {"{ Code }"}</Code>);
      expect(screen.getByTestId("api-code")).toBeInTheDocument();
    });
  });

  // ── US2: Radius ────────────────────────────────────────────────────────

  describe("Radius (US2)", () => {
    it("applies radius-md class by default", () => {
      render(<Code>test</Code>);
      expect(screen.getByTestId("ui-code-inline")).toHaveClass("ui-code--radius-md");
    });

    it("sets data-radius to md by default", () => {
      render(<Code>test</Code>);
      expect(screen.getByTestId("ui-code-inline")).toHaveAttribute("data-radius", "md");
    });

    it.each(["none", "sm", "md", "lg", "full"] as const)(
      "applies correct class for radius=%s",
      (r) => {
        render(<Code radius={r} testId={`code-${r}`}>test</Code>);
        expect(screen.getByTestId(`code-${r}`)).toHaveClass(`ui-code--radius-${r}`);
        expect(screen.getByTestId(`code-${r}`)).toHaveAttribute("data-radius", r);
      }
    );

    it("falls back to md for invalid radius", () => {
      // @ts-expect-error — testing invalid value at runtime
      render(<Code radius="invalid" testId="code-invalid">test</Code>);
      expect(screen.getByTestId("code-invalid")).toHaveClass("ui-code--radius-md");
      expect(screen.getByTestId("code-invalid")).toHaveAttribute("data-radius", "md");
    });

    it("applies only one radius modifier class", () => {
      render(<Code radius="lg" testId="code-one-radius">test</Code>);
      const el = screen.getByTestId("code-one-radius");
      expect(el).toHaveClass("ui-code--radius-lg");
      expect(el).not.toHaveClass("ui-code--radius-md");
      expect(el).not.toHaveClass("ui-code--radius-sm");
    });
  });
});
