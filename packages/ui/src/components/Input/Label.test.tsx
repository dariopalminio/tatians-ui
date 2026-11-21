import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "../../../vitest.setup";
import { Label } from "./Label";

/**
 * Factory de props del Label con valores por defecto sensatos.
 * Cada test sobreescribe únicamente la prop que ejercita.
 */
function renderLabel(props: Partial<React.ComponentProps<typeof Label>> = {}) {
  const { children, ...rest } = props;
  return render(<Label {...rest}>{children ?? "Label text"}</Label>);
}

describe("Label", () => {
  // ─── CT-001 y CT-002: Estado required (clase + indicador accesible) ─────────

  it("CT-001: dado htmlFor='email' e isRequired, debe aplicar la clase 'ui-label--required' y renderizar el asterisco con aria-label='required'", () => {
    renderLabel({ htmlFor: "email", isRequired: true, children: "Email" });

    expect(screen.getByText("Email")).toHaveClass("ui-label--required");
    expect(screen.getByText("*")).toHaveAttribute("aria-label", "required");
  });

  it("CT-002: dado isRequired, el asterisco debe exponer el nombre accesible 'required' a los lectores de pantalla", () => {
    renderLabel({ isRequired: true, children: "Email" });

    expect(screen.getByLabelText("required")).toHaveTextContent("*");
  });

  // ─── CT-003 y CT-004: Estado invalid ───────────────────────────────────────

  it("CT-003: dado htmlFor='pass' e isInvalid, debe aplicar la clase 'ui-label--invalid'", () => {
    renderLabel({ htmlFor: "pass", isInvalid: true, children: "Password" });

    expect(screen.getByText("Password")).toHaveClass("ui-label--invalid");
  });

  it("CT-004: dado isInvalid, el texto del label debe seguir visible en el DOM", () => {
    // El color de estado proviene del token `--ui-status-error` vía CSS; happy-dom
    // no resuelve custom properties de forma fiable, por eso se verifica la
    // visibilidad del texto (lo que exige el "Entonces" del caso), no el color.
    renderLabel({ isInvalid: true, children: "Password" });

    expect(screen.getByText("Password")).toBeVisible();
  });

  // ─── CT-005: Estado disabled ───────────────────────────────────────────────

  it("CT-005: dado htmlFor='field' e isDisabled, debe aplicar la clase 'ui-label--disabled'", () => {
    renderLabel({ htmlFor: "field", isDisabled: true, children: "Field" });

    expect(screen.getByText("Field")).toHaveClass("ui-label--disabled");
  });

  // ─── CT-006 a CT-008: Una prop de estado → su clase BEM ────────────────────

  it("CT-006: dado isRequired=true, debe aplicar la clase 'ui-label--required'", () => {
    renderLabel({ isRequired: true, children: "X" });

    expect(screen.getByText("X")).toHaveClass("ui-label--required");
  });

  it("CT-007: dado isDisabled=true, debe aplicar la clase 'ui-label--disabled'", () => {
    renderLabel({ isDisabled: true, children: "X" });

    expect(screen.getByText("X")).toHaveClass("ui-label--disabled");
  });

  it("CT-008: dado isInvalid=true, debe aplicar la clase 'ui-label--invalid'", () => {
    renderLabel({ isInvalid: true, children: "X" });

    expect(screen.getByText("X")).toHaveClass("ui-label--invalid");
  });

  // ─── CT-009: Combinación de estados ────────────────────────────────────────

  it("CT-009: dado isRequired e isInvalid a la vez, debe aplicar ambas clases y seguir mostrando el asterisco", () => {
    renderLabel({ isRequired: true, isInvalid: true, children: "X" });

    expect(screen.getByText("X")).toHaveClass("ui-label--required", "ui-label--invalid");
    expect(screen.getByText("*")).toBeVisible();
  });

  // ─── CT-010 y CT-016: Exclusión explícita del asterisco ────────────────────

  it("CT-010: dado isRequired con hideRequiredIndicator, no debe renderizar el asterisco pero sí la clase 'ui-label--required'", () => {
    renderLabel({ isRequired: true, hideRequiredIndicator: true, children: "X" });

    expect(screen.queryByText("*")).not.toBeInTheDocument();
    expect(screen.getByText("X")).toHaveClass("ui-label--required");
  });

  it("CT-016: dado isRequired sin hideRequiredIndicator, debe renderizar el span del asterisco", () => {
    renderLabel({ isRequired: true, children: "X" });

    expect(screen.getByText("*")).toBeInTheDocument();
  });

  // ─── CT-011 a CT-013: Backward-compatibility ───────────────────────────────

  it("CT-011: dado un Label sin props de estado, debe mantener el comportamiento actual (clases base, sin estados, sin asterisco)", () => {
    renderLabel({ htmlFor: "field", children: "Field" });

    const label = screen.getByText("Field");
    expect(label).toHaveClass("ui-label", "ui-label--outside-top");
    expect(label).not.toHaveClass("ui-label--required");
    expect(label).not.toHaveClass("ui-label--disabled");
    expect(label).not.toHaveClass("ui-label--invalid");
    expect(screen.queryByText("*")).not.toBeInTheDocument();
  });

  it("CT-012: dado htmlFor='email', debe trasladarlo al atributo 'for' del elemento label", () => {
    renderLabel({ htmlFor: "email", children: "Email" });

    expect(screen.getByText("Email")).toHaveAttribute("for", "email");
  });

  it("CT-013: dado un Label sin props de estado, no debe agregar ninguna clase de estado", () => {
    renderLabel({ children: "Label text" });

    const label = screen.getByText("Label text");
    expect(label).not.toHaveClass("ui-label--required");
    expect(label).not.toHaveClass("ui-label--disabled");
    expect(label).not.toHaveClass("ui-label--invalid");
  });

  // ─── CT-014: data-testid como API pública ──────────────────────────────────
  // `getByTestId` es obligatorio aquí: el contrato bajo prueba es precisamente el
  // atributo data-testid, que ninguna consulta accesible puede verificar.

  it("CT-014: sin prop testId, debe renderizar data-testid='ui-label' por defecto", () => {
    renderLabel({ children: "Label" });

    expect(screen.getByTestId("ui-label")).toHaveTextContent("Label");
  });

  // ─── CT-015: Accesibilidad — axe-core (WCAG 2.1 AA) ────────────────────────

  it("CT-015: dado isRequired e isInvalid, no debe presentar violaciones de accesibilidad (axe-core)", async () => {
    const { container } = renderLabel({
      isRequired: true,
      isInvalid: true,
      children: "Field",
    });

    const result = await axe(container);
    expect(result).toHaveNoViolations();
  });
});
