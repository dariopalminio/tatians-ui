import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "./Modal";
import { ModalContent } from "./ModalContent";
import { ModalHeader } from "./ModalHeader";
import { ModalBody } from "./ModalBody";
import { ModalFooter } from "./ModalFooter";
import { useDisclosure } from "./useDisclosure";
import { renderHook, act } from "@testing-library/react";

// Helper: render a complete modal
function renderModal(props: Partial<Parameters<typeof Modal>[0]> = {}) {
  const onOpenChange = props.onOpenChange ?? vi.fn();
  return render(
    <Modal isOpen={true} onOpenChange={onOpenChange} {...props}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader>Test Title</ModalHeader>
            <ModalBody>Test Body</ModalBody>
            <ModalFooter>
              <button onClick={onClose}>Close</button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

describe("Modal", () => {
  describe("Rendering", () => {
    it("renders nothing when isOpen is false", () => {
      render(
        <Modal isOpen={false} onOpenChange={vi.fn()}>
          <ModalContent>{() => <div>content</div>}</ModalContent>
        </Modal>
      );
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("renders dialog when isOpen is true", () => {
      renderModal();
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });

    it("renders header, body, and footer content", () => {
      renderModal();
      expect(screen.getByText("Test Title")).toBeInTheDocument();
      expect(screen.getByText("Test Body")).toBeInTheDocument();
      expect(screen.getByText("Close")).toBeInTheDocument();
    });

    it("renders with default testId", () => {
      renderModal();
      expect(screen.getByTestId("ui-modal")).toBeInTheDocument();
      expect(screen.getByTestId("ui-modal-backdrop")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      renderModal({ testId: "custom-modal" });
      expect(screen.getByTestId("custom-modal")).toBeInTheDocument();
      expect(screen.getByTestId("custom-modal-backdrop")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("dialog has role='dialog' and aria-modal='true'", () => {
      renderModal();
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveAttribute("aria-modal", "true");
    });

    it("backdrop has aria-hidden='true'", () => {
      renderModal();
      expect(screen.getByTestId("ui-modal-backdrop")).toHaveAttribute("aria-hidden", "true");
    });
  });

  describe("Dismissal", () => {
    it("calls onOpenChange(false) when Escape is pressed", () => {
      const onOpenChange = vi.fn();
      renderModal({ onOpenChange });
      fireEvent.keyDown(document, { key: "Escape" });
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it("does not close on Escape when isKeyboardDismissDisabled=true", () => {
      const onOpenChange = vi.fn();
      renderModal({ onOpenChange, isKeyboardDismissDisabled: true });
      fireEvent.keyDown(document, { key: "Escape" });
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it("calls onOpenChange(false) when clicking outside the dialog (wrapper overlay)", () => {
      const onOpenChange = vi.fn();
      renderModal({ onOpenChange });
      // The wrapper overlay sits on top of the visual backdrop; clicking it
      // (not on the dialog itself) triggers dismissal
      fireEvent.click(screen.getByTestId("ui-modal"));
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it("does not close on outside click when isDismissable=false", () => {
      const onOpenChange = vi.fn();
      renderModal({ onOpenChange, isDismissable: false });
      fireEvent.click(screen.getByTestId("ui-modal"));
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it("calls onClose when Close button inside modal is clicked", async () => {
      const onOpenChange = vi.fn();
      const user = userEvent.setup();
      renderModal({ onOpenChange });
      await user.click(screen.getByText("Close"));
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });
  });

  describe("Size variants", () => {
    it.each(["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "full"] as const)(
      "applies size class ui-modal--%s",
      (size) => {
        renderModal({ size });
        expect(screen.getByRole("dialog")).toHaveClass(`ui-modal--${size}`);
      }
    );

    it("falls back to md for invalid size", () => {
      renderModal({ size: "invalid" as any });
      expect(screen.getByRole("dialog")).toHaveClass("ui-modal--md");
    });
  });

  describe("Placement variants", () => {
    it.each(["auto", "top", "bottom", "center", "top-center", "bottom-center"] as const)(
      "applies placement class ui-modal-wrapper--%s",
      (placement) => {
        renderModal({ placement });
        expect(screen.getByTestId("ui-modal")).toHaveClass(`ui-modal-wrapper--${placement}`);
      }
    );

    it("falls back to auto for invalid placement", () => {
      renderModal({ placement: "invalid" as any });
      expect(screen.getByTestId("ui-modal")).toHaveClass("ui-modal-wrapper--auto");
    });
  });

  describe("Scroll behavior", () => {
    it("applies scroll-inside class when scrollBehavior=inside", () => {
      renderModal({ scrollBehavior: "inside" });
      expect(screen.getByRole("dialog")).toHaveClass("ui-modal--scroll-inside");
    });

    it("does not apply scroll-inside class when scrollBehavior=outside", () => {
      renderModal({ scrollBehavior: "outside" });
      expect(screen.getByRole("dialog")).not.toHaveClass("ui-modal--scroll-inside");
    });
  });

  describe("Backdrop variants", () => {
    it.each(["transparent", "opaque", "blur"] as const)(
      "applies backdrop class ui-modal-backdrop--%s",
      (backdrop) => {
        renderModal({ backdrop });
        expect(screen.getByTestId("ui-modal-backdrop")).toHaveClass(
          `ui-modal-backdrop--${backdrop}`
        );
      }
    );

    it("falls back to opaque for invalid backdrop", () => {
      renderModal({ backdrop: "invalid" as any });
      expect(screen.getByTestId("ui-modal-backdrop")).toHaveClass("ui-modal-backdrop--opaque");
    });
  });
});

describe("ModalContent", () => {
  it("renders children using render prop", () => {
    render(
      <Modal isOpen onOpenChange={vi.fn()}>
        <ModalContent>{() => <p>render prop content</p>}</ModalContent>
      </Modal>
    );
    expect(screen.getByText("render prop content")).toBeInTheDocument();
  });

  it("passes onClose to render prop children", async () => {
    const onOpenChange = vi.fn();
    const user = userEvent.setup();
    render(
      <Modal isOpen onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => <button onClick={onClose}>Dismiss</button>}
        </ModalContent>
      </Modal>
    );
    await user.click(screen.getByText("Dismiss"));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("accepts custom className", () => {
    render(
      <Modal isOpen onOpenChange={vi.fn()}>
        <ModalContent className="my-dialog">{() => <span>x</span>}</ModalContent>
      </Modal>
    );
    expect(screen.getByRole("dialog")).toHaveClass("my-dialog");
    expect(screen.getByRole("dialog")).toHaveClass("ui-modal");
  });
});

describe("ModalHeader / ModalBody / ModalFooter", () => {
  it("ModalHeader renders with BEM class", () => {
    renderModal();
    const header = screen.getByText("Test Title").closest(".ui-modal__header");
    expect(header).toBeInTheDocument();
  });

  it("ModalBody renders with BEM class", () => {
    renderModal();
    const body = screen.getByText("Test Body").closest(".ui-modal__body");
    expect(body).toBeInTheDocument();
  });

  it("ModalFooter renders with BEM class", () => {
    renderModal();
    const footer = screen.getByText("Close").closest(".ui-modal__footer");
    expect(footer).toBeInTheDocument();
  });

  it("sub-components accept custom className", () => {
    render(
      <Modal isOpen onOpenChange={vi.fn()}>
        <ModalContent>
          {() => (
            <>
              <ModalHeader className="custom-header">H</ModalHeader>
              <ModalBody className="custom-body">B</ModalBody>
              <ModalFooter className="custom-footer">F</ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    );
    expect(document.querySelector(".custom-header")).toBeInTheDocument();
    expect(document.querySelector(".custom-body")).toBeInTheDocument();
    expect(document.querySelector(".custom-footer")).toBeInTheDocument();
  });
});

describe("useDisclosure", () => {
  it("starts with defaultOpen=false", () => {
    const { result } = renderHook(() => useDisclosure());
    expect(result.current.isOpen).toBe(false);
  });

  it("starts with defaultOpen=true", () => {
    const { result } = renderHook(() => useDisclosure(true));
    expect(result.current.isOpen).toBe(true);
  });

  it("onOpen sets isOpen to true", () => {
    const { result } = renderHook(() => useDisclosure());
    act(() => result.current.onOpen());
    expect(result.current.isOpen).toBe(true);
  });

  it("onClose sets isOpen to false", () => {
    const { result } = renderHook(() => useDisclosure(true));
    act(() => result.current.onClose());
    expect(result.current.isOpen).toBe(false);
  });

  it("onToggle flips isOpen", () => {
    const { result } = renderHook(() => useDisclosure());
    act(() => result.current.onToggle());
    expect(result.current.isOpen).toBe(true);
    act(() => result.current.onToggle());
    expect(result.current.isOpen).toBe(false);
  });

  it("onOpenChange sets isOpen", () => {
    const { result } = renderHook(() => useDisclosure());
    act(() => result.current.onOpenChange(true));
    expect(result.current.isOpen).toBe(true);
  });
});
