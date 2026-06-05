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
});
