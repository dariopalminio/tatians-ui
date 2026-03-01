import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("renders children", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("uses default testId ui-button-primary", () => {
    render(<Button>Click</Button>);
    expect(screen.getByTestId("ui-button-primary")).toBeInTheDocument();
  });

  it("accepts custom testId", () => {
    render(<Button testId="my-btn">Click</Button>);
    expect(screen.getByTestId("my-btn")).toBeInTheDocument();
  });

  it("applies variant class", () => {
    render(<Button variant="danger" testId="btn">X</Button>);
    expect(screen.getByTestId("btn")).toHaveClass("ui-button--danger");
  });

  it("applies size class", () => {
    render(<Button size="lg" testId="btn">X</Button>);
    expect(screen.getByTestId("btn")).toHaveClass("ui-button--lg");
  });

  it("is disabled when disabled=true", () => {
    render(<Button disabled testId="btn">X</Button>);
    expect(screen.getByTestId("btn")).toBeDisabled();
    expect(screen.getByTestId("btn")).toHaveClass("ui-button--disabled");
  });

  it("is disabled when loading=true", () => {
    render(<Button loading testId="btn">X</Button>);
    expect(screen.getByTestId("btn")).toBeDisabled();
    expect(screen.getByTestId("btn")).toHaveClass("ui-button--loading");
  });

  it("shows spinner when loading=true", () => {
    render(<Button loading>Loading</Button>);
    expect(document.querySelector(".ui-button__spinner")).toBeInTheDocument();
  });

  it("does not call onClick when disabled", () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Click</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("does not call onClick when loading", () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Click</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("calls onClick when active", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("applies extra className", () => {
    render(<Button className="extra" testId="btn">X</Button>);
    expect(screen.getByTestId("btn")).toHaveClass("extra");
  });

  it("has type=button by default", () => {
    render(<Button testId="btn">X</Button>);
    expect(screen.getByTestId("btn")).toHaveAttribute("type", "button");
  });

  it("sets aria-busy when loading", () => {
    render(<Button loading testId="btn">X</Button>);
    expect(screen.getByTestId("btn")).toHaveAttribute("aria-busy", "true");
  });
});
