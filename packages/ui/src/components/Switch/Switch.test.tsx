import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "../../../vitest.setup";
import { Switch } from "./Switch";

function renderSwitch(props: React.ComponentProps<typeof Switch> = {}) {
  return render(
    <Switch {...props}>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Content>Enable notifications</Switch.Content>
    </Switch>
  );
}

describe("Switch", () => {
  // ─── UT: Toggle State ──────────────────────────────────────────────────────

  describe("Toggle State (UT)", () => {
    it("UT-001: toggles from false to true on click", async () => {
      const user = userEvent.setup();
      renderSwitch({ defaultSelected: false });
      const switchEl = screen.getByRole("switch");
      expect(switchEl).toHaveAttribute("aria-checked", "false");
      await act(async () => { await user.click(switchEl); });
      expect(switchEl).toHaveAttribute("aria-checked", "true");
    });

    it("UT-002: toggles from true to false on click", async () => {
      const user = userEvent.setup();
      renderSwitch({ defaultSelected: true });
      const switchEl = screen.getByRole("switch");
      expect(switchEl).toHaveAttribute("aria-checked", "true");
      await act(async () => { await user.click(switchEl); });
      expect(switchEl).toHaveAttribute("aria-checked", "false");
    });

    it("UT-003: does not toggle when isDisabled", () => {
      renderSwitch({ isDisabled: true });
      const switchEl = screen.getByRole("switch");
      expect(switchEl).toHaveAttribute("aria-checked", "false");
      // fireEvent bypasses pointer-events: none; verifies handler guard
      fireEvent.click(switchEl);
      expect(switchEl).toHaveAttribute("aria-checked", "false");
    });
  });

  // ─── CT: Rendering ─────────────────────────────────────────────────────────

  describe("Rendering (CT)", () => {
    it("CT-001: renders with default off state", () => {
      renderSwitch();
      const root = screen.getByTestId("ui-switch");
      expect(root).toBeInTheDocument();
      expect(root).not.toHaveClass("ui-switch--checked");
      expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    });

    it("CT-002: renders in checked state with defaultSelected=true", () => {
      renderSwitch({ defaultSelected: true });
      const root = screen.getByTestId("ui-switch");
      expect(root).toHaveClass("ui-switch--checked");
      expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
    });

    it("CT-003: renders in disabled state with isDisabled=true", () => {
      renderSwitch({ isDisabled: true });
      const root = screen.getByTestId("ui-switch");
      expect(root).toHaveClass("ui-switch--disabled");
      expect(screen.getByRole("switch")).toBeDisabled();
      expect(screen.getByRole("switch")).toHaveAttribute("aria-disabled", "true");
    });

    it("CT-004: SwitchControl has role=switch and aria-checked=false by default", () => {
      renderSwitch();
      const button = screen.getByRole("switch");
      expect(button).toBeInTheDocument();
      expect(button).toHaveAttribute("aria-checked", "false");
    });

    it("CT-005: SwitchControl aria-checked updates to true after click", async () => {
      const user = userEvent.setup();
      renderSwitch();
      await act(async () => { await user.click(screen.getByRole("switch")); });
      expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
    });

    it("CT-006: disabled SwitchControl has tabIndex=-1, aria-disabled and disabled", () => {
      renderSwitch({ isDisabled: true });
      const button = screen.getByRole("switch");
      expect(button).toHaveAttribute("tabIndex", "-1");
      expect(button).toHaveAttribute("aria-disabled", "true");
      expect(button).toBeDisabled();
    });

    it("CT-007: SwitchContent renders with a stable id used for labelling", () => {
      renderSwitch();
      const content = document.querySelector(".ui-switch__content");
      expect(content).toBeInTheDocument();
      expect(content?.id).toBeTruthy();
    });

    it("CT-008: Switch exposes Control, Thumb, and Content as dot notation subcomponents", () => {
      expect(Switch.Control).toBeDefined();
      expect(Switch.Thumb).toBeDefined();
      expect(Switch.Content).toBeDefined();
    });

    it("CT-009: testId defaults to ui-switch", () => {
      renderSwitch();
      expect(screen.getByTestId("ui-switch")).toBeInTheDocument();
    });

    it("CT-010: testId prop overrides the default", () => {
      render(
        <Switch testId="my-toggle">
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          <Switch.Content>Custom id label</Switch.Content>
        </Switch>
      );
      expect(screen.getByTestId("my-toggle")).toBeInTheDocument();
    });
  });

  // ─── CT: Keyboard (AC-2) ───────────────────────────────────────────────────

  describe("Keyboard (CT)", () => {
    it("AC-2: toggles with Space key", async () => {
      const user = userEvent.setup();
      renderSwitch();
      const button = screen.getByRole("switch");
      act(() => { button.focus(); });
      await act(async () => { await user.keyboard(" "); });
      expect(button).toHaveAttribute("aria-checked", "true");
    });
  });

  // ─── CT: Accessibility / axe-core ─────────────────────────────────────────

  describe("Accessibility — axe-core (CT-011 to CT-013)", () => {
    it("CT-011: no axe violations in default (off) state", async () => {
      const { container } = renderSwitch();
      const result = await axe(container);
      expect(result).toHaveNoViolations();
    });

    it("CT-012: no axe violations in checked (on) state", async () => {
      const { container } = renderSwitch({ defaultSelected: true });
      const result = await axe(container);
      expect(result).toHaveNoViolations();
    });

    it("CT-013: no axe violations in disabled state", async () => {
      const { container } = renderSwitch({ isDisabled: true });
      const result = await axe(container);
      expect(result).toHaveNoViolations();
    });
  });

  // ─── IT: Integration ───────────────────────────────────────────────────────

  describe("Integration (IT)", () => {
    it("IT-001: state change propagates to aria-checked and CSS class via context", async () => {
      const user = userEvent.setup();
      renderSwitch({ defaultSelected: false });
      const root = screen.getByTestId("ui-switch");
      const button = screen.getByRole("switch");

      expect(root).not.toHaveClass("ui-switch--checked");
      expect(button).toHaveAttribute("aria-checked", "false");

      await act(async () => { await user.click(button); });

      expect(root).toHaveClass("ui-switch--checked");
      expect(button).toHaveAttribute("aria-checked", "true");
    });

    it("IT-002: button aria-labelledby points to SwitchContent id", () => {
      renderSwitch();
      const button = screen.getByRole("switch");
      const labelledById = button.getAttribute("aria-labelledby");

      expect(labelledById).toBeTruthy();

      const labelElement = document.getElementById(labelledById!);
      expect(labelElement).toBeInTheDocument();
      expect(labelElement).toHaveClass("ui-switch__content");
    });
  });

  // ─── FEAT-027 — Tamaños, posición de etiqueta y aria-label ────────────────
  // RED phase: these tests FAIL until FEAT-027 props are implemented.
  // Props size, labelPlacement and aria-label do not exist yet in types.ts.

  describe("FEAT-027 — Tamaños, posición de etiqueta y aria-label", () => {

    // ── CT: Variantes de tamaño (AC-1) ──────────────────────────────────────

    describe("CT — Variantes de tamaño (size)", () => {
      // RED: fallará hasta FEAT-027 — prop size no existe en SwitchProps
      it("CT-001: size='small' agrega clase BEM ui-switch--small y no agrega ui-switch--large", () => {
        render(
          // @ts-expect-error RED: prop size no existe hasta FEAT-027
          <Switch size="small">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Label</Switch.Content>
          </Switch>
        );
        const root = screen.getByTestId("ui-switch");
        expect(root).toHaveClass("ui-switch--small");
        expect(root).not.toHaveClass("ui-switch--large");
      });

      // RED: fallará hasta FEAT-027 — prop size no existe en SwitchProps
      it("CT-002: size='large' agrega clase BEM ui-switch--large y no agrega ui-switch--small", () => {
        render(
          // @ts-expect-error RED: prop size no existe hasta FEAT-027
          <Switch size="large">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Label</Switch.Content>
          </Switch>
        );
        const root = screen.getByTestId("ui-switch");
        expect(root).toHaveClass("ui-switch--large");
        expect(root).not.toHaveClass("ui-switch--small");
      });

      // RED: fallará hasta FEAT-027 — prop size no existe en SwitchProps
      it("CT-003: size='medium' (explícito) no agrega clase de tamaño", () => {
        render(
          // @ts-expect-error RED: prop size no existe hasta FEAT-027
          <Switch size="medium">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Label</Switch.Content>
          </Switch>
        );
        const root = screen.getByTestId("ui-switch");
        expect(root).not.toHaveClass("ui-switch--small");
        expect(root).not.toHaveClass("ui-switch--large");
      });

      it("CT-004: sin prop size no agrega ninguna clase de tamaño (retrocompatibilidad FEAT-026)", () => {
        renderSwitch();
        const root = screen.getByTestId("ui-switch");
        expect(root).not.toHaveClass("ui-switch--small");
        expect(root).not.toHaveClass("ui-switch--large");
      });
    });

    // ── CT: Posición de etiqueta (AC-2) ─────────────────────────────────────

    describe("CT — Posición de etiqueta (labelPlacement)", () => {
      // RED: fallará hasta FEAT-027 — prop labelPlacement no existe en SwitchProps
      it("CT-005: labelPlacement='left' agrega ui-switch--label-left y no agrega otras clases de posición", () => {
        render(
          // @ts-expect-error RED: prop labelPlacement no existe hasta FEAT-027
          <Switch labelPlacement="left">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Label</Switch.Content>
          </Switch>
        );
        const root = screen.getByTestId("ui-switch");
        expect(root).toHaveClass("ui-switch--label-left");
        expect(root).not.toHaveClass("ui-switch--label-top");
        expect(root).not.toHaveClass("ui-switch--label-bottom");
      });

      // RED: fallará hasta FEAT-027 — prop labelPlacement no existe en SwitchProps
      it("CT-006: labelPlacement='top' agrega ui-switch--label-top", () => {
        render(
          // @ts-expect-error RED: prop labelPlacement no existe hasta FEAT-027
          <Switch labelPlacement="top">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Label</Switch.Content>
          </Switch>
        );
        const root = screen.getByTestId("ui-switch");
        expect(root).toHaveClass("ui-switch--label-top");
      });

      // RED: fallará hasta FEAT-027 — prop labelPlacement no existe en SwitchProps
      it("CT-007: labelPlacement='bottom' agrega ui-switch--label-bottom", () => {
        render(
          // @ts-expect-error RED: prop labelPlacement no existe hasta FEAT-027
          <Switch labelPlacement="bottom">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Label</Switch.Content>
          </Switch>
        );
        const root = screen.getByTestId("ui-switch");
        expect(root).toHaveClass("ui-switch--label-bottom");
      });

      // RED: fallará hasta FEAT-027 — prop labelPlacement no existe en SwitchProps
      it("CT-008: labelPlacement='right' (default) y sin prop no agregan clases de posición", () => {
        const { unmount } = render(
          // @ts-expect-error RED: prop labelPlacement no existe hasta FEAT-027
          <Switch labelPlacement="right">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Label explicit right</Switch.Content>
          </Switch>
        );
        const rootExplicit = screen.getByTestId("ui-switch");
        expect(rootExplicit).not.toHaveClass("ui-switch--label-left");
        expect(rootExplicit).not.toHaveClass("ui-switch--label-top");
        expect(rootExplicit).not.toHaveClass("ui-switch--label-bottom");
        unmount();

        render(
          <Switch>
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Label no prop</Switch.Content>
          </Switch>
        );
        const rootNoProp = screen.getByTestId("ui-switch");
        expect(rootNoProp).not.toHaveClass("ui-switch--label-left");
        expect(rootNoProp).not.toHaveClass("ui-switch--label-top");
        expect(rootNoProp).not.toHaveClass("ui-switch--label-bottom");
      });
    });

    // ── CT: aria-label prop (AC-3) ───────────────────────────────────────────

    describe("CT — aria-label prop (AC-3)", () => {
      // RED: fallará hasta FEAT-027 — prop aria-label no existe en SwitchProps
      // y SwitchControl no lee ariaLabel del contexto todavía
      it("CT-009: aria-label prop → button tiene aria-label y NO tiene aria-labelledby", () => {
        render(
          // @ts-expect-error RED: prop aria-label no existe hasta FEAT-027
          <Switch aria-label="Activar WiFi">
            <Switch.Control><Switch.Thumb /></Switch.Control>
          </Switch>
        );
        const button = screen.getByRole("switch");
        expect(button).toHaveAttribute("aria-label", "Activar WiFi");
        expect(button).not.toHaveAttribute("aria-labelledby");
      });

      it("CT-010: sin aria-label → button tiene aria-labelledby y NO tiene aria-label", () => {
        renderSwitch();
        const button = screen.getByRole("switch");
        expect(button).toHaveAttribute("aria-labelledby");
        expect(button).not.toHaveAttribute("aria-label");
      });

      it("CT-011: retrocompatibilidad completa — sin ninguna prop nueva de FEAT-027", () => {
        // Misma configuración que FEAT-026: sin size, labelPlacement ni aria-label.
        // Verifica que el DOM, clases y atributos aria son idénticos al baseline.
        renderSwitch();
        const root = screen.getByTestId("ui-switch");
        const button = screen.getByRole("switch");
        const content = document.querySelector(".ui-switch__content");

        expect(root).toHaveClass("ui-switch");
        expect(root).not.toHaveClass("ui-switch--small");
        expect(root).not.toHaveClass("ui-switch--large");
        expect(root).not.toHaveClass("ui-switch--label-left");
        expect(root).not.toHaveClass("ui-switch--label-top");
        expect(root).not.toHaveClass("ui-switch--label-bottom");

        expect(button).toHaveAttribute("role", "switch");
        expect(button).toHaveAttribute("aria-checked", "false");
        expect(button).toHaveAttribute("aria-labelledby");
        expect(button).not.toHaveAttribute("aria-label");

        expect(content).toBeInTheDocument();
      });
    });

    // ── UT: Flujo ariaLabel por contexto ────────────────────────────────────

    describe("UT — ariaLabel en contexto (SwitchContextValue.ariaLabel)", () => {
      // RED: fallará hasta FEAT-027 — prop aria-label no existe en SwitchProps
      // y SwitchContextValue no tiene el campo ariaLabel todavía
      it("UT-001: con aria-label en root, button renderiza aria-label del contexto", () => {
        render(
          // @ts-expect-error RED: prop aria-label no existe hasta FEAT-027
          <Switch aria-label="X">
            <Switch.Control><Switch.Thumb /></Switch.Control>
          </Switch>
        );
        const button = screen.getByRole("switch");
        // El contexto propaga ariaLabel="X"; SwitchControl lo aplica al button
        expect(button).toHaveAttribute("aria-label", "X");
      });

      it("UT-002: sin aria-label en root, contexto no propaga ariaLabel — button usa aria-labelledby", () => {
        renderSwitch();
        const button = screen.getByRole("switch");
        // SwitchContextValue.ariaLabel === undefined → SwitchControl usa aria-labelledby
        expect(button).not.toHaveAttribute("aria-label");
        expect(button).toHaveAttribute("aria-labelledby");
      });
    });

    // ── IT: Flujo completo prop → contexto → atributo DOM ───────────────────

    describe("IT — Flujo completo aria-label (prop → contexto → DOM)", () => {
      // RED: fallará hasta FEAT-027 — prop aria-label no existe en SwitchProps
      // y el mecanismo de contexto para ariaLabel no está implementado
      it("IT-001: aria-label en root → button tiene aria-label vía contexto; Switch.Content sigue visible", () => {
        render(
          // @ts-expect-error RED: prop aria-label no existe hasta FEAT-027
          <Switch aria-label="Activar notificaciones">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Activar notificaciones</Switch.Content>
          </Switch>
        );
        const button = screen.getByRole("switch");
        const content = document.querySelector(".ui-switch__content");

        // La prop aria-label llega al button vía contexto (ariaLabel)
        expect(button).toHaveAttribute("aria-label", "Activar notificaciones");
        // Con aria-label activo, el button NO usa aria-labelledby
        expect(button).not.toHaveAttribute("aria-labelledby");
        // Switch.Content sigue visible en el DOM (aria-label no lo elimina)
        expect(content).toBeInTheDocument();
        expect(content).toHaveClass("ui-switch__content");
      });
    });

  });
});
