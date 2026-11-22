import { createRef, useState } from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "../../../vitest.setup";
import { Textarea } from "./Textarea";
import type { TextareaProps, TextareaSize } from "./types";
import {
  heightFor,
  installTextareaLayout,
  lines,
  uninstallTextareaLayout,
} from "./textareaTestUtils";

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Consumer that updates `value` on every `onChange` (controlled mode). */
function ControlledTextarea({
  initialValue = "",
  onChange,
  ...props
}: TextareaProps & { initialValue?: string }) {
  const [value, setValue] = useState(initialValue);
  return (
    <Textarea
      label="Comentarios"
      {...props}
      value={value}
      onChange={(event) => {
        setValue(event.target.value);
        onChange?.(event);
      }}
    />
  );
}

const getControl = () => screen.getByRole<HTMLTextAreaElement>("textbox");

describe("Textarea", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    uninstallTextareaLayout();
  });

  // ─── 3.1 Value, label and focus ────────────────────────────────────────────

  describe("Multi-line entry", () => {
    it("renders a native textarea", () => {
      render(<Textarea label="Comentarios" />);
      expect(getControl().tagName).toBe("TEXTAREA");
    });

    it("accepts line breaks typed by the user", async () => {
      const user = userEvent.setup();
      render(<Textarea label="Comentarios" />);

      await user.type(getControl(), "Línea 1{Enter}Línea 2");

      expect(getControl()).toHaveValue("Línea 1\nLínea 2");
    });

    it("shows the placeholder while empty", () => {
      render(<Textarea label="Comentarios" placeholder="Escribe tu comentario" />);
      expect(screen.getByPlaceholderText("Escribe tu comentario")).toBe(getControl());
      expect(getControl()).toHaveValue("");
    });
  });

  describe("Controlled mode", () => {
    it("emits onChange on every keystroke and shows the current value", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<ControlledTextarea onChange={onChange} />);

      await user.type(getControl(), "Hola{Enter}mundo");

      expect(onChange).toHaveBeenCalledTimes("Hola".length + 1 + "mundo".length);
      expect(getControl()).toHaveValue("Hola\nmundo");
      expect(onChange.mock.lastCall?.[0].target.value).toBe("Hola\nmundo");
    });

    it("keeps showing the value when the consumer ignores onChange", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<Textarea label="Comentarios" value="fijo" onChange={onChange} />);

      await user.type(getControl(), "x");

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(getControl()).toHaveValue("fijo");
    });
  });

  describe("Uncontrolled mode", () => {
    it("starts with defaultValue and keeps the user's edits", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<Textarea label="Comentarios" defaultValue="Hola" onChange={onChange} />);

      await user.type(getControl(), " mundo");

      expect(getControl()).toHaveValue("Hola mundo");
      expect(onChange).toHaveBeenCalledTimes(" mundo".length);
    });
  });

  describe("Label", () => {
    it("gives the control its accessible name", () => {
      render(<Textarea label="Comentarios" />);
      expect(screen.getByRole("textbox", { name: "Comentarios" })).toBe(getControl());
    });

    it("moves the focus to the control when clicked", async () => {
      const user = userEvent.setup();
      render(<Textarea label="Comentarios" />);

      await user.click(screen.getByText("Comentarios"));

      expect(getControl()).toHaveFocus();
    });

    it("lets the consumer id take precedence over the generated one", () => {
      render(<Textarea label="Comentarios" id="feedback" />);
      expect(getControl()).toHaveAttribute("id", "feedback");
      expect(screen.getByText("Comentarios")).toHaveAttribute("for", "feedback");
    });

    it("generates an id without colons", () => {
      render(<Textarea label="Comentarios" />);
      expect(getControl().id).toMatch(/^textarea-[^:]+$/);
    });

    it("renders no label without the prop", () => {
      render(<Textarea aria-label="Notas" />);
      expect(screen.queryByTestId("ui-textarea-label")).not.toBeInTheDocument();
      expect(screen.getByRole("textbox", { name: "Notas" })).toBeInTheDocument();
    });

    it("forwards the ref to the textarea element", () => {
      const ref = createRef<HTMLTextAreaElement>();
      render(<Textarea label="Comentarios" ref={ref} />);
      expect(ref.current).toBe(getControl());
    });
  });

  // ─── 3.2 Help, error and states ────────────────────────────────────────────

  describe("Help and error", () => {
    it("shows the description", () => {
      render(<Textarea label="Comentarios" description="Máximo 500 caracteres" />);
      expect(screen.getByText("Máximo 500 caracteres")).toBeInTheDocument();
    });

    it("replaces the description with the error while invalid", () => {
      render(
        <Textarea
          label="Comentarios"
          description="Máximo 500 caracteres"
          isInvalid
          errorMessage="El mensaje es obligatorio"
        />
      );

      expect(screen.getByText("El mensaje es obligatorio")).toBeInTheDocument();
      expect(screen.queryByText("Máximo 500 caracteres")).not.toBeInTheDocument();
    });

    it("hides the error while valid", () => {
      render(
        <Textarea
          label="Comentarios"
          description="Máximo 500 caracteres"
          isInvalid={false}
          errorMessage="El mensaje es obligatorio"
        />
      );

      expect(screen.getByText("Máximo 500 caracteres")).toBeInTheDocument();
      expect(screen.queryByText("El mensaje es obligatorio")).not.toBeInTheDocument();
    });

    it("links the description through aria-describedby", () => {
      render(<Textarea label="Comentarios" description="Máximo 500 caracteres" />);
      expect(getControl()).toHaveAccessibleDescription("Máximo 500 caracteres");
    });

    it("links the error through aria-describedby", () => {
      render(<Textarea label="Mensaje" isInvalid errorMessage="El mensaje es obligatorio" />);
      expect(getControl()).toHaveAccessibleDescription("El mensaje es obligatorio");
    });

    it("has no aria-describedby without helper text", () => {
      render(<Textarea label="Notas" />);
      expect(getControl()).not.toHaveAttribute("aria-describedby");
    });

    it("keeps a consumer aria-describedby alongside the helper text", () => {
      render(
        <>
          <p id="extra">Extra</p>
          <Textarea label="Notas" description="Ayuda" aria-describedby="extra" />
        </>
      );
      expect(getControl()).toHaveAccessibleDescription("Extra Ayuda");
    });
  });

  describe("Invalid and required states", () => {
    it("does not expose aria-invalid or aria-required by default", () => {
      render(<Textarea label="Mensaje" />);
      expect(getControl()).not.toHaveAttribute("aria-invalid");
      expect(getControl()).not.toHaveAttribute("aria-required");
    });

    it("exposes aria-invalid when invalid", () => {
      render(<Textarea label="Mensaje" isInvalid />);
      expect(getControl()).toHaveAttribute("aria-invalid", "true");
    });

    it("exposes aria-required and the label indicator when required, without native required", () => {
      render(<Textarea label="Mensaje" isRequired />);

      expect(getControl()).toHaveAttribute("aria-required", "true");
      expect(getControl()).not.toHaveAttribute("required");
      expect(within(screen.getByTestId("ui-textarea-label")).getByText("*")).toBeInTheDocument();
    });

    it("combines required and invalid with the linked error", () => {
      render(
        <Textarea
          label="Mensaje"
          isRequired
          isInvalid
          errorMessage="El mensaje es obligatorio"
        />
      );

      expect(getControl()).toHaveAttribute("aria-invalid", "true");
      expect(getControl()).toHaveAttribute("aria-required", "true");
      expect(within(screen.getByTestId("ui-textarea-label")).getByText("*")).toBeInTheDocument();
      expect(getControl()).toHaveAccessibleDescription("El mensaje es obligatorio");
    });
  });

  describe("Disabled and read-only states", () => {
    it.each([
      ["disabled", { isDisabled: true }, "disabled"],
      ["read-only", { isReadOnly: true }, "readonly"],
    ] as const)("%s does not accept changes", async (_, stateProps, attribute) => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<Textarea label="Notas" value="texto" onChange={onChange} {...stateProps} />);

      await user.type(getControl(), "x");

      expect(getControl()).toHaveValue("texto");
      expect(onChange).not.toHaveBeenCalled();
      expect(getControl()).toHaveAttribute(attribute);
    });

    it("keeps the read-only control reachable with Tab", async () => {
      const user = userEvent.setup();
      render(
        <>
          <button type="button">Antes</button>
          <Textarea label="Notas" isReadOnly value="texto" />
        </>
      );

      await user.tab();
      await user.tab();

      expect(getControl()).toHaveFocus();
    });

    it("removes the disabled control from the tab order", async () => {
      const user = userEvent.setup();
      render(
        <>
          <button type="button">Antes</button>
          <Textarea label="Notas" isDisabled />
          <button type="button">Después</button>
        </>
      );

      await user.tab();
      await user.tab();

      expect(getControl()).not.toHaveFocus();
      expect(screen.getByRole("button", { name: "Después" })).toHaveFocus();
    });
  });

  describe("Keyboard", () => {
    it("inserts a line break on Enter without submitting the form", async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
      render(
        <form onSubmit={onSubmit}>
          <Textarea label="Comentarios" />
          <button type="submit">Enviar</button>
        </form>
      );

      await user.type(getControl(), "a{Enter}b");

      expect(getControl()).toHaveValue("a\nb");
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("Test ids", () => {
    it("renders ui-textarea on the root by default, and derives the inner ids", () => {
      render(<Textarea label="Comentarios" />);

      expect(screen.getByTestId("ui-textarea")).toHaveClass("ui-textarea");
      expect(screen.getByTestId("ui-textarea-input")).toBe(getControl());
      expect(screen.getByTestId("ui-textarea-label")).toHaveTextContent("Comentarios");
    });

    it("uses the custom testId", () => {
      render(<Textarea label="Comentarios" testId="feedback-comment-input" />);

      expect(screen.getByTestId("feedback-comment-input")).toHaveClass("ui-textarea");
      expect(screen.getByTestId("feedback-comment-input-input")).toBe(getControl());
      expect(screen.queryByTestId("ui-textarea")).not.toBeInTheDocument();
    });
  });

  // ─── 3.3 Rows, auto-resize and accessibility audit ─────────────────────────

  describe("Rows and auto-resize", () => {
    it("starts at 3 rows by default", () => {
      render(<Textarea label="Comentarios" />);
      expect(getControl()).toHaveAttribute("rows", "3");
    });

    it("starts at minRows rows", () => {
      render(<Textarea label="Comentarios" minRows={5} />);
      expect(getControl()).toHaveAttribute("rows", "5");
    });

    it("sizes the control to minRows lines on mount", () => {
      installTextareaLayout();
      render(<Textarea label="Comentarios" minRows={5} />);
      expect(getControl().style.height).toBe(heightFor(5));
    });

    it("grows with the content up to maxRows, then scrolls", async () => {
      installTextareaLayout();
      const user = userEvent.setup();
      render(<ControlledTextarea minRows={3} maxRows={6} />);

      await user.type(getControl(), "1{Enter}2{Enter}3{Enter}4{Enter}5");
      expect(getControl().style.height).toBe(heightFor(5));
      expect(getControl().style.overflowY).toBe("hidden");

      await user.type(getControl(), "{Enter}6{Enter}7{Enter}8{Enter}9{Enter}10");
      expect(getControl().style.height).toBe(heightFor(6));
      expect(getControl().style.overflowY).toBe("auto");
    });

    it("fits a long initial value on mount", () => {
      installTextareaLayout();
      render(<Textarea label="Comentarios" minRows={3} maxRows={6} value={lines(5)} readOnly />);
      expect(getControl().style.height).toBe(heightFor(5));
    });

    it("leaves the inline height untouched with disableAutosize", async () => {
      installTextareaLayout();
      const user = userEvent.setup();
      render(
        <Textarea
          label="Comentarios"
          minRows={3}
          disableAutosize
          style={{ height: "80px" }}
        />
      );

      await user.type(getControl(), lines(10).replace(/\n/g, "{Enter}"));

      expect(getControl()).toHaveAttribute("rows", "3");
      expect(getControl().style.height).toBe("80px");
      expect(getControl().style.overflowY).toBe("");
    });

    it("normalises invalid rows and warns outside production", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(<Textarea label="Comentarios" minRows={0} maxRows={-1} />);

      expect(getControl()).toHaveAttribute("rows", "1");
      expect(warn).toHaveBeenCalledWith("Invalid Textarea minRows: 0. Using 1.");
      expect(warn).toHaveBeenCalledWith("Invalid Textarea maxRows: -1. Using 1.");
    });
  });

  describe("Accessibility audit", () => {
    it.each<[string, TextareaProps]>([
      ["default", { label: "Comentarios", description: "Máximo 500 caracteres" }],
      ["disabled", { label: "Notas", isDisabled: true, defaultValue: "texto" }],
      ["read-only", { label: "Notas", isReadOnly: true, defaultValue: "texto" }],
      ["required", { label: "Mensaje", isRequired: true }],
      [
        "invalid with errorMessage",
        {
          label: "Mensaje",
          isRequired: true,
          isInvalid: true,
          errorMessage: "El mensaje es obligatorio",
        },
      ],
    ])("has no violations in the %s state", async (_, props) => {
      const { container } = render(<Textarea {...props} />);
      expect(await axe(container)).toHaveNoViolations();
    });
  });

  // ─── 4.1 Classes ───────────────────────────────────────────────────────────

  describe("Classes", () => {
    const getRoot = () => screen.getByTestId("ui-textarea");

    it("applies the md size and the autosize modifier by default", () => {
      render(<Textarea label="Comentarios" />);

      expect(getRoot()).toHaveClass("ui-textarea", "ui-textarea--md", "ui-textarea--autosize");
      expect(getControl()).toHaveClass("ui-textarea__control");
    });

    it.each<TextareaSize>(["sm", "md", "lg"])("applies the %s size", (size) => {
      render(<Textarea label="Comentarios" size={size} />);
      expect(getRoot()).toHaveClass(`ui-textarea--${size}`);
    });

    it("falls back to md with an invalid size and warns", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(<Textarea label="Comentarios" size={"xl" as TextareaSize} />);

      expect(getRoot()).toHaveClass("ui-textarea--md");
      expect(warn).toHaveBeenCalledWith('Invalid Textarea size: "xl". Using "md".');
    });

    it("applies the state modifiers to the root", () => {
      render(<Textarea label="Comentarios" isDisabled isReadOnly isInvalid />);

      expect(getRoot()).toHaveClass(
        "ui-textarea--disabled",
        "ui-textarea--readonly",
        "ui-textarea--invalid"
      );
    });

    it("drops the autosize modifier with disableAutosize", () => {
      render(<Textarea label="Comentarios" disableAutosize />);
      expect(getRoot()).not.toHaveClass("ui-textarea--autosize");
    });

    it("applies className to the root", () => {
      render(<Textarea label="Comentarios" className="custom" />);
      expect(getRoot()).toHaveClass("custom");
      expect(getControl()).not.toHaveClass("custom");
    });
  });
});
