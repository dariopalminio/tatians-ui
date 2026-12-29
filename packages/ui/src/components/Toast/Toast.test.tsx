import { useState } from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { axe } from "../../../vitest.setup";
import { Toast } from "./Toast";
import type { ToastProps, ToastVariant } from "./types";

// Tests whose title is a full sentence ("A toast…") verify the @unit scenario of toast.feature
// with that name: keep both in sync (`pnpm lint:spec`).

const VARIANTS: ToastVariant[] = ["success", "error", "warning", "info", "default"];
const POLITE_VARIANTS = VARIANTS.filter((variant) => variant !== "error");

const closeButtonOf = (testId: string) =>
  within(screen.getByTestId(testId)).getByRole("button", { name: "Close" });

/** Consumer that hides the Toast when it asks to be closed. */
function ControlledToast({ onClose, ...props }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);
  return (
    <Toast
      {...props}
      isVisible={isVisible}
      onClose={() => {
        setIsVisible(false);
        onClose?.();
      }}
    />
  );
}

/** Animation controlled by the test, with the parts of CSSAnimation in use. */
function createAnimation(animationName: string) {
  let finish!: () => void;
  let cancel!: () => void;
  const finished = new Promise<void>((resolve, reject) => {
    finish = resolve;
    cancel = () => reject(new DOMException("The animation was canceled", "AbortError"));
  });
  return { animationName, finished, finish, cancel };
}

/** happy-dom runs no CSS animations: declares the ones the browser would. */
function mockAnimations(animations: ReturnType<typeof createAnimation>[]) {
  Object.defineProperty(HTMLElement.prototype, "getAnimations", {
    configurable: true,
    value: () => animations,
  });
}

