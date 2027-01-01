import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "../../../vitest.setup";
import { Badge } from "./Badge";
import type { BadgeColor, BadgePlacement, BadgeProps, BadgeShape, BadgeVariant } from "./types";
import { VALID_COLORS, VALID_PLACEMENTS, VALID_SHAPES, VALID_VARIANTS } from "./types";

// Tests whose title is a full sentence ("A badge…") verify the @unit scenario of badge.feature
// with that name: keep both in sync (`pnpm lint:spec`).

const indicator = () => screen.getByTestId("ui-badge-indicator");
const queryIndicator = () => screen.queryByTestId("ui-badge-indicator");

describe("Badge", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  // ─── Content ─────────────────────────────────────────────────────────────

  describe("content", () => {
    it("shows the child and the indicator", () => {
      render(
        <Badge content={5}>
          <b data-testid="child">Inbox</b>
        </Badge>
      );
      expect(screen.getByTestId("child")).toBeInTheDocument();
      expect(indicator()).toHaveTextContent(/^5$/);
    });

    it("shows the number 0", () => {
      render(<Badge content={0} />);
      expect(indicator()).toHaveTextContent(/^0$/);
    });

    it.each<[string, BadgeProps]>([
      ["without content", {}],
      ["with an empty content", { content: "" }],
    ])("has no indicator %s", (_case, props) => {
      render(<Badge {...props}>Inbox</Badge>);
      expect(screen.getByTestId("ui-badge")).toHaveTextContent(/^Inbox$/);
      expect(queryIndicator()).toBeNull();
    });
  });

  // ─── Count limit ─────────────────────────────────────────────────────────

  describe("maxCount", () => {
    it("A count equal to the limit is shown in full", () => {
      render(<Badge content={50} maxCount={50} />);
      expect(indicator()).toHaveTextContent(/^50$/);
    });

    it("A badge without a limit of its own counts up to 99", () => {
      const { rerender } = render(<Badge content={100} />);
      expect(indicator()).toHaveTextContent(/^99\+$/);
      rerender(<Badge content={99} />);
      expect(indicator()).toHaveTextContent(/^99$/);
    });

    it("The count limit does not change a badge text", () => {
      render(<Badge content="Nuevo" maxCount={9} />);
      expect(indicator()).toHaveTextContent(/^Nuevo$/);
    });

    it("applies to a text made only of digits", () => {
      render(<Badge content="120" />);
      expect(indicator()).toHaveTextContent(/^99\+$/);
    });

    it.each(["120 kg", "-120", "1e3"])("does not apply to the text '%s'", (content) => {
      render(<Badge content={content} />);
      expect(indicator().textContent).toBe(content);
    });
  });

  // ─── Dot ─────────────────────────────────────────────────────────────────

  describe("isDot", () => {
    it("shows a dot without content", () => {
      render(<Badge isDot />);
      expect(indicator()).toHaveClass("ui-badge__indicator--dot");
      expect(indicator()).toBeEmptyDOMElement();
    });

    it("A dot badge ignores its content", () => {
      render(<Badge isDot content="5" />);
      expect(indicator()).toHaveClass("ui-badge__indicator--dot");
      expect(indicator()).toHaveTextContent("");
      expect(screen.queryByText("5")).toBeNull();
    });

    it("does not mark a counter as a dot", () => {
      render(<Badge content={5} />);
      expect(indicator()).not.toHaveClass("ui-badge__indicator--dot");
    });
  });

  // ─── Options ─────────────────────────────────────────────────────────────

  describe("options", () => {
    it.each(VALID_COLORS)("applies the class of color='%s'", (color) => {
      render(<Badge content="3" color={color} />);
      expect(indicator()).toHaveClass("ui-badge__indicator", `ui-badge__indicator--${color}`);
    });

    it.each(VALID_VARIANTS)("applies the class of variant='%s'", (variant) => {
      render(<Badge content="3" variant={variant} />);
      expect(indicator()).toHaveClass(`ui-badge__indicator--${variant}`);
    });

    it.each(VALID_SHAPES)("applies the class of shape='%s'", (shape) => {
      render(<Badge content="3" shape={shape} />);
      expect(indicator()).toHaveClass(`ui-badge__indicator--${shape}`);
    });

    it.each(VALID_PLACEMENTS)("applies the class of placement='%s'", (placement) => {
      render(
        <Badge content="3" placement={placement}>
          Inbox
        </Badge>
      );
      expect(indicator()).toHaveClass(`ui-badge__indicator--${placement}`);
    });

    it("A badge without a color is shown as default", () => {
      render(<Badge content="3" />);
      expect(indicator()).toHaveClass("ui-badge__indicator--default");
    });

    it("A badge without a variant is shown as solid", () => {
      render(<Badge content="3" />);
      expect(indicator()).toHaveClass("ui-badge__indicator--solid");
    });

    it("A badge without a shape is shown as a circle", () => {
      render(<Badge content="3" />);
      expect(indicator()).toHaveClass("ui-badge__indicator--circle");
    });

    it("sits on the top right corner by default", () => {
      render(<Badge content="3">Inbox</Badge>);
      expect(indicator()).toHaveClass("ui-badge__indicator--top-right");
    });

    it("has no placement without a child", () => {
      render(<Badge content="3" placement="bottom-left" />);
      for (const placement of VALID_PLACEMENTS) {
        expect(indicator()).not.toHaveClass(`ui-badge__indicator--${placement}`);
      }
    });

    describe("when they are not valid", () => {
      const INVALID: [string, BadgeProps, string][] = [
        ["color", { color: "info" as unknown as BadgeColor }, "default"],
        ["variant", { variant: "ghost" as unknown as BadgeVariant }, "solid"],
        ["placement", { placement: "center" as unknown as BadgePlacement }, "top-right"],
        ["shape", { shape: "star" as unknown as BadgeShape }, "circle"],
      ];
      let warn: ReturnType<typeof vi.spyOn>;

      beforeEach(() => {
        warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      });

      it.each(INVALID)("falls back to the default %s and warns", (prop, props, fallback) => {
        render(
          <Badge content="3" {...props}>
            Inbox
          </Badge>
        );
        const [value] = Object.values(props);
        expect(indicator()).toHaveClass(`ui-badge__indicator--${fallback}`);
        expect(indicator()).not.toHaveClass(`ui-badge__indicator--${value}`);
        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn).toHaveBeenCalledWith(
          `Invalid Badge ${prop}: "${value}". Using "${fallback}".`
        );
      });

      it.each(INVALID)("does not warn about the %s in production", (_prop, props, fallback) => {
        vi.stubEnv("NODE_ENV", "production");
        render(
          <Badge content="3" {...props}>
            Inbox
          </Badge>
        );
        expect(indicator()).toHaveClass(`ui-badge__indicator--${fallback}`);
        expect(warn).not.toHaveBeenCalled();
      });
    });
  });

  // ─── Hidden indicator ────────────────────────────────────────────────────

  describe("isInvisible", () => {
    it("removes the indicator and keeps the same child", () => {
      const badge = (isInvisible: boolean) => (
        <Badge content={5} ariaLabel="5 unread" isInvisible={isInvisible}>
          <input data-testid="child" />
        </Badge>
      );
      const { rerender } = render(badge(false));
      const child = screen.getByTestId("child");
      expect(indicator()).toBeInTheDocument();

      rerender(badge(true));
      expect(queryIndicator()).toBeNull();
      expect(screen.queryByText("5 unread")).toBeNull();
      expect(screen.getByTestId("child")).toBe(child);

      rerender(badge(false));
      expect(indicator()).toBeInTheDocument();
      expect(screen.getByTestId("child")).toBe(child);
    });
  });

  // ─── Accessibility ───────────────────────────────────────────────────────

  describe("accessibility", () => {
    it("exposes the description instead of the visible text", () => {
      render(<Badge content={5} ariaLabel="5 unread" />);
      expect(screen.getByText("5")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("5 unread").closest('[aria-hidden="true"]')).toBeNull();
    });

    it("exposes the visible text without a description", () => {
      render(<Badge content={120} />);
      expect(screen.getByText("99+").closest('[aria-hidden="true"]')).toBeNull();
    });

    it("exposes the description of a dot", () => {
      render(<Badge isDot ariaLabel="Online" />);
      expect(screen.getByText("Online").closest('[aria-hidden="true"]')).toBeNull();
    });

    it("hides a dot without a description", () => {
      render(<Badge isDot />);
      expect(indicator()).toHaveAttribute("aria-hidden", "true");
    });

    it("is part of the name of the button that contains it", () => {
      render(
        <button type="button">
          <Badge content={5} ariaLabel="5 unread">
            <svg role="img" aria-label="Notifications" />
          </Badge>
        </button>
      );
      expect(screen.getByRole("button", { name: "Notifications 5 unread" })).toBeInTheDocument();
    });

    it("has no axe violations", async () => {
      const { container } = render(
        <>
          <Badge content={5} ariaLabel="5 unread" testId="badge-described">
            <button type="button">Inbox</button>
          </Badge>
          <Badge content={120} testId="badge-plain" />
          <Badge isDot ariaLabel="Online" testId="badge-status" />
          <Badge isDot testId="badge-decorative" />
        </>
      );
      const { violations, incomplete } = await axe(container);
      expect(violations).toEqual([]);
      // ARIA that is not allowed on an element without a role is reported as incomplete.
      expect(incomplete.map(({ id }) => id)).not.toContain("aria-prohibited-attr");
    });
  });

  // ─── DOM and testing ─────────────────────────────────────────────────────

  describe("root element", () => {
    it("A badge has a default identifier", () => {
      const { rerender } = render(<Badge content="3" />);
      expect(screen.getByTestId("ui-badge")).toHaveClass("ui-badge");
      rerender(<Badge content="3">Inbox</Badge>);
      expect(screen.getByTestId("ui-badge")).toHaveClass("ui-badge");
    });

    it("A badge uses the identifier given by its consumer", () => {
      render(<Badge content="3" testId="inbox-badge-unread" />);
      expect(screen.getByTestId("inbox-badge-unread")).toHaveClass("ui-badge");
      expect(screen.getByTestId("inbox-badge-unread-indicator")).toBeInTheDocument();
      expect(screen.queryByTestId("ui-badge")).toBeNull();
    });

    it("adds the class of the consumer to its own", () => {
      render(<Badge content="3" className="inbox" />);
      expect(screen.getByTestId("ui-badge")).toHaveClass("ui-badge", "inbox");
    });
  });
});
