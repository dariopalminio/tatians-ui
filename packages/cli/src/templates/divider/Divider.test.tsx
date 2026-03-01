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
    });

    it("applies vertical orientation classes and attributes", () => {
      render(<Divider orientation="vertical" />);
      const divider = screen.getByRole("separator");
      expect(divider).toHaveClass("ui-divider--vertical");
      expect(divider).toHaveAttribute("aria-orientation", "vertical");
    });
  });

  describe("Custom element (as prop)", () => {
    it("renders as div when as='div'", () => {
      render(<Divider as="div" />);
      const divider = screen.getByRole("separator");
      expect(divider.tagName).toBe("DIV");
    });
  });

  describe("Accessibility", () => {
    it("has role=separator", () => {
      render(<Divider />);
      expect(screen.getByRole("separator")).toBeInTheDocument();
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
  });
});
