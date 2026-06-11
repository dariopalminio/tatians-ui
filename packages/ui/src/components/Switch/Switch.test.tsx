import { describe, it, expect, vi } from "vitest";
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

  // ─── FEAT-029 — Icono en thumb y grupo con orientación ───────────────────
  // RED phase: these tests FAIL until FEAT-029 props/components are implemented.
  // thumbIcon prop on SwitchThumb and SwitchGroup component do not exist yet.

  describe("FEAT-029 — Icono en thumb y grupo con orientación", () => {

    // ── UT: SwitchThumb con y sin thumbIcon ─────────────────────────────────

    describe("UT — SwitchThumb thumbIcon", () => {
      // UT-001: SwitchThumb sin thumbIcon no renderiza wrapper interno
      it("UT-001: SwitchThumb sin thumbIcon no contiene hijo .ui-switch__thumb-icon", () => {
        const { container } = render(<Switch.Thumb />);
        const thumb = container.querySelector(".ui-switch__thumb");
        expect(thumb).toBeInTheDocument();
        const iconWrapper = container.querySelector(".ui-switch__thumb-icon");
        expect(iconWrapper).not.toBeInTheDocument();
      });

      // UT-002: SwitchThumb con thumbIcon renderiza el wrapper span interior
      it("UT-002: SwitchThumb con thumbIcon renderiza span.ui-switch__thumb-icon con el icono", () => {
        render(
          <Switch.Thumb thumbIcon={<span data-testid="test-icon">★</span>} />
        );
        const iconWrapper = document.querySelector(".ui-switch__thumb-icon");
        expect(iconWrapper).toBeInTheDocument();
        expect(screen.getByTestId("test-icon")).toBeInTheDocument();
      });

      // UT-003: SwitchGroup sin orientation usa vertical como valor por defecto
      it("UT-003: SwitchGroup sin orientation renderiza sin clase ui-switch-group--horizontal", () => {
        render(
          <Switch.Group>
            <Switch><Switch.Control><Switch.Thumb /></Switch.Control><Switch.Content>A</Switch.Content></Switch>
          </Switch.Group>
        );
        const group = document.querySelector(".ui-switch-group");
        expect(group).toBeInTheDocument();
        expect(group).not.toHaveClass("ui-switch-group--horizontal");
      });

      // UT-004: SwitchGroup con orientation horizontal aplica modificador CSS correcto
      it("UT-004: SwitchGroup con orientation='horizontal' tiene ambas clases ui-switch-group y ui-switch-group--horizontal", () => {
        render(
          <Switch.Group orientation="horizontal">
            <Switch><Switch.Control><Switch.Thumb /></Switch.Control><Switch.Content>A</Switch.Content></Switch>
          </Switch.Group>
        );
        const group = document.querySelector(".ui-switch-group");
        expect(group).toBeInTheDocument();
        expect(group).toHaveClass("ui-switch-group--horizontal");
      });
    });

    // ── CT: Renderizado y accesibilidad del thumbIcon ─────────────────────────

    describe("CT — thumbIcon en SwitchThumb", () => {
      // CT-001: thumbIcon tiene aria-hidden en el wrapper icono
      it("CT-001: el span.ui-switch__thumb-icon tiene aria-hidden='true'", () => {
        render(
          <Switch.Thumb thumbIcon={<span>icono</span>} />
        );
        const iconWrapper = document.querySelector(".ui-switch__thumb-icon");
        expect(iconWrapper).toBeInTheDocument();
        expect(iconWrapper).toHaveAttribute("aria-hidden", "true");
      });

      // CT-002: thumbIcon no aparece en el accessible name del switch
      it("CT-002: el texto del thumbIcon no forma parte del accessible name del button", () => {
        render(
          <Switch>
            <Switch.Control>
              <Switch.Thumb thumbIcon={<span>sol</span>} />
            </Switch.Control>
            <Switch.Content>Tema claro</Switch.Content>
          </Switch>
        );
        const button = screen.getByRole("switch");
        // El accessible name debe ser solo el texto de la etiqueta, sin "sol"
        expect(button).toHaveAccessibleName("Tema claro");
        expect(button).not.toHaveAccessibleName("sol");
      });

      // CT-003: SwitchThumb sin thumbIcon renderiza DOM idéntico a FEAT-026
      it("CT-003: SwitchThumb sin thumbIcon mantiene estructura de FEAT-026 (span sin hijos)", () => {
        const { container } = render(<Switch.Thumb />);
        const thumb = container.querySelector(".ui-switch__thumb");
        expect(thumb).toBeInTheDocument();
        expect(thumb?.tagName).toBe("SPAN");
        expect(thumb).toHaveAttribute("aria-hidden", "true");
        // Sin thumbIcon, el span no tiene hijos
        expect(thumb?.children).toHaveLength(0);
      });

      // CT-004: SwitchGroup orientación vertical no contiene clase --horizontal
      it("CT-004: SwitchGroup sin orientation (vertical) no contiene clase ui-switch-group--horizontal", () => {
        render(
          <Switch.Group>
            <Switch><Switch.Control><Switch.Thumb /></Switch.Control><Switch.Content>WiFi</Switch.Content></Switch>
            <Switch><Switch.Control><Switch.Thumb /></Switch.Control><Switch.Content>BT</Switch.Content></Switch>
          </Switch.Group>
        );
        const group = document.querySelector(".ui-switch-group");
        expect(group).not.toHaveClass("ui-switch-group--horizontal");
      });

      // CT-005: SwitchGroup orientación horizontal contiene clase --horizontal
      it("CT-005: SwitchGroup con orientation='horizontal' contiene clase ui-switch-group--horizontal", () => {
        render(
          <Switch.Group orientation="horizontal">
            <Switch><Switch.Control><Switch.Thumb /></Switch.Control><Switch.Content>WiFi</Switch.Content></Switch>
            <Switch><Switch.Control><Switch.Thumb /></Switch.Control><Switch.Content>BT</Switch.Content></Switch>
          </Switch.Group>
        );
        const group = document.querySelector(".ui-switch-group");
        expect(group).toHaveClass("ui-switch-group--horizontal");
      });

      // CT-006: SwitchGroup renderiza data-testid por defecto
      it("CT-006: SwitchGroup renderiza data-testid='ui-switch-group' por defecto", () => {
        render(
          <Switch.Group>
            <Switch><Switch.Control><Switch.Thumb /></Switch.Control><Switch.Content>A</Switch.Content></Switch>
          </Switch.Group>
        );
        expect(screen.getByTestId("ui-switch-group")).toBeInTheDocument();
      });

      // CT-007: SwitchGroup acepta testId personalizado
      it("CT-007: SwitchGroup con testId='my-group' renderiza data-testid='my-group'", () => {
        render(
          <Switch.Group testId="my-group">
            <Switch><Switch.Control><Switch.Thumb /></Switch.Control><Switch.Content>A</Switch.Content></Switch>
          </Switch.Group>
        );
        expect(screen.getByTestId("my-group")).toBeInTheDocument();
      });

      // CT-008: Switch.Group es accesible como subcomponente compound
      it("CT-008: Switch.Group está disponible como subcomponente compound vía Object.assign", () => {
        expect(Switch.Group).toBeDefined();
        render(
          <Switch.Group orientation="horizontal">
            <Switch><Switch.Control><Switch.Thumb /></Switch.Control><Switch.Content>Test</Switch.Content></Switch>
          </Switch.Group>
        );
        const group = document.querySelector(".ui-switch-group--horizontal");
        expect(group).toBeInTheDocument();
      });
    });

    // ── IT: Integración thumb con icono y grupo independiente de estados ──────

    describe("IT — Integración FEAT-029", () => {
      // IT-001: thumbIcon en SwitchThumb no interfiere con aria-checked del control padre
      it("IT-001: Switch con thumbIcon conserva aria-checked correcto y el icono tiene aria-hidden", () => {
        render(
          <Switch defaultSelected={false}>
            <Switch.Control>
              <Switch.Thumb thumbIcon={<span>☀</span>} />
            </Switch.Control>
            <Switch.Content>Tema claro</Switch.Content>
          </Switch>
        );
        const button = screen.getByRole("switch");
        // aria-checked correcto, no contaminado por el icono
        expect(button).toHaveAttribute("aria-checked", "false");
        // El wrapper del icono tiene aria-hidden
        const iconWrapper = document.querySelector(".ui-switch__thumb-icon");
        expect(iconWrapper).toBeInTheDocument();
        expect(iconWrapper).toHaveAttribute("aria-hidden", "true");
      });

      // IT-002: SwitchGroup con dos switches conserva estados independientes
      it("IT-002: SwitchGroup con dos switches: clic en uno no altera el estado del otro", async () => {
        const user = userEvent.setup();
        render(
          <Switch.Group>
            <Switch defaultSelected={false} testId="switch-a">
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
              <Switch.Content>WiFi</Switch.Content>
            </Switch>
            <Switch defaultSelected={true} testId="switch-b">
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
              <Switch.Content>Bluetooth</Switch.Content>
            </Switch>
          </Switch.Group>
        );

        const switches = screen.getAllByRole("switch");
        const switchA = switches[0];
        const switchB = switches[1];

        expect(switchA).toHaveAttribute("aria-checked", "false");
        expect(switchB).toHaveAttribute("aria-checked", "true");

        // Clic en switchA — solo debe cambiar switchA
        await act(async () => { await user.click(switchA); });

        expect(switchA).toHaveAttribute("aria-checked", "true");
        // switchB no debe haber cambiado
        expect(switchB).toHaveAttribute("aria-checked", "true");
      });
    });

  });

  // ─── FEAT-028 — Modo controlado y descripción accesible ───────────────────
  // RED phase: these tests FAIL until FEAT-028 props are implemented.
  // Props isSelected, onChange and description do not exist yet in types.ts.

  describe("FEAT-028 — Modo controlado y descripción accesible", () => {

    // ── UT: Lógica de toggleChecked y detección de modo ─────────────────────

    describe("UT — Modo controlado vs no controlado", () => {
      // RED: fallará hasta FEAT-028 — prop isSelected no existe en SwitchProps
      it("UT-001: isSelected definido → aria-checked refleja la prop, no estado interno", () => {
        render(
          // @ts-expect-error RED: prop isSelected no existe hasta FEAT-028
          <Switch isSelected={false}>
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Controlled</Switch.Content>
          </Switch>
        );
        expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
      });

      it("UT-002: sin isSelected → aria-checked refleja estado interno (defaultSelected)", () => {
        renderSwitch({ defaultSelected: true });
        expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
      });

      // RED: fallará hasta FEAT-028 — props isSelected y onChange no existen en SwitchProps
      it("UT-003: toggleChecked en modo controlado llama onChange(!isSelected)", async () => {
        const user = userEvent.setup();
        const handleChange = vi.fn();
        render(
          // @ts-expect-error RED: props isSelected y onChange no existen hasta FEAT-028
          <Switch isSelected={false} onChange={handleChange}>
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Controlled</Switch.Content>
          </Switch>
        );
        const switchEl = screen.getByRole("switch");
        await act(async () => { await user.click(switchEl); });
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenCalledWith(true);
      });

      it("UT-004: toggleChecked en modo no controlado actualiza estado interno sin llamar onChange externo", async () => {
        const user = userEvent.setup();
        const handleChange = vi.fn();
        renderSwitch({ defaultSelected: false });
        const switchEl = screen.getByRole("switch");
        await act(async () => { await user.click(switchEl); });
        expect(switchEl).toHaveAttribute("aria-checked", "true");
        expect(handleChange).not.toHaveBeenCalled();
      });

      // RED: fallará hasta FEAT-028 — props isSelected y onChange no existen en SwitchProps
      it("UT-005: onChange no se invoca cuando isDisabled=true", async () => {
        const handleChange = vi.fn();
        render(
          // @ts-expect-error RED: props isSelected y onChange no existen hasta FEAT-028
          <Switch isSelected={false} onChange={handleChange} isDisabled={true}>
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Disabled Controlled</Switch.Content>
          </Switch>
        );
        const switchEl = screen.getByRole("switch");
        fireEvent.click(switchEl);
        expect(handleChange).not.toHaveBeenCalled();
      });

      // RED: fallará hasta FEAT-028 — prop isSelected no existe en SwitchProps
      it("UT-006: Switch controlado sin onChange no lanza error; switch permanece en valor de isSelected", async () => {
        const user = userEvent.setup();
        expect(() =>
          render(
            // @ts-expect-error RED: prop isSelected no existe hasta FEAT-028
            <Switch isSelected={true}>
              <Switch.Control><Switch.Thumb /></Switch.Control>
              <Switch.Content>Read-only controlled</Switch.Content>
            </Switch>
          )
        ).not.toThrow();
        const switchEl = screen.getByRole("switch");
        await act(async () => { await user.click(switchEl); });
        // Sin onChange, el valor controlado no cambia
        expect(switchEl).toHaveAttribute("aria-checked", "true");
      });
    });

    // ── CT: Rendering con isSelected y description ───────────────────────────

    describe("CT — Rendering controlado y descripción", () => {
      // RED: fallará hasta FEAT-028 — prop isSelected no existe en SwitchProps
      it("CT-001: isSelected=false → aria-checked='false' en el button", () => {
        render(
          // @ts-expect-error RED: prop isSelected no existe hasta FEAT-028
          <Switch isSelected={false}>
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Off</Switch.Content>
          </Switch>
        );
        expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
      });

      // RED: fallará hasta FEAT-028 — prop isSelected no existe en SwitchProps
      it("CT-002: isSelected=true → aria-checked='true' en el button", () => {
        render(
          // @ts-expect-error RED: prop isSelected no existe hasta FEAT-028
          <Switch isSelected={true}>
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>On</Switch.Content>
          </Switch>
        );
        expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
      });

      it("CT-003: modo no controlado con defaultSelected=true alterna con clics sucesivos (true→false→true)", async () => {
        const user = userEvent.setup();
        renderSwitch({ defaultSelected: true });
        const switchEl = screen.getByRole("switch");
        expect(switchEl).toHaveAttribute("aria-checked", "true");
        await act(async () => { await user.click(switchEl); });
        expect(switchEl).toHaveAttribute("aria-checked", "false");
        await act(async () => { await user.click(switchEl); });
        expect(switchEl).toHaveAttribute("aria-checked", "true");
      });

      // RED: fallará hasta FEAT-028 — prop description no existe en SwitchProps
      it("CT-004: description='Habilitar 2FA' → root tiene clase ui-switch--with-description y el texto es visible", () => {
        render(
          // @ts-expect-error RED: prop description no existe hasta FEAT-028
          <Switch description="Habilitar 2FA">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>2FA</Switch.Content>
          </Switch>
        );
        const root = screen.getByTestId("ui-switch");
        expect(root).toHaveClass("ui-switch--with-description");
        expect(screen.getByText("Habilitar 2FA")).toBeInTheDocument();
      });

      it("CT-005: sin description → no existe elemento .ui-switch__description en el DOM", () => {
        renderSwitch();
        const span = document.querySelector(".ui-switch__description");
        expect(span).not.toBeInTheDocument();
      });

      // RED: fallará hasta FEAT-028 — prop description no existe en SwitchProps
      it("CT-006: span de descripción tiene id que termina en '-description'", () => {
        render(
          // @ts-expect-error RED: prop description no existe hasta FEAT-028
          <Switch description="Texto descriptivo">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Label</Switch.Content>
          </Switch>
        );
        const span = document.querySelector(".ui-switch__description");
        expect(span).toBeInTheDocument();
        expect(span?.id).toMatch(/-description$/);
      });

      // RED: fallará hasta FEAT-028 — prop description no existe en SwitchProps
      it("CT-007: SwitchControl tiene aria-describedby cuando description está definido", () => {
        render(
          // @ts-expect-error RED: prop description no existe hasta FEAT-028
          <Switch description="Descripción accesible">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Label</Switch.Content>
          </Switch>
        );
        const button = screen.getByRole("switch");
        const span = document.querySelector(".ui-switch__description");
        expect(button).toHaveAttribute("aria-describedby");
        expect(button.getAttribute("aria-describedby")).toBe(span?.id);
      });

      it("CT-008: SwitchControl NO tiene aria-describedby cuando description es undefined", () => {
        renderSwitch();
        const button = screen.getByRole("switch");
        expect(button).not.toHaveAttribute("aria-describedby");
      });

      it("CT-009: retrocompatibilidad — sin isSelected ni description, el componente no tiene clases extra ni aria-describedby", () => {
        renderSwitch();
        const root = screen.getByTestId("ui-switch");
        const button = screen.getByRole("switch");
        expect(root).not.toHaveClass("ui-switch--with-description");
        expect(button).not.toHaveAttribute("aria-describedby");
      });
    });

    // ── IT: Integración SwitchRoot → SwitchControl vía contexto ─────────────

    describe("IT — Integración SwitchRoot → SwitchControl vía contexto", () => {
      // RED: fallará hasta FEAT-028 — prop description no existe en SwitchProps
      // y SwitchContextValue no tiene el campo descriptionId todavía
      it("IT-001: description en root → descriptionId en contexto → SwitchControl aplica aria-describedby apuntando al span correcto", () => {
        render(
          // @ts-expect-error RED: prop description no existe hasta FEAT-028
          <Switch description="Descripción via contexto">
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Label</Switch.Content>
          </Switch>
        );
        const button = screen.getByRole("switch");
        const span = document.querySelector(".ui-switch__description");
        expect(span).toBeInTheDocument();
        expect(span?.id).toMatch(/-description$/);
        expect(button.getAttribute("aria-describedby")).toBe(span?.id);
      });

      // RED: fallará hasta FEAT-028 — prop isSelected no existe en SwitchProps
      // y SwitchContextValue no recibe isChecked desde isSelected todavía
      it("IT-002: isSelected en root → isChecked en contexto → SwitchControl refleja aria-checked correcto", () => {
        render(
          // @ts-expect-error RED: prop isSelected no existe hasta FEAT-028
          <Switch isSelected={true}>
            <Switch.Control><Switch.Thumb /></Switch.Control>
            <Switch.Content>Controlled via context</Switch.Content>
          </Switch>
        );
        const button = screen.getByRole("switch");
        expect(button).toHaveAttribute("aria-checked", "true");
      });
    });

  });

});
