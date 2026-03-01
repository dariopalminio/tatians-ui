import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Alert } from "./Alert";

describe("Alert", () => {
  // --- Rendering ---

  it("renders when isVisible is true (default)", () => {
    render(<Alert title="Test" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toBeInTheDocument();
  });

  it("does not render when isVisible is false", () => {
    render(<Alert title="Test" isVisible={false} testId="ui-alert" />);
    expect(screen.queryByTestId("ui-alert")).not.toBeInTheDocument();
  });

  it("renders title", () => {
    render(<Alert title="Alert title" />);
    expect(screen.getByText("Alert title")).toBeInTheDocument();
  });

  it("renders description", () => {
    render(<Alert description="Alert description" />);
    expect(screen.getByText("Alert description")).toBeInTheDocument();
  });

  it("renders both title and description", () => {
    render(<Alert title="Title" description="Description" />);
    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("Description")).toBeInTheDocument();
  });

  it("renders with no title or description (icon only)", () => {
    render(<Alert testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toBeInTheDocument();
    expect(screen.queryByText("Title")).not.toBeInTheDocument();
  });

  // --- role and accessibility ---

  it("has role='alert'", () => {
    render(<Alert testId="ui-alert" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("close button has aria-label='Close'", () => {
    render(<Alert closeable title="Test" />);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  // --- testId ---

  it("uses default testId 'ui-alert'", () => {
    render(<Alert />);
    expect(screen.getByTestId("ui-alert")).toBeInTheDocument();
  });

  it("accepts custom testId", () => {
    render(<Alert testId="my-alert" />);
    expect(screen.getByTestId("my-alert")).toBeInTheDocument();
  });

  // --- data attributes ---

  it("has data-visible='true' when visible", () => {
    render(<Alert testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveAttribute("data-visible", "true");
  });

  it("has data-closeable='true' when closeable", () => {
    render(<Alert closeable testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveAttribute("data-closeable", "true");
  });

  it("does not have data-closeable when closeable=false", () => {
    render(<Alert closeable={false} testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).not.toHaveAttribute("data-closeable");
  });

  it("has data-has-title when title is provided", () => {
    render(<Alert title="Hi" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveAttribute("data-has-title", "true");
  });

  it("does not have data-has-title when title is absent", () => {
    render(<Alert testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).not.toHaveAttribute("data-has-title");
  });

  it("has data-has-description when description is provided", () => {
    render(<Alert description="Desc" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveAttribute("data-has-description", "true");
  });

  it("does not have data-has-description when description is absent", () => {
    render(<Alert testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).not.toHaveAttribute("data-has-description");
  });

  // --- Close button ---

  it("renders close button when closeable=true (default)", () => {
    render(<Alert />);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("does not render close button when closeable=false", () => {
    render(<Alert closeable={false} />);
    expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
  });

  // --- Events ---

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

  it("calls both onVisibleChange and onClose when close button clicked", () => {
    const onVisibleChange = vi.fn();
    const onClose = vi.fn();
    render(<Alert title="Test" onVisibleChange={onVisibleChange} onClose={onClose} />);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onVisibleChange).toHaveBeenCalledWith(false);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  // --- Color ---

  it("applies color class to root element", () => {
    render(<Alert color="success" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("ui-alert--color-success");
  });

  it("applies default color class when color is omitted", () => {
    render(<Alert testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("ui-alert--color-default");
  });

  it.each(["default", "primary", "secondary", "success", "warning", "danger"] as const)(
    "applies color class for color='%s'",
    (color) => {
      render(<Alert color={color} testId="ui-alert" />);
      expect(screen.getByTestId("ui-alert")).toHaveClass(`ui-alert--color-${color}`);
    }
  );

  // --- Variant ---

  it("applies variant class", () => {
    render(<Alert variant="solid" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("ui-alert--variant-solid");
  });

  it("applies default variant class (flat)", () => {
    render(<Alert testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("ui-alert--variant-flat");
  });

  it.each(["solid", "bordered", "flat", "faded"] as const)(
    "applies variant class for variant='%s'",
    (variant) => {
      render(<Alert variant={variant} testId="ui-alert" />);
      expect(screen.getByTestId("ui-alert")).toHaveClass(`ui-alert--variant-${variant}`);
    }
  );

  // --- Radius ---

  it("applies radius class", () => {
    render(<Alert radius="lg" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("ui-alert--radius-lg");
  });

  it("applies default radius class (md)", () => {
    render(<Alert testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("ui-alert--radius-md");
  });

  // --- customStyles ---

  it("applies customStyles class to base element", () => {
    render(<Alert testId="ui-alert" customStyles={{ base: "my-custom-base" }} />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("my-custom-base");
  });

  it("applies customStyles class to title element", () => {
    render(
      <Alert title="Hello" customStyles={{ title: "my-title-class" }} />
    );
    const titleEl = screen.getByText("Hello");
    expect(titleEl).toHaveClass("my-title-class");
  });

  it("applies customStyles class to description element", () => {
    render(
      <Alert description="Desc" customStyles={{ description: "my-desc-class" }} />
    );
    const descEl = screen.getByText("Desc");
    expect(descEl).toHaveClass("my-desc-class");
  });

  // --- Slots ---

  it("renders custom alertIcon slot", () => {
    render(
      <Alert slots={{ alertIcon: <span data-testid="custom-icon">!</span> }} />
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("renders custom title slot", () => {
    render(
      <Alert
        title="Original"
        slots={{ title: <strong data-testid="custom-title">Custom</strong> }}
      />
    );
    expect(screen.getByTestId("custom-title")).toBeInTheDocument();
    expect(screen.queryByText("Original")).not.toBeInTheDocument();
  });

  it("renders custom description slot", () => {
    render(
      <Alert
        description="Original"
        slots={{ description: <em data-testid="custom-desc">Custom desc</em> }}
      />
    );
    expect(screen.getByTestId("custom-desc")).toBeInTheDocument();
  });

  it("renders custom closeButton slot", () => {
    render(
      <Alert
        closeable
        slots={{ closeButton: <button data-testid="custom-close">X</button> }}
      />
    );
    expect(screen.getByTestId("custom-close")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
  });

  it("renders custom iconWrapper slot", () => {
    render(
      <Alert
        slots={{ iconWrapper: <div data-testid="custom-icon-wrapper">icon</div> }}
      />
    );
    expect(screen.getByTestId("custom-icon-wrapper")).toBeInTheDocument();
  });

  it("renders custom mainWrapper slot", () => {
    render(
      <Alert
        title="ignored"
        slots={{ mainWrapper: <div data-testid="custom-main">Main</div> }}
      />
    );
    expect(screen.getByTestId("custom-main")).toBeInTheDocument();
    expect(screen.queryByText("ignored")).not.toBeInTheDocument();
  });

  it("renders without errors when slots are empty objects", () => {
    expect(() => render(<Alert slots={{}} />)).not.toThrow();
  });

  // --- className ---

  it("applies extra className to root element", () => {
    render(<Alert className="extra-class" testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("extra-class");
  });

  // --- Invalid props (fallback to defaults) ---

  it("falls back to default color for invalid color prop", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<Alert color={"invalid" as any} testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("ui-alert--color-default");
  });

  it("falls back to flat variant for invalid variant prop", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<Alert variant={"invalid" as any} testId="ui-alert" />);
    expect(screen.getByTestId("ui-alert")).toHaveClass("ui-alert--variant-flat");
  });
});
