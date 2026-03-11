import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Link } from "./Link";

describe("Link", () => {
  // ── US1: Semantic navigation ────────────────────────────────────────────

  describe("Semantic navigation (US1)", () => {
    it("renders with default testId", () => {
      render(<Link href="/home">Home</Link>);
      expect(screen.getByTestId("ui-link")).toBeInTheDocument();
    });

    it("accepts custom testId", () => {
      render(<Link href="/home" testId="my-link">Home</Link>);
      expect(screen.getByTestId("my-link")).toBeInTheDocument();
    });

    it("renders as an <a> element by default", () => {
      render(<Link href="/home">Home</Link>);
      expect(screen.getByTestId("ui-link").tagName).toBe("A");
    });

    it("renders children as link content", () => {
      render(<Link href="/home">Go Home</Link>);
      expect(screen.getByText("Go Home")).toBeInTheDocument();
    });

    it("renders with correct href", () => {
      render(<Link href="/about">About</Link>);
      expect(screen.getByTestId("ui-link")).toHaveAttribute("href", "/about");
    });

    it("renders without children without error", () => {
      render(<Link href="/home" testId="empty-link" />);
      expect(screen.getByTestId("empty-link")).toBeInTheDocument();
    });

    it("applies base ui-link class", () => {
      render(<Link href="/home">Home</Link>);
      expect(screen.getByTestId("ui-link")).toHaveClass("ui-link");
    });

    it("applies custom className", () => {
      render(<Link href="/home" className="extra">Home</Link>);
      expect(screen.getByTestId("ui-link")).toHaveClass("extra");
    });

    it("is keyboard focusable by default", () => {
      render(<Link href="/home">Home</Link>);
      const el = screen.getByTestId("ui-link");
      expect(el).not.toHaveAttribute("tabindex", "-1");
    });

    it("fires onClick when clicked", async () => {
      const handler = vi.fn();
      render(<Link href="/home" onClick={handler}>Home</Link>);
      await userEvent.click(screen.getByTestId("ui-link"));
      expect(handler).toHaveBeenCalledOnce();
    });

    it("renders multiple independent instances without collision", () => {
      render(
        <>
          <Link href="/a" testId="link-a">A</Link>
          <Link href="/b" testId="link-b">B</Link>
        </>
      );
      expect(screen.getByTestId("link-a")).toHaveAttribute("href", "/a");
      expect(screen.getByTestId("link-b")).toHaveAttribute("href", "/b");
    });
  });

  // ── US2: Visual variants & states ──────────────────────────────────────

  describe("Color variants (US2)", () => {
    it.each(["foreground", "primary", "secondary", "success", "warning", "danger"] as const)(
      "applies color class for color=%s",
      (c) => {
        render(<Link href="/" color={c} testId={`link-${c}`}>text</Link>);
        expect(screen.getByTestId(`link-${c}`)).toHaveClass(`ui-link--color-${c}`);
      }
    );

    it("defaults to primary color", () => {
      render(<Link href="/">text</Link>);
      expect(screen.getByTestId("ui-link")).toHaveClass("ui-link--color-primary");
    });

    it("falls back to primary for invalid color", () => {
      // @ts-expect-error — testing invalid value
      render(<Link href="/" color="invalid">text</Link>);
      expect(screen.getByTestId("ui-link")).toHaveClass("ui-link--color-primary");
    });
  });

  describe("Size variants (US2)", () => {
    it.each(["sm", "md", "lg"] as const)("applies size class for size=%s", (s) => {
      render(<Link href="/" size={s} testId={`link-${s}`}>text</Link>);
      expect(screen.getByTestId(`link-${s}`)).toHaveClass(`ui-link--size-${s}`);
    });

    it("defaults to md size", () => {
      render(<Link href="/">text</Link>);
      expect(screen.getByTestId("ui-link")).toHaveClass("ui-link--size-md");
    });
  });

  describe("Underline variants (US2)", () => {
    it.each(["none", "hover", "always", "active", "focus"] as const)(
      "applies underline class for underline=%s",
      (u) => {
        render(<Link href="/" underline={u} testId={`link-${u}`}>text</Link>);
        expect(screen.getByTestId(`link-${u}`)).toHaveClass(`ui-link--underline-${u}`);
      }
    );

    it("defaults to hover underline", () => {
      render(<Link href="/">text</Link>);
      expect(screen.getByTestId("ui-link")).toHaveClass("ui-link--underline-hover");
    });
  });

  describe("isExternal (US2)", () => {
    it("sets target=_blank and rel=noopener noreferrer when external and href present", () => {
      render(<Link href="https://example.com" isExternal>External</Link>);
      const el = screen.getByTestId("ui-link");
      expect(el).toHaveAttribute("target", "_blank");
      expect(el).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("does not set target/rel when external but disabled", () => {
      render(<Link href="https://example.com" isExternal isDisabled>Disabled External</Link>);
      const el = screen.getByTestId("ui-link");
      expect(el).not.toHaveAttribute("target", "_blank");
    });

    it("does not set target/rel when external but href is absent", () => {
      render(<Link isExternal>No href</Link>);
      const el = screen.getByTestId("ui-link");
      expect(el).not.toHaveAttribute("target");
    });
  });

  describe("isDisabled (US2)", () => {
    it("applies disabled class when isDisabled", () => {
      render(<Link href="/home" isDisabled>Home</Link>);
      expect(screen.getByTestId("ui-link")).toHaveClass("ui-link--disabled");
    });

    it("sets aria-disabled=true when disabled", () => {
      render(<Link href="/home" isDisabled>Home</Link>);
      expect(screen.getByTestId("ui-link")).toHaveAttribute("aria-disabled", "true");
    });

    it("exposes data-disabled=true when disabled", () => {
      render(<Link href="/home" isDisabled>Home</Link>);
      expect(screen.getByTestId("ui-link")).toHaveAttribute("data-disabled", "true");
    });

    it("removes href when disabled", () => {
      render(<Link href="/home" isDisabled>Home</Link>);
      expect(screen.getByTestId("ui-link")).not.toHaveAttribute("href");
    });

    it("sets tabIndex=-1 when disabled", () => {
      render(<Link href="/home" isDisabled>Home</Link>);
      expect(screen.getByTestId("ui-link")).toHaveAttribute("tabindex", "-1");
    });

    it("does not fire onClick when disabled", async () => {
      const handler = vi.fn();
      render(<Link href="/home" isDisabled onClick={handler}>Home</Link>);
      // pointer-events:none prevents click in CSS, but we also guard in handler
      const el = screen.getByTestId("ui-link");
      el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      expect(handler).not.toHaveBeenCalled();
    });

    it("disabled overrides isExternal", () => {
      render(<Link href="https://example.com" isExternal isDisabled>Link</Link>);
      const el = screen.getByTestId("ui-link");
      expect(el).not.toHaveAttribute("target", "_blank");
      expect(el).toHaveAttribute("aria-disabled", "true");
    });
  });

  describe("isBlock (US2)", () => {
    it("applies block class when isBlock", () => {
      render(<Link href="/" isBlock>Block link</Link>);
      expect(screen.getByTestId("ui-link")).toHaveClass("ui-link--block");
    });
  });

  describe("showAnchorIcon (US2)", () => {
    it("renders anchor icon when showAnchorIcon is true", () => {
      render(<Link href="/" showAnchorIcon>Link</Link>);
      expect(screen.getByTestId("ui-link").querySelector(".ui-link__anchor-icon")).toBeTruthy();
    });

    it("does not render anchor icon by default", () => {
      render(<Link href="/">Link</Link>);
      expect(screen.getByTestId("ui-link").querySelector(".ui-link__anchor-icon")).toBeNull();
    });
  });

  // ── US3: Polymorphic `as` prop ──────────────────────────────────────────

  describe("Polymorphic `as` prop (US3)", () => {
    it("renders as <a> by default", () => {
      render(<Link href="/home">Home</Link>);
      expect(screen.getByTestId("ui-link").tagName).toBe("A");
    });

    it("renders as <span> when as=span", () => {
      render(<Link as="span" testId="link-span">Span</Link>);
      expect(screen.getByTestId("link-span").tagName).toBe("SPAN");
    });

    it("renders as <button> when as=button", () => {
      render(<Link as="button" testId="link-btn">Button</Link>);
      expect(screen.getByTestId("link-btn").tagName).toBe("BUTTON");
    });

    it("passes className and testId to injected host component", () => {
      const Custom = ({ className, "data-testid": tid, children }: React.HTMLAttributes<HTMLDivElement>) => (
        <div className={className} data-testid={tid}>{children}</div>
      );
      render(<Link as={Custom} testId="custom-link">Custom</Link>);
      const el = screen.getByTestId("custom-link");
      expect(el).toHaveClass("ui-link");
      expect(el).toBeInTheDocument();
    });

    it("preserves all variant classes with injected host", () => {
      render(
        <Link as="span" color="success" size="lg" underline="always" testId="poly-link">
          Poly
        </Link>
      );
      const el = screen.getByTestId("poly-link");
      expect(el).toHaveClass("ui-link--color-success");
      expect(el).toHaveClass("ui-link--size-lg");
      expect(el).toHaveClass("ui-link--underline-always");
    });
  });
});
