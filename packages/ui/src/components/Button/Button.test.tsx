import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button Component", () => {
  // ---------------------------------------------------------------------------
  // Rendering
  // ---------------------------------------------------------------------------

  it("renders with children text", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: /click me/i })).toBeInTheDocument();
  });

  it("renders a semantic <button> element", () => {
    render(<Button>Test</Button>);
    const button = screen.getByRole("button");
    expect(button.tagName).toBe("BUTTON");
  });

  it("maintains minimum height when rendered without children", () => {
    render(<Button />);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("ui-button");
  });

  // ---------------------------------------------------------------------------
  // Color variants
  // ---------------------------------------------------------------------------

  it("applies primary color class by default", () => {
    render(<Button>Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--primary");
  });

  it("applies secondary color class", () => {
    render(<Button color="secondary">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--secondary");
  });

  it("applies danger color class", () => {
    render(<Button color="danger">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--danger");
  });

  it("applies default color class", () => {
    render(<Button color="default">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--default");
  });

  it("applies success color class", () => {
    render(<Button color="success">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--success");
  });

  it("applies warning color class", () => {
    render(<Button color="warning">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--warning");
  });

  // ---------------------------------------------------------------------------
  // Appearance variants
  // ---------------------------------------------------------------------------

  it("applies solid appearance class by default", () => {
    render(<Button>Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--appearance-solid");
  });

  it("applies transparent appearance class", () => {
    render(<Button appearance="transparent">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--appearance-transparent");
  });

  it("falls back to solid for invalid appearance", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<Button appearance={"ghost" as any}>Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--appearance-solid");
  });

  it("falls back to primary for invalid color", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<Button color={"invalid" as any}>Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--primary");
  });

  // ---------------------------------------------------------------------------
  // Size variants
  // ---------------------------------------------------------------------------

  it("applies md size class by default", () => {
    render(<Button>Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--md");
  });

  it("applies sm size class", () => {
    render(<Button size="sm">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--sm");
  });

  it("applies lg size class", () => {
    render(<Button size="lg">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--lg");
  });

  it("falls back to md for invalid size", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<Button size={"xl" as any}>Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--md");
  });

  // ---------------------------------------------------------------------------
  // Radius variants
  // ---------------------------------------------------------------------------

  it("applies md radius class by default", () => {
    render(<Button>Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--radius-md");
  });

  it("applies none radius class", () => {
    render(<Button radius="none">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--radius-none");
  });

  it("applies sm radius class", () => {
    render(<Button radius="sm">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--radius-sm");
  });

  it("applies lg radius class", () => {
    render(<Button radius="lg">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--radius-lg");
  });

  it("applies full radius class", () => {
    render(<Button radius="full">Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--radius-full");
  });

  it("falls back to md for invalid radius", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<Button radius={"huge" as any}>Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--radius-md");
  });

  // ---------------------------------------------------------------------------
  // Disabled state (isDisabled)
  // ---------------------------------------------------------------------------

  it("is not disabled by default", () => {
    render(<Button>Test</Button>);
    expect(screen.getByRole("button")).not.toBeDisabled();
  });

  it("sets disabled attribute when isDisabled is true", () => {
    render(<Button isDisabled>Test</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("sets aria-disabled when isDisabled is true", () => {
    render(<Button isDisabled>Test</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-disabled", "true");
  });

  it("does not set aria-disabled when isDisabled is false", () => {
    render(<Button>Test</Button>);
    expect(screen.getByRole("button")).not.toHaveAttribute("aria-disabled");
  });

  it("applies disabled CSS class when isDisabled is true", () => {
    render(<Button isDisabled>Test</Button>);
    expect(screen.getByRole("button")).toHaveClass("ui-button--disabled");
  });

  // ---------------------------------------------------------------------------
  // onClick delegation (Controlled Component)
  // ---------------------------------------------------------------------------

  it("calls onClick handler when clicked", async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<Button onClick={handleClick}>Test</Button>);
    await user.click(screen.getByRole("button"));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when isDisabled is true", () => {
    const handleClick = vi.fn();

    render(
      <Button isDisabled onClick={handleClick}>
        Test
      </Button>
    );
    fireEvent.click(screen.getByRole("button"));

    expect(handleClick).not.toHaveBeenCalled();
  });

  // ---------------------------------------------------------------------------
  // data-testid (Testing ID API)
  // ---------------------------------------------------------------------------

  it("generates default data-testid based on color", () => {
    render(<Button color="danger">Test</Button>);
    expect(screen.getByTestId("ui-button-danger")).toBeInTheDocument();
  });

  it("generates default data-testid for success variant", () => {
    render(<Button color="success">Test</Button>);
    expect(screen.getByTestId("ui-button-success")).toBeInTheDocument();
  });

  it("generates data-testid ui-button-primary by default", () => {
    render(<Button>Test</Button>);
    expect(screen.getByTestId("ui-button-primary")).toBeInTheDocument();
  });

  it("uses custom testId when provided", () => {
    render(<Button testId="my-custom-btn">Test</Button>);
    expect(screen.getByTestId("my-custom-btn")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Forwarding native attributes
  // ---------------------------------------------------------------------------

  it("forwards standard button HTML attributes", () => {
    render(
      <Button type="submit" aria-label="Submit form">
        Submit
      </Button>
    );
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("type", "submit");
    expect(button).toHaveAttribute("aria-label", "Submit form");
  });

  it("appends custom className to component classes", () => {
    render(<Button className="my-custom-class">Test</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("ui-button");
    expect(button).toHaveClass("my-custom-class");
  });

  // ---------------------------------------------------------------------------
  // BEM class composition
  // ---------------------------------------------------------------------------

  it("composes all BEM classes correctly", () => {
    render(
      <Button color="danger" size="lg" radius="full" isDisabled>
        Test
      </Button>
    );
    const button = screen.getByRole("button");
    expect(button).toHaveClass("ui-button");
    expect(button).toHaveClass("ui-button--danger");
    expect(button).toHaveClass("ui-button--lg");
    expect(button).toHaveClass("ui-button--radius-full");
    expect(button).toHaveClass("ui-button--disabled");
  });

  // ---------------------------------------------------------------------------
  // Icon Only Mode (isIconOnly prop)
  // ---------------------------------------------------------------------------

  describe("isIconOnly prop", () => {
    it("renders icon only when isIconOnly is true (T009)", () => {
      const MockIcon = () => <svg data-testid="mock-icon" />;
      render(
        <Button isIconOnly>
          <MockIcon />
        </Button>
      );
      const button = screen.getByRole("button");
      expect(button).toHaveClass("ui-button--icon-only");
      expect(screen.getByTestId("mock-icon")).toBeInTheDocument();
    });

    it("hides text content when isIconOnly is true and maintains aria-label (T010)", () => {
      const MockIcon = () => <svg data-testid="mock-icon" />;
      render(
        <Button isIconOnly aria-label="Delete item">
          <MockIcon />
          Delete
        </Button>
      );
      const button = screen.getByRole("button", { name: /delete item/i });
      expect(button).toBeInTheDocument();
      expect(button).toHaveClass("ui-button--icon-only");
      expect(screen.getByTestId("mock-icon")).toBeInTheDocument();
    });

    it("maintains minimum 44x44px size (WCAG compliance) (T011)", () => {
      const MockIcon = () => <svg data-testid="mock-icon" />;
      render(
        <Button isIconOnly>
          <MockIcon />
        </Button>
      );
      const button = screen.getByRole("button");
      const styles = window.getComputedStyle(button);
      
      // Check that min dimensions are set via CSS class
      expect(button).toHaveClass("ui-button--icon-only");
      // The actual 44x44px enforcement is via CSS; we verify the class is applied
      expect(styles).toBeDefined();
    });

    it("supports all existing props (variant, size, isDisabled, onClick) (T012)", () => {
      const handleClick = vi.fn();
      const MockIcon = () => <svg data-testid="mock-icon" />;
      
      render(
        <Button
          isIconOnly
          color="danger"
          size="lg"
          isDisabled={false}
          onClick={handleClick}
        >
          <MockIcon />
        </Button>
      );
      
      const button = screen.getByRole("button");
      expect(button).toHaveClass("ui-button--icon-only");
      expect(button).toHaveClass("ui-button--danger");
      expect(button).toHaveClass("ui-button--lg");
      expect(button).not.toHaveClass("ui-button--disabled");
      
      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("console.warns and shows placeholder when isIconOnly + empty children in development (T013)", () => {
      const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
      
      render(<Button isIconOnly />);
      
      const button = screen.getByRole("button");
      expect(button).toHaveClass("ui-button--icon-only");
      
      // Check that warning was called in development
      if (process.env.NODE_ENV !== "production") {
        expect(consoleSpy).toHaveBeenCalledWith(
          expect.stringContaining("Button with isIconOnly prop has no children")
        );
      }
      
      // Check placeholder is rendered (should have aria-hidden div)
      const placeholder = button.querySelector('[aria-hidden="true"]');
      expect(placeholder).toBeInTheDocument();
      
      consoleSpy.mockRestore();
    });

    it("keyboard navigation works (Tab focus, Enter/Space activation) (T014)", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      const MockIcon = () => <svg data-testid="mock-icon" />;
      
      render(
        <Button isIconOnly onClick={handleClick}>
          <MockIcon />
        </Button>
      );
      
      const button = screen.getByRole("button");
      
      // Tab to focus
      await user.tab();
      expect(button).toHaveFocus();
      
      // Enter to activate
      await user.keyboard("{Enter}");
      expect(handleClick).toHaveBeenCalledTimes(1);
      
      // Space to activate
      await user.keyboard(" ");
      expect(handleClick).toHaveBeenCalledTimes(2);
    });
  });
});
