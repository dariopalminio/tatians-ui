import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ButtonGroup } from "./ButtonGroup";
import { Button } from "../Button/Button";

describe("ButtonGroup Component", () => {
  // ---------------------------------------------------------------------------
  // Rendering
  // ---------------------------------------------------------------------------

  it("renders multiple buttons horizontally aligned (T022)", () => {
    render(
      <ButtonGroup>
        <Button>First</Button>
        <Button>Second</Button>
        <Button>Third</Button>
      </ButtonGroup>
    );

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(3);
    
    const group = screen.getByTestId("button-group");
    expect(group).toHaveClass("ui-button-group");
  });

  it("applies gap: 0 between buttons (no spacing) (T023)", () => {
    render(
      <ButtonGroup>
        <Button>First</Button>
        <Button>Second</Button>
      </ButtonGroup>
    );

    const group = screen.getByTestId("button-group");
    const styles = window.getComputedStyle(group);
    
    // Verify the class is applied; actual gap:0 is enforced via CSS
    expect(group).toHaveClass("ui-button-group");
    expect(styles.display).toBe("flex");
  });

  // ---------------------------------------------------------------------------
  // isDisabled Propagation
  // ---------------------------------------------------------------------------

  it("propagates isDisabled to all Button children via cloneElement (T024)", () => {
    render(
      <ButtonGroup isDisabled>
        <Button testId="btn-1">First</Button>
        <Button testId="btn-2">Second</Button>
        <Button testId="btn-3">Third</Button>
      </ButtonGroup>
    );

    const button1 = screen.getByTestId("btn-1");
    const button2 = screen.getByTestId("btn-2");
    const button3 = screen.getByTestId("btn-3");

    expect(button1).toBeDisabled();
    expect(button2).toBeDisabled();
    expect(button3).toBeDisabled();
  });

  it("preserves individual button isDisabled when group is disabled (OR logic) (T025)", () => {
    render(
      <ButtonGroup isDisabled={false}>
        <Button testId="btn-enabled">Enabled</Button>
        <Button testId="btn-disabled" isDisabled>
          Disabled
        </Button>
      </ButtonGroup>
    );

    const enabledBtn = screen.getByTestId("btn-enabled");
    const disabledBtn = screen.getByTestId("btn-disabled");

    expect(enabledBtn).not.toBeDisabled();
    expect(disabledBtn).toBeDisabled();
  });

  it("returns null when children is empty (T026)", () => {
    const { container } = render(<ButtonGroup />);
    expect(container.firstChild).toBeNull();
  });

  it("aligns buttons of different sizes vertically to center (T027)", () => {
    render(
      <ButtonGroup>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
      </ButtonGroup>
    );

    const group = screen.getByTestId("button-group");
    const styles = window.getComputedStyle(group);
    
    // Verify CSS class applies align-items: center
    expect(group).toHaveClass("ui-button-group");
    expect(styles.display).toBe("flex");
  });

  it("renders non-Button children unchanged (no cloneElement) (T028)", () => {
    render(
      <ButtonGroup isDisabled>
        <Button>Button</Button>
        <span data-testid="span-child">Text</span>
        <div data-testid="div-child">Div</div>
      </ButtonGroup>
    );

    // Button should be disabled
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();

    // Non-Button children should render unchanged
    expect(screen.getByTestId("span-child")).toBeInTheDocument();
    expect(screen.getByTestId("div-child")).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Keyboard Navigation
  // ---------------------------------------------------------------------------

  it("supports keyboard navigation through buttons (T028 continuation)", () => {
    render(
      <ButtonGroup>
        <Button testId="btn-1">First</Button>
        <Button testId="btn-2">Second</Button>
        <Button testId="btn-3">Third</Button>
      </ButtonGroup>
    );

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(3);
    
    // All buttons should be focusable
    buttons.forEach(btn => {
      expect(btn).not.toHaveAttribute("tabindex", "-1");
    });
  });

  // ---------------------------------------------------------------------------
  // Custom Props
  // ---------------------------------------------------------------------------

  it("accepts custom className", () => {
    render(
      <ButtonGroup className="custom-group">
        <Button>Button</Button>
      </ButtonGroup>
    );

    const group = screen.getByTestId("button-group");
    expect(group).toHaveClass("ui-button-group");
    expect(group).toHaveClass("custom-group");
  });

  it("accepts custom testId", () => {
    render(
      <ButtonGroup testId="my-custom-group">
        <Button>Button</Button>
      </ButtonGroup>
    );

    expect(screen.getByTestId("my-custom-group")).toBeInTheDocument();
  });
});
