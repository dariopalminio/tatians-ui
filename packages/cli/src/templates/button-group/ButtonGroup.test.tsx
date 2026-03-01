import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ButtonGroup } from "./ButtonGroup";
import { Button } from "../button/Button";

describe("ButtonGroup Component", () => {
  it("renders multiple buttons", () => {
    render(
      <ButtonGroup>
        <Button>First</Button>
        <Button>Second</Button>
      </ButtonGroup>
    );
    expect(screen.getAllByRole("button")).toHaveLength(2);
  });

  it("returns null when no children", () => {
    const { container } = render(<ButtonGroup />);
    expect(container.firstChild).toBeNull();
  });

  it("propagates isDisabled to all Button children", () => {
    render(
      <ButtonGroup isDisabled>
        <Button testId="btn-1">First</Button>
        <Button testId="btn-2">Second</Button>
      </ButtonGroup>
    );
    expect(screen.getByTestId("btn-1")).toBeDisabled();
    expect(screen.getByTestId("btn-2")).toBeDisabled();
  });

  it("accepts custom className", () => {
    render(
      <ButtonGroup className="custom-group">
        <Button>Button</Button>
      </ButtonGroup>
    );
    const group = screen.getAllByRole("button")[0].closest(".ui-button-group");
    expect(group).toHaveClass("custom-group");
  });

  it("accepts custom testId", () => {
    render(
      <ButtonGroup testId="my-group">
        <Button>Button</Button>
      </ButtonGroup>
    );
    expect(screen.getByTestId("my-group")).toBeInTheDocument();
  });
});