const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("Toast", () => {
  afterEach(() => {
    Reflect.deleteProperty(HTMLElement.prototype, "getAnimations");
    vi.useRealTimers();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  // ─── Variants ────────────────────────────────────────────────────────────

  describe("variant", () => {
    it.each(VARIANTS)("applies the class of variant='%s'", (variant) => {
      render(<Toast variant={variant} title="Hi" testId="toast" />);
      expect(screen.getByTestId("toast")).toHaveClass("ui-toast", `ui-toast--${variant}`);
    });

    it("A toast without a variant is shown as default", () => {
      render(<Toast title="Hi" testId="toast" />);
      expect(screen.getByTestId("toast")).toHaveClass("ui-toast--default");
    });

    describe("when it is not valid", () => {
      const invalidVariant = "danger" as unknown as ToastVariant;
      let warn: ReturnType<typeof vi.spyOn>;

      beforeEach(() => {
        warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      });

      it("falls back to 'default' and warns in development", () => {
        render(<Toast variant={invalidVariant} title="Hi" />);
        expect(screen.getByTestId("ui-toast-default")).toHaveClass("ui-toast--default");
        expect(screen.getByRole("status")).toBeInTheDocument();
        expect(warn).toHaveBeenCalledWith('Invalid Toast variant: "danger". Using "default".');
      });

      it("does not warn in production", () => {
        vi.stubEnv("NODE_ENV", "production");
        render(<Toast variant={invalidVariant} title="Hi" />);
        expect(screen.getByTestId("ui-toast-default")).toBeInTheDocument();
        expect(warn).not.toHaveBeenCalled();
      });
    });
  });

  // ─── Icon ────────────────────────────────────────────────────────────────

  describe("icon", () => {
    const defaultIconOf = (testId: string) =>
      screen.getByTestId(testId).querySelector(".ui-toast__icon svg");

    it("shows a different decorative icon for each variant", () => {
      const shapes = VARIANTS.map((variant) => {
        const { unmount } = render(<Toast variant={variant} title="Hi" testId="toast" />);
        const icon = defaultIconOf("toast");
        expect(icon).toHaveAttribute("aria-hidden", "true");
        const shape = icon?.innerHTML;
        unmount();
        return shape;
      });
      expect(new Set(shapes).size).toBe(VARIANTS.length);
    });

    it("replaces the default icon and keeps the color and role of the variant", () => {
      render(
        <Toast variant="error" title="Hi" icon={<b data-testid="own-icon">!</b>} testId="toast" />
      );
      expect(screen.getByTestId("own-icon")).toBeInTheDocument();
      expect(defaultIconOf("toast")).toBeNull();
      expect(screen.getByTestId("toast")).toHaveClass("ui-toast--error");
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    it("leaves the custom icon out of the announced message", () => {
      render(<Toast title="Saved" icon={<b data-testid="own-icon">!</b>} />);
      expect(within(screen.getByRole("status")).queryByTestId("own-icon")).toBeNull();
    });

    it("shows the default icon when the custom one is null", () => {
      render(<Toast title="Hi" icon={null} testId="toast" />);
      expect(defaultIconOf("toast")).toBeInTheDocument();
    });
  });

  // ─── Title and description ───────────────────────────────────────────────

  describe("title and description", () => {
    const titleOf = () => document.querySelector(".ui-toast__title");
    const descriptionOf = () => document.querySelector(".ui-toast__description");

    it("shows both", () => {
      render(<Toast title="Cambios guardados" description="Tu perfil está actualizado" />);
      expect(screen.getByText("Cambios guardados")).toBeInTheDocument();
      expect(screen.getByText("Tu perfil está actualizado")).toBeInTheDocument();
    });

    describe("A toast without a title leaves no empty title", () => {
      it.each([undefined, ""])("title=%j", (title) => {
        render(<Toast title={title} description="Copiado al portapapeles" />);
        expect(screen.getByText("Copiado al portapapeles")).toBeInTheDocument();
        expect(titleOf()).toBeNull();
      });
    });

    it.each([undefined, ""])("leaves no description element for description=%j", (description) => {
      render(<Toast title="Copiado" description={description} />);
      expect(screen.getByText("Copiado")).toBeInTheDocument();
      expect(descriptionOf()).toBeNull();
    });
  });

  // ─── Announcement ────────────────────────────────────────────────────────

  describe("role and aria-live", () => {
    it.each(POLITE_VARIANTS)("exposes '%s' as a polite status", (variant) => {
      render(<Toast variant={variant} title="Hi" />);
      expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
      expect(screen.queryByRole("alert")).toBeNull();
    });

    it("exposes 'error' as an assertive alert", () => {
      render(<Toast variant="error" title="No se pudo guardar" />);
      expect(screen.getByRole("alert")).toHaveAttribute("aria-live", "assertive");
      expect(screen.queryByRole("status")).toBeNull();
    });

    it("announces only the title and the description, not the close button", () => {
      render(<Toast variant="error" title="No se pudo guardar" description="Reintenta" />);
      const message = screen.getByRole("alert");
      expect(message).toHaveTextContent(/^No se pudo guardarReintenta$/);
      expect(within(message).queryByRole("button")).toBeNull();
    });
  });

  describe("two-step announcement", () => {
    const textOf = () => document.querySelector(".ui-toast__text") as HTMLElement;
    const message = { title: "Cambios guardados", description: "Tu perfil está actualizado" };

    beforeEach(() => {
      vi.useFakeTimers();
    });

    it.each(POLITE_VARIANTS)(
      "'%s' inserts the exposed text 100 ms after its region, without changing it",
      (variant) => {
        render(<Toast variant={variant} {...message} />);
        const hiddenText = textOf();
        const visibleText = hiddenText.textContent;
        expect(hiddenText).toHaveAttribute("aria-hidden", "true");
        expect(visibleText).toBe("Cambios guardadosTu perfil está actualizado");

        advance(99);
        expect(textOf()).toBe(hiddenText);

        advance(1);
        expect(textOf()).not.toBe(hiddenText);
        expect(hiddenText).not.toBeInTheDocument();
        expect(textOf()).not.toHaveAttribute("aria-hidden");
        expect(textOf().textContent).toBe(visibleText);
        expect(screen.getByRole("status")).toContainElement(textOf());
      }
    );

    it("'error' exposes the text from the first render", () => {
      render(<Toast variant="error" {...message} />);
      const text = textOf();
      expect(text).not.toHaveAttribute("aria-hidden");

      advance(100);
      expect(textOf()).toBe(text);
    });

    it.each(VARIANTS)("'%s' hides the text again while it leaves", (variant) => {
      mockAnimations([createAnimation("ui-toast-out")]);
      const { rerender } = render(<Toast variant={variant} {...message} />);
      advance(100);
      expect(textOf()).not.toHaveAttribute("aria-hidden");

      rerender(<Toast variant={variant} {...message} isVisible={false} />);
      expect(textOf()).toHaveAttribute("aria-hidden", "true");
    });

    it("announces the message again when the Toast reappears during the exit", () => {
      mockAnimations([createAnimation("ui-toast-out")]);
      const { rerender } = render(<Toast {...message} />);
      advance(100);
      rerender(<Toast {...message} isVisible={false} />);
      rerender(<Toast {...message} />);
      expect(textOf()).toHaveAttribute("aria-hidden", "true");

      advance(100);
      expect(textOf()).not.toHaveAttribute("aria-hidden");
    });
  });

  // ─── Visibility ──────────────────────────────────────────────────────────

  describe("isVisible", () => {
    it("shows the Toast by default", () => {
      render(<Toast title="Hi" />);
      expect(screen.getByTestId("ui-toast-default")).toBeInTheDocument();
    });

    it("A toast that starts hidden is not on the page", () => {
      const { container } = render(<Toast title="Hi" isVisible={false} />);
      expect(container).toBeEmptyDOMElement();
    });

    it("removes the Toast from the DOM when it becomes false", () => {
      const { container, rerender } = render(<Toast title="Hi" />);
      rerender(<Toast title="Hi" isVisible={false} />);
      expect(container).toBeEmptyDOMElement();
    });

    it("does not take the focus when the Toast appears", () => {
      const renderPage = (isVisible: boolean) => (
        <>
          <input aria-label="Nota" />
          <Toast title="Hi" isVisible={isVisible} />
        </>
      );
      const { rerender } = render(renderPage(false));
      screen.getByLabelText("Nota").focus();
      rerender(renderPage(true));
      expect(screen.getByLabelText("Nota")).toHaveFocus();
    });
  });

  // ─── Close button ────────────────────────────────────────────────────────

  describe("close button", () => {
    it("The close button is a native button named Close", () => {
      render(<Toast title="Hi" />);
      const button = screen.getByRole("button", { name: "Close" });
      expect(button.tagName).toBe("BUTTON");
      expect(button).toHaveAttribute("type", "button");
      expect(button).not.toHaveAttribute("tabindex");
    });

    it("calls onClose once and disappears when the consumer hides it", () => {
      const onClose = vi.fn();
      render(<ControlledToast variant="error" title="Hi" timeout={0} onClose={onClose} testId="toast" />);
      fireEvent.click(closeButtonOf("toast"));
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(screen.queryByTestId("toast")).toBeNull();
    });

    it("A toast stays open when its consumer ignores the close request", () => {
      const onClose = vi.fn();
      render(<Toast title="Hi" onClose={onClose} testId="toast" />);
      fireEvent.click(closeButtonOf("toast"));
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(screen.getByTestId("toast")).toBeInTheDocument();
    });

    it("does not fail without onClose", () => {
      render(<Toast title="Hi" testId="toast" />);
      expect(() => fireEvent.click(closeButtonOf("toast"))).not.toThrow();
    });

    it("closes one of three Toasts without affecting the others", () => {
      render(
        <>
          {[1, 2, 3].map((n) => (
            <ControlledToast key={n} title={`Toast ${n}`} timeout={0} testId={`toast-${n}`} />
          ))}
        </>
      );
      fireEvent.click(closeButtonOf("toast-2"));
      expect(screen.queryByTestId("toast-2")).toBeNull();
      expect(screen.getByTestId("toast-1")).toBeInTheDocument();
      expect(screen.getByTestId("toast-3")).toBeInTheDocument();
    });
  });

  // ─── Exit animation ──────────────────────────────────────────────────────

  describe("exit animation", () => {
    it("A hidden toast leaves the page when its exit animation ends", async () => {
      const exit = createAnimation("ui-toast-out");
      mockAnimations([exit]);
      render(<ControlledToast title="Hi" testId="toast" />);
      expect(screen.getByTestId("toast")).not.toHaveClass("ui-toast--exiting");

      fireEvent.click(closeButtonOf("toast"));
      await act(async () => {});
      expect(screen.getByTestId("toast")).toHaveClass("ui-toast--exiting");

      await act(async () => exit.finish());
      expect(screen.queryByTestId("toast")).toBeNull();
    });

    it("removes the Toast at once when there is no animation", () => {
      mockAnimations([]);
      render(<ControlledToast title="Hi" testId="toast" />);
      fireEvent.click(closeButtonOf("toast"));
      expect(screen.queryByTestId("toast")).toBeNull();
    });

    it("removes the Toast when the exit animation is canceled", async () => {
      const exit = createAnimation("ui-toast-out");
      mockAnimations([exit]);
      render(<ControlledToast title="Hi" testId="toast" />);
      fireEvent.click(closeButtonOf("toast"));

      await act(async () => exit.cancel());
      expect(screen.queryByTestId("toast")).toBeNull();
    });

    it("waits only for its own exit animation, not for an endless one", async () => {
      const exit = createAnimation("ui-toast-out");
      mockAnimations([createAnimation("consumer-pulse"), exit]);
      render(<ControlledToast title="Hi" testId="toast" />);
      fireEvent.click(closeButtonOf("toast"));
      expect(screen.getByTestId("toast")).toBeInTheDocument();

      await act(async () => exit.finish());
      expect(screen.queryByTestId("toast")).toBeNull();
    });

    it("does not wait for an endless animation when it has no exit animation", () => {
      mockAnimations([createAnimation("consumer-pulse")]);
      render(<ControlledToast title="Hi" testId="toast" />);
      fireEvent.click(closeButtonOf("toast"));
      expect(screen.queryByTestId("toast")).toBeNull();
    });

    it("stays when it is shown again during the exit, and can exit later", async () => {
      const firstExit = createAnimation("ui-toast-out");
      mockAnimations([firstExit]);
      const { rerender } = render(<Toast title="Hi" testId="toast" />);
      rerender(<Toast title="Hi" isVisible={false} testId="toast" />);
      rerender(<Toast title="Hi" testId="toast" />);

      // The browser cancels the exit animation when its class goes away.
      await act(async () => firstExit.cancel());
      expect(screen.getByTestId("toast")).toBeInTheDocument();
      expect(screen.getByTestId("toast")).not.toHaveClass("ui-toast--exiting");

      const secondExit = createAnimation("ui-toast-out");
      mockAnimations([secondExit]);
      rerender(<Toast title="Hi" isVisible={false} testId="toast" />);
      await act(async () => secondExit.finish());
      expect(screen.queryByTestId("toast")).toBeNull();
    });

    it("calls onClose once on a double click", () => {
      mockAnimations([createAnimation("ui-toast-out")]);
      const onClose = vi.fn();
      render(<ControlledToast title="Hi" onClose={onClose} testId="toast" />);
      fireEvent.click(closeButtonOf("toast"));
      fireEvent.click(closeButtonOf("toast"));
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  // ─── Automatic close and pause ───────────────────────────────────────────

  describe("automatic close", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    it("calls onClose once and disappears when timeout expires", () => {
      const onClose = vi.fn();
      render(<ControlledToast variant="success" title="Hi" timeout={3000} onClose={onClose} testId="toast" />);
      advance(2900);
      expect(onClose).not.toHaveBeenCalled();
      expect(screen.getByTestId("toast")).toBeInTheDocument();

      advance(100);
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(screen.queryByTestId("toast")).toBeNull();
    });

    describe("A toast without a time limit of its own closes after 5 seconds", () => {
      it.each(VARIANTS)("variant='%s'", (variant) => {
        const onClose = vi.fn();
        render(<Toast variant={variant} title="Hi" onClose={onClose} />);
        advance(4999);
        expect(onClose).not.toHaveBeenCalled();
        advance(1);
        expect(onClose).toHaveBeenCalledTimes(1);
      });
    });

    it("A persistent toast never asks to close by itself", () => {
      const onClose = vi.fn();
      render(<ControlledToast variant="error" title="Hi" timeout={0} onClose={onClose} testId="toast" />);
      advance(60_000);
      expect(onClose).not.toHaveBeenCalled();
      expect(screen.getByTestId("toast")).toBeInTheDocument();
    });

    it("A toast closed by the user does not ask to close again", () => {
      const onClose = vi.fn();
      render(<ControlledToast title="Hi" timeout={3000} onClose={onClose} testId="toast" />);
      advance(1000);
      fireEvent.click(closeButtonOf("toast"));
      advance(3000);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("Updating the message does not restart the countdown", () => {
      const onClose = vi.fn();
      const { rerender } = render(<Toast description="1 of 2" timeout={3000} onClose={onClose} />);
      advance(2000);
      rerender(<Toast description="2 of 2" timeout={3000} onClose={onClose} />);
      advance(1000);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("pause", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    it("stops under the pointer and resumes with the remaining time", () => {
      const onClose = vi.fn();
      render(<Toast title="Hi" timeout={3000} onClose={onClose} testId="toast" />);
      advance(1000);
      fireEvent.pointerEnter(screen.getByTestId("toast"));
      advance(10_000);
      expect(onClose).not.toHaveBeenCalled();

      fireEvent.pointerLeave(screen.getByTestId("toast"));
      advance(1999);
      expect(onClose).not.toHaveBeenCalled();
      advance(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("stops while the focus is inside", () => {
      const onClose = vi.fn();
      render(<Toast title="Hi" timeout={3000} onClose={onClose} testId="toast" />);
      act(() => closeButtonOf("toast").focus());
      advance(10_000);
      expect(onClose).not.toHaveBeenCalled();

      act(() => closeButtonOf("toast").blur());
      advance(3000);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("ignores focus moves between elements of the Toast", () => {
      const onClose = vi.fn();
      render(
        <Toast title="Hi" icon={<button>Details</button>} timeout={3000} onClose={onClose} testId="toast" />
      );
      const details = screen.getByRole("button", { name: "Details" });
      fireEvent.focus(details);
      fireEvent.blur(details, { relatedTarget: closeButtonOf("toast") });
      advance(10_000);
      expect(onClose).not.toHaveBeenCalled();
    });

    it("The countdown stays paused while the pointer or the focus remains", () => {
      const onClose = vi.fn();
      render(<Toast title="Hi" timeout={3000} onClose={onClose} testId="toast" />);
      fireEvent.pointerEnter(screen.getByTestId("toast"));
      act(() => closeButtonOf("toast").focus());
      fireEvent.pointerLeave(screen.getByTestId("toast"));
      advance(10_000);
      expect(onClose).not.toHaveBeenCalled();

      act(() => closeButtonOf("toast").blur());
      advance(3000);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("pauses one of two Toasts without affecting the other", () => {
      render(
        <>
          <ControlledToast title="First" timeout={3000} testId="toast-1" />
          <ControlledToast title="Second" timeout={3000} testId="toast-2" />
        </>
      );
      fireEvent.pointerEnter(screen.getByTestId("toast-1"));
      advance(5000);
      expect(screen.getByTestId("toast-1")).toBeInTheDocument();
      expect(screen.queryByTestId("toast-2")).toBeNull();
    });

    // The browser fires no pointerleave when it removes the element under the pointer.
    it("closes by itself on the next appearance after being closed with the pointer over it", () => {
      const onClose = vi.fn();
      const renderToast = (isVisible: boolean) => (
        <Toast title="Hi" timeout={3000} isVisible={isVisible} onClose={onClose} testId="toast" />
      );
      const { rerender } = render(renderToast(true));
      fireEvent.pointerEnter(screen.getByTestId("toast"));
      fireEvent.click(closeButtonOf("toast"));
      rerender(renderToast(false));
      expect(screen.queryByTestId("toast")).toBeNull();
      onClose.mockClear();

      rerender(renderToast(true));
      advance(3000);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("stays paused when it reappears during the exit with the pointer still over it", () => {
      mockAnimations([createAnimation("ui-toast-out")]);
      const onClose = vi.fn();
      const renderToast = (isVisible: boolean) => (
        <Toast title="Hi" timeout={3000} isVisible={isVisible} onClose={onClose} testId="toast" />
      );
      const { rerender } = render(renderToast(true));
      fireEvent.pointerEnter(screen.getByTestId("toast"));
      rerender(renderToast(false));
      rerender(renderToast(true));
      advance(10_000);
      expect(onClose).not.toHaveBeenCalled();
    });
  });

  // ─── className and testId ────────────────────────────────────────────────

  describe("className and testId", () => {
    it("adds className to the root without removing its own classes", () => {
      render(<Toast title="Hi" className="my-toast" testId="toast" />);
      expect(screen.getByTestId("toast")).toHaveClass("ui-toast", "ui-toast--default", "my-toast");
    });

    describe("A toast is identified by its variant by default", () => {
      it.each(VARIANTS)("variant='%s'", (variant) => {
        render(<Toast variant={variant} title="Hi" />);
        expect(screen.getByTestId(`ui-toast-${variant}`)).toHaveClass("ui-toast");
      });
    });

    it("A toast uses the identifier given by its consumer", () => {
      render(<Toast title="Hi" testId="profile-toast-saved" />);
      const root = screen.getByTestId("profile-toast-saved");
      expect(root).toHaveClass("ui-toast");
      expect(screen.queryByTestId("ui-toast-default")).toBeNull();
      expect(screen.getByTestId("profile-toast-saved-close")).toBe(
        screen.getByRole("button", { name: "Close" })
      );
      expect(screen.getByTestId("profile-toast-saved-close-icon")).toBeInTheDocument();
      expect(screen.queryByTestId("close-icon")).toBeNull();
    });
  });

  // ─── Accessibility ───────────────────────────────────────────────────────

  describe("axe", () => {
    it.each(VARIANTS)("reports no violations for variant='%s'", async (variant) => {
      const { container } = render(
        <Toast variant={variant} title="Título" description="Descripción" timeout={0} />
      );
      await waitFor(() => expect(container.querySelector("div[aria-hidden]")).toBeNull());
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
