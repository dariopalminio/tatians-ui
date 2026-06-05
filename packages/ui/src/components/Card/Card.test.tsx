import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Card, CardHeader, CardBody, CardFooter } from "./Card";

describe("Card", () => {
  // ── US1: Slots & Public API ────────────────────────────────────────────

  describe("Slots & Public API (US1)", () => {
    it("renders base card with default testId", () => {
      render(<Card>Content</Card>);
      expect(screen.getByTestId("ui-card")).toBeInTheDocument();
    });

    it("accepts custom testId", () => {
      render(<Card testId="my-card">Content</Card>);
      expect(screen.getByTestId("my-card")).toBeInTheDocument();
    });

    it("renders CardHeader children", () => {
      render(
        <Card>
          <CardHeader>Header content</CardHeader>
        </Card>
      );
      expect(screen.getByText("Header content")).toBeInTheDocument();
    });

    it("renders CardBody children", () => {
      render(
        <Card>
          <CardBody>Body content</CardBody>
        </Card>
      );
      expect(screen.getByText("Body content")).toBeInTheDocument();
    });

    it("renders CardFooter children", () => {
      render(
        <Card>
          <CardFooter>Footer content</CardFooter>
        </Card>
      );
      expect(screen.getByText("Footer content")).toBeInTheDocument();
    });

    it("renders all slots together", () => {
      render(
        <Card>
          <CardHeader>Title</CardHeader>
          <CardBody>Description</CardBody>
          <CardFooter>Action</CardFooter>
        </Card>
      );
      expect(screen.getByText("Title")).toBeInTheDocument();
      expect(screen.getByText("Description")).toBeInTheDocument();
      expect(screen.getByText("Action")).toBeInTheDocument();
    });

    it("applies BEM classes to slots", () => {
      render(
        <Card>
          <CardHeader>H</CardHeader>
          <CardBody>B</CardBody>
          <CardFooter>F</CardFooter>
        </Card>
      );
      expect(screen.getByText("H").closest(".ui-card__header")).toBeInTheDocument();
      expect(screen.getByText("B").closest(".ui-card__body")).toBeInTheDocument();
      expect(screen.getByText("F").closest(".ui-card__footer")).toBeInTheDocument();
    });

    it("applies custom className to Card", () => {
      render(<Card className="custom-card">Content</Card>);
      const card = screen.getByTestId("ui-card");
      expect(card).toHaveClass("ui-card");
      expect(card).toHaveClass("custom-card");
    });

    it("applies custom className to subcomponents", () => {
      render(
        <Card>
          <CardHeader className="custom-header">H</CardHeader>
          <CardBody className="custom-body">B</CardBody>
          <CardFooter className="custom-footer">F</CardFooter>
        </Card>
      );
      expect(screen.getByText("H").closest(".custom-header")).toBeInTheDocument();
      expect(screen.getByText("B").closest(".custom-body")).toBeInTheDocument();
      expect(screen.getByText("F").closest(".custom-footer")).toBeInTheDocument();
    });

    it("applies style prop to Card", () => {
      render(<Card style={{ width: 200 }}>Content</Card>);
      const card = screen.getByTestId("ui-card");
      expect(card).toHaveStyle({ width: "200px" });
    });

    it("renders without slots (base only)", () => {
      render(<Card>Standalone content</Card>);
      expect(screen.getByTestId("ui-card")).toBeInTheDocument();
      expect(screen.getByText("Standalone content")).toBeInTheDocument();
    });
  });

  // ── US2: Blur Variants ─────────────────────────────────────────────────

  describe("Blur Variants (US2)", () => {
    it("applies ui-card--blurred class when isBlurred is true", () => {
      render(<Card isBlurred>Content</Card>);
      expect(screen.getByTestId("ui-card")).toHaveClass("ui-card--blurred");
    });

    it("does not apply ui-card--blurred by default", () => {
      render(<Card>Content</Card>);
      expect(screen.getByTestId("ui-card")).not.toHaveClass("ui-card--blurred");
    });

    it("applies ui-card--footer-blurred class when isFooterBlurred is true", () => {
      render(
        <Card isFooterBlurred>
          <CardFooter>Footer</CardFooter>
        </Card>
      );
      expect(screen.getByTestId("ui-card")).toHaveClass("ui-card--footer-blurred");
    });

    it("does not apply ui-card--footer-blurred by default", () => {
      render(
        <Card>
          <CardFooter>Footer</CardFooter>
        </Card>
      );
      expect(screen.getByTestId("ui-card")).not.toHaveClass("ui-card--footer-blurred");
    });

    it("isFooterBlurred without CardFooter does not throw", () => {
      // Edge case: no footer present — should render cleanly
      expect(() =>
        render(<Card isFooterBlurred><CardBody>Body only</CardBody></Card>)
      ).not.toThrow();
      expect(screen.getByTestId("ui-card")).toHaveClass("ui-card--footer-blurred");
    });

    it("isBlurred and isFooterBlurred can be combined", () => {
      render(<Card isBlurred isFooterBlurred>Content</Card>);
      const card = screen.getByTestId("ui-card");
      expect(card).toHaveClass("ui-card--blurred");
      expect(card).toHaveClass("ui-card--footer-blurred");
    });
  });

  // ── US3: Pressable & Interaction States ───────────────────────────────

  describe("Pressable & Interaction States (US3)", () => {
    it("does not have role=button when not pressable", () => {
      render(<Card>Content</Card>);
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("has role=button when isPressable", () => {
      render(<Card isPressable>Content</Card>);
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("has tabIndex=0 when isPressable and not disabled", () => {
      render(<Card isPressable>Content</Card>);
      expect(screen.getByRole("button")).toHaveAttribute("tabIndex", "0");
    });

    it("has tabIndex=-1 when isPressable and disabled", () => {
      render(<Card isPressable isDisabled>Content</Card>);
      expect(screen.getByTestId("ui-card")).toHaveAttribute("tabIndex", "-1");
    });

    it("fires onPress on click", async () => {
      const onPress = vi.fn();
      const user = userEvent.setup();
      render(<Card isPressable onPress={onPress}>Content</Card>);
      await act(async () => { await user.click(screen.getByRole("button")); });
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it("fires onPress on Enter key", async () => {
      const onPress = vi.fn();
      const user = userEvent.setup();
      render(<Card isPressable onPress={onPress}>Content</Card>);
      act(() => { screen.getByRole("button").focus(); });
      await act(async () => { await user.keyboard("{Enter}"); });
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it("fires onPress on Space key", async () => {
      const onPress = vi.fn();
      const user = userEvent.setup();
      render(<Card isPressable onPress={onPress}>Content</Card>);
      act(() => { screen.getByRole("button").focus(); });
      await act(async () => { await user.keyboard(" "); });
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it("does not fire onPress when disabled (click)", () => {
      const onPress = vi.fn();
      render(<Card isPressable isDisabled onPress={onPress}>Content</Card>);
      // pointer-events:none prevents real clicks; use fireEvent to verify handler logic
      fireEvent.click(screen.getByTestId("ui-card"));
      expect(onPress).not.toHaveBeenCalled();
    });

    it("does not fire onPress when disabled (keyboard)", async () => {
      const onPress = vi.fn();
      const user = userEvent.setup();
      render(<Card isPressable isDisabled onPress={onPress}>Content</Card>);
      act(() => { screen.getByTestId("ui-card").focus(); });
      await user.keyboard("{Enter}");
      expect(onPress).not.toHaveBeenCalled();
    });

    it("isPressable without onPress does not throw on click", async () => {
      const user = userEvent.setup();
      render(<Card isPressable>Content</Card>);
      expect(() => user.click(screen.getByRole("button"))).not.toThrow();
    });

    it("sets data-disabled when isDisabled", () => {
      render(<Card isDisabled>Content</Card>);
      expect(screen.getByTestId("ui-card")).toHaveAttribute("data-disabled", "true");
    });

    it("does not set data-disabled by default", () => {
      render(<Card>Content</Card>);
      expect(screen.getByTestId("ui-card")).not.toHaveAttribute("data-disabled");
    });

    it("sets aria-disabled when isPressable and isDisabled", () => {
      render(<Card isPressable isDisabled>Content</Card>);
      expect(screen.getByTestId("ui-card")).toHaveAttribute("aria-disabled", "true");
    });

    it("sets data-hover on mouse enter", () => {
      render(<Card isPressable>Content</Card>);
      const card = screen.getByRole("button");
      fireEvent.mouseEnter(card);
      expect(card).toHaveAttribute("data-hover", "true");
    });

    it("clears data-hover on mouse leave", () => {
      render(<Card isPressable>Content</Card>);
      const card = screen.getByRole("button");
      fireEvent.mouseEnter(card);
      fireEvent.mouseLeave(card);
      expect(card).not.toHaveAttribute("data-hover");
    });

    it("sets data-pressed on mouse down", () => {
      render(<Card isPressable>Content</Card>);
      const card = screen.getByRole("button");
      fireEvent.mouseDown(card);
      expect(card).toHaveAttribute("data-pressed", "true");
    });

    it("clears data-pressed on mouse up", () => {
      render(<Card isPressable>Content</Card>);
      const card = screen.getByRole("button");
      fireEvent.mouseDown(card);
      fireEvent.mouseUp(card);
      expect(card).not.toHaveAttribute("data-pressed");
    });

    it("sets data-focus on focus", () => {
      render(<Card isPressable>Content</Card>);
      const card = screen.getByRole("button");
      fireEvent.focus(card);
      expect(card).toHaveAttribute("data-focus", "true");
    });

    it("clears data-focus on blur", () => {
      render(<Card isPressable>Content</Card>);
      const card = screen.getByRole("button");
      fireEvent.focus(card);
      fireEvent.blur(card);
      expect(card).not.toHaveAttribute("data-focus");
    });

    it("does not set data-hover on disabled card", () => {
      render(<Card isPressable isDisabled>Content</Card>);
      const card = screen.getByTestId("ui-card");
      fireEvent.mouseEnter(card);
      expect(card).not.toHaveAttribute("data-hover");
    });

    it("data attributes coexist in combined states", () => {
      render(<Card isPressable>Content</Card>);
      const card = screen.getByRole("button");
      fireEvent.mouseEnter(card);
      fireEvent.mouseDown(card);
      fireEvent.focus(card);
      expect(card).toHaveAttribute("data-hover", "true");
      expect(card).toHaveAttribute("data-pressed", "true");
      expect(card).toHaveAttribute("data-focus", "true");
    });

    it("applies ui-card--pressable class when isPressable", () => {
      render(<Card isPressable>Content</Card>);
      expect(screen.getByRole("button")).toHaveClass("ui-card--pressable");
    });

    it("applies ui-card--disabled class when isDisabled", () => {
      render(<Card isDisabled>Content</Card>);
      expect(screen.getByTestId("ui-card")).toHaveClass("ui-card--disabled");
    });
  });
});
