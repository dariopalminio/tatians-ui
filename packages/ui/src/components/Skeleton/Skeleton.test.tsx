import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Skeleton } from "./Skeleton";

describe("Skeleton", () => {
  // ── US1: Loading state & data-loaded ───────────────────────────────────

  describe("Loading state (US1)", () => {
    it("renders with default testId", () => {
      render(<Skeleton />);
      expect(screen.getByTestId("ui-skeleton")).toBeInTheDocument();
    });

    it("accepts custom testId", () => {
      render(<Skeleton testId="my-skeleton" />);
      expect(screen.getByTestId("my-skeleton")).toBeInTheDocument();
    });

    it("has data-loaded=false by default", () => {
      render(<Skeleton />);
      expect(screen.getByTestId("ui-skeleton")).toHaveAttribute("data-loaded", "false");
    });

    it("has data-loaded=false when isLoaded=false", () => {
      render(<Skeleton isLoaded={false} />);
      expect(screen.getByTestId("ui-skeleton")).toHaveAttribute("data-loaded", "false");
    });

    it("has data-loaded=true when isLoaded=true", () => {
      render(<Skeleton isLoaded />);
      expect(screen.getByTestId("ui-skeleton")).toHaveAttribute("data-loaded", "true");
    });

    it("applies ui-skeleton--loading class when not loaded", () => {
      render(<Skeleton isLoaded={false} />);
      expect(screen.getByTestId("ui-skeleton")).toHaveClass("ui-skeleton--loading");
    });

    it("does not apply ui-skeleton--loading class when loaded", () => {
      render(<Skeleton isLoaded />);
      expect(screen.getByTestId("ui-skeleton")).not.toHaveClass("ui-skeleton--loading");
    });

    it("hides children content while loading", () => {
      render(
        <Skeleton isLoaded={false}>
          <p>Real content</p>
        </Skeleton>
      );
      const content = screen.getByText("Real content").closest(".ui-skeleton__content");
      expect(content).toHaveClass("ui-skeleton__content--hidden");
    });

    it("reveals children content when loaded", () => {
      render(
        <Skeleton isLoaded>
          <p>Real content</p>
        </Skeleton>
      );
      const content = screen.getByText("Real content").closest(".ui-skeleton__content");
      expect(content).not.toHaveClass("ui-skeleton__content--hidden");
    });

    it("updates data-loaded on isLoaded change", () => {
      const { rerender } = render(<Skeleton isLoaded={false} />);
      const el = screen.getByTestId("ui-skeleton");
      expect(el).toHaveAttribute("data-loaded", "false");

      rerender(<Skeleton isLoaded />);
      expect(el).toHaveAttribute("data-loaded", "true");

      rerender(<Skeleton isLoaded={false} />);
      expect(el).toHaveAttribute("data-loaded", "false");
    });

    it("transitions loading class correctly on multiple state changes", () => {
      const { rerender } = render(<Skeleton isLoaded={false} />);
      const el = screen.getByTestId("ui-skeleton");
      expect(el).toHaveClass("ui-skeleton--loading");

      rerender(<Skeleton isLoaded />);
      expect(el).not.toHaveClass("ui-skeleton--loading");

      rerender(<Skeleton isLoaded={false} />);
      expect(el).toHaveClass("ui-skeleton--loading");
    });
  });

  // ── US1: No children edge case ─────────────────────────────────────────

  describe("No children (US1 edge case)", () => {
    it("renders without children while loading", () => {
      render(<Skeleton isLoaded={false} />);
      const el = screen.getByTestId("ui-skeleton");
      expect(el).toBeInTheDocument();
      expect(el).toHaveClass("ui-skeleton--loading");
    });

    it("renders without children when loaded", () => {
      render(<Skeleton isLoaded />);
      const el = screen.getByTestId("ui-skeleton");
      expect(el).toBeInTheDocument();
      expect(el).not.toHaveClass("ui-skeleton--loading");
    });

    it("does not render content slot when no children", () => {
      render(<Skeleton isLoaded={false} />);
      expect(screen.getByTestId("ui-skeleton").querySelector(".ui-skeleton__content")).toBeNull();
    });
  });

  // ── US2: Flexible composition (className / geometry) ──────────────────

  describe("Flexible shape composition (US2)", () => {
    it("applies custom className to root element", () => {
      render(<Skeleton className="h-4 w-32 rounded" />);
      const el = screen.getByTestId("ui-skeleton");
      expect(el).toHaveClass("ui-skeleton");
      expect(el).toHaveClass("h-4");
      expect(el).toHaveClass("w-32");
      expect(el).toHaveClass("rounded");
    });

    it("renders 3 independent skeleton shapes without shared state", () => {
      render(
        <>
          <Skeleton testId="sk-block" className="h-32 w-full rounded-lg" isLoaded={false}>
            <div>Block content</div>
          </Skeleton>
          <Skeleton testId="sk-line-short" className="h-4 w-24 rounded" isLoaded={false}>
            <span>Short line</span>
          </Skeleton>
          <Skeleton testId="sk-line-long" className="h-4 w-48 rounded" isLoaded>
            <span>Long line loaded</span>
          </Skeleton>
        </>
      );

      // Block: loading
      expect(screen.getByTestId("sk-block")).toHaveAttribute("data-loaded", "false");
      expect(screen.getByTestId("sk-block")).toHaveClass("ui-skeleton--loading");

      // Short line: loading
      expect(screen.getByTestId("sk-line-short")).toHaveAttribute("data-loaded", "false");
      expect(screen.getByTestId("sk-line-short")).toHaveClass("ui-skeleton--loading");

      // Long line: loaded
      expect(screen.getByTestId("sk-line-long")).toHaveAttribute("data-loaded", "true");
      expect(screen.getByTestId("sk-line-long")).not.toHaveClass("ui-skeleton--loading");
    });

    it("renders different children with variable content", () => {
      render(
        <>
          <Skeleton testId="sk-text" isLoaded>
            <p>Text paragraph</p>
          </Skeleton>
          <Skeleton testId="sk-image" isLoaded>
            <img src="example.png" alt="example" />
          </Skeleton>
        </>
      );
      expect(screen.getByText("Text paragraph")).toBeVisible();
      expect(screen.getByAltText("example")).toBeInTheDocument();
    });
  });

  // ── US3: Public API contract ───────────────────────────────────────────

  describe("Public API (US3)", () => {
    it("always renders base ui-skeleton class", () => {
      render(<Skeleton />);
      expect(screen.getByTestId("ui-skeleton")).toHaveClass("ui-skeleton");
    });

    it("exposes data-loaded attribute in every render", () => {
      const { rerender } = render(<Skeleton isLoaded={false} />);
      expect(screen.getByTestId("ui-skeleton")).toHaveAttribute("data-loaded");

      rerender(<Skeleton isLoaded />);
      expect(screen.getByTestId("ui-skeleton")).toHaveAttribute("data-loaded");
    });
  });
});
