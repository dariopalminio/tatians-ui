import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Alert } from "./Alert";

describe("Alert", () => {
  it("renders when isVisible is true (default)", () => {
    render(<Alert title="Test" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toBeInTheDocument();
  });

  it("does not render when isVisible is false", () => {
    render(<Alert title="Test" isVisible={false} testId="ui-alert" />);
    expect(screen.queryByTestId("ui-alert")).not.toBeInTheDocument();
  });

  it("renders title and description", () => {
    render(<Alert title="Title" description="Description" />);
    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("Description")).toBeInTheDocument();
  });

  it("has role='alert'", () => {
    render(<Alert testId="ui-alert" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("close button has aria-label='Close'", () => {
    render(<Alert closeable title="Test" />);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("uses default testId 'ui-alert'", () => {
    render(<Alert />);
    expect(screen.getByTestId("ui-alert")).toBeInTheDocument();
  });

  it("accepts custom testId", () => {
    render(<Alert testId="my-alert" />);
    expect(screen.getByTestId("my-alert")).toBeInTheDocument();
  });

  it("calls onVisibleChange(false) when close button clicked", () => {
    const onVisibleChange = vi.fn();
    render(<Alert title="Test" onVisibleChange={onVisibleChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onVisibleChange).toHaveBeenCalledWith(false);
  });

  it("calls onClose when close button clicked", () => {
    const onClose = vi.fn();
    render(<Alert title="Test" onClose={onClose} />);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("applies color class to root element", () => {
    render(<Alert color="success" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("ui-alert--color-success");
  });

  it("applies variant class", () => {
    render(<Alert variant="solid" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("ui-alert--variant-solid");
  });

  it("applies radius class", () => {
    render(<Alert radius="lg" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("ui-alert--radius-lg");
  });

  it("does not render close button when closeable=false", () => {
    render(<Alert closeable={false} />);
    expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
  });

  it("applies extra className to root element", () => {
    render(<Alert className="extra-class" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("extra-class");
  });
});
