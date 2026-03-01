import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Divider } from "./Divider";

describe("Divider", () => {
  describe("Default rendering", () => {
    it("renders an hr element by default", () => {
      render(<Divider />);
      const divider = screen.getByRole("separator");
      expect(divider).toBeInTheDocument();
      expect(divider.tagName).toBe("HR");
    });

    it("has default testId ui-divider", () => {
      render(<Divider />);
      expect(screen.getByTestId("ui-divider")).toBeInTheDocument();
    });

    it("defaults to horizontal orientation", () => {
      render(<Divider />);
      const divider = screen.getByRole("separator");
      expect(divider).toHaveAttribute("aria-orientation", "horizontal");
      expect(divider).toHaveAttribute("data-orientation", "horizontal");
    });
  });

  describe("Orientation", () => {
    it("applies horizontal orientation classes and attributes", () => {
      render(<Divider orientation="horizontal" />);
      const divider = screen.getByRole("separator");
      expect(divider).toHaveClass("ui-divider--horizontal");
      expect(divider).toHaveAttribute("aria-orientation", "horizontal");
      expect(divider).toHaveAttribute("data-orientation", "horizontal");
    });

    it("applies vertical orientation classes and attributes", () => {
      render(<Divider orientation="vertical" />);
      const divider = screen.getByRole("separator");
      expect(divider).toHaveClass("ui-divider--vertical");
      expect(divider).toHaveAttribute("aria-orientation", "vertical");
      expect(divider).toHaveAttribute("data-orientation", "vertical");
    });
  });

  describe("Custom element (as prop)", () => {
    it("renders as div when as='div'", () => {
      render(<Divider as="div" />);
      const divider = screen.getByRole("separator");
      expect(divider.tagName).toBe("DIV");
    });

    it("renders as span when as='span'", () => {
      render(<Divider as="span" />);
      const divider = screen.getByRole("separator");
      expect(divider.tagName).toBe("SPAN");
    });

    it("keeps role=separator and aria-orientation when using custom element", () => {
      render(<Divider as="div" orientation="vertical" />);
      const divider = screen.getByRole("separator");
      expect(divider).toHaveAttribute("role", "separator");
      expect(divider).toHaveAttribute("aria-orientation", "vertical");
    });
  });

  describe("Accessibility", () => {
    it("has role=separator", () => {
      render(<Divider />);
      expect(screen.getByRole("separator")).toBeInTheDocument();
    });

    it("exposes aria-orientation=horizontal by default", () => {
      render(<Divider />);
      expect(screen.getByRole("separator")).toHaveAttribute(
        "aria-orientation",
        "horizontal"
      );
    });

    it("exposes aria-orientation=vertical when set", () => {
      render(<Divider orientation="vertical" />);
      expect(screen.getByRole("separator")).toHaveAttribute(
        "aria-orientation",
        "vertical"
      );
    });
  });

  describe("Customization", () => {
    it("accepts custom className and merges with BEM classes", () => {
      render(<Divider className="my-divider" />);
      const divider = screen.getByRole("separator");
      expect(divider).toHaveClass("ui-divider");
      expect(divider).toHaveClass("my-divider");
    });

    it("accepts custom testId", () => {
      render(<Divider testId="custom-divider" />);
      expect(screen.getByTestId("custom-divider")).toBeInTheDocument();
    });

    it("accepts inline style", () => {
      render(<Divider style={{ backgroundColor: "red" }} />);
      expect(screen.getByRole("separator")).toHaveStyle({
        backgroundColor: "red",
      });
    });
  });
});
