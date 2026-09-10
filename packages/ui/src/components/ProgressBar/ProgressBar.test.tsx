import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "../../../vitest.setup";
import { ProgressBar } from "./ProgressBar";

/**
 * Factory de la anatomía compuesta completa.
 * Cada test sobreescribe únicamente la prop que ejercita.
 */
function renderProgressBar(props: React.ComponentProps<typeof ProgressBar>) {
  const { children, ...rest } = props;
  return render(
    <ProgressBar {...rest}>
      {children ?? (
        <>
          <ProgressBar.Track>
            <ProgressBar.Fill />
          </ProgressBar.Track>
          <ProgressBar.Output />
        </>
      )}
    </ProgressBar>
  );
}

describe("ProgressBar", () => {
  // ─── CT-001 a CT-003: Anatomía, fill y output ───────────────────────────────

  it("CT-001: dado value=60 con Track/Fill/Output, debe exponer role, valores ARIA, el 60% en el Output y la custom property del root", () => {
    renderProgressBar({ value: 60 });

    const root = screen.getByRole("progressbar");
    expect(root).toHaveAttribute("aria-valuenow", "60");
    expect(root).toHaveAttribute("aria-valuemin", "0");
    expect(root).toHaveAttribute("aria-valuemax", "100");
    expect(root).toHaveClass("ui-progress-bar");
    expect(root.style.getPropertyValue("--ui-progress-bar-value")).toBe("60%");
    const output = screen.getByText("60%");
    expect(output).toBeInTheDocument();
    expect(output).toHaveClass("ui-progress-bar__output");
  });

  it("CT-002: dado value=40 con Track y Fill, el root debe llevar --ui-progress-bar-value: 40% en el style inline", () => {
    renderProgressBar({
      value: 40,
      "aria-label": "Progreso",
      children: (
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      ),
    });

    const root = screen.getByRole("progressbar");
    expect(root.style.getPropertyValue("--ui-progress-bar-value")).toBe("40%");
  });

  it("CT-003: dado value=75 con Output, debe mostrar el texto '75%'", () => {
    renderProgressBar({
      value: 75,
      "aria-label": "Progreso",
      children: <ProgressBar.Output />,
    });

    expect(screen.getByText("75%")).toBeInTheDocument();
  });

  // ─── CT-004 y CT-005: Etiquetado accesible ─────────────────────────────────

  it("CT-004: dado aria-label sin Label visible, debe nombrar el progressbar sin renderizar texto de etiqueta", () => {
    renderProgressBar({
      value: 40,
      "aria-label": "Descarga en progreso",
      children: (
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      ),
    });

    const root = screen.getByRole("progressbar", { name: "Descarga en progreso" });
    expect(root).toHaveAttribute("aria-label", "Descarga en progreso");
    // Sin Output ni Label visible, el árbol no expone texto de etiqueta.
    // `toHaveTextContent("")` no es válido en jest-dom (siempre coincide), por eso
    // se compara el textContent directamente contra la cadena vacía.
    expect(root.textContent).toBe("");
    expect(screen.queryByText("Descarga en progreso")).not.toBeInTheDocument();
  });

  it("CT-005: dado aria-labelledby, debe enlazar con el Label externo cuyo id coincide", () => {
    render(
      <>
        <label id="lbl">Progreso de carga</label>
        <ProgressBar value={50} aria-labelledby="lbl">
          <ProgressBar.Track>
            <ProgressBar.Fill />
          </ProgressBar.Track>
        </ProgressBar>
      </>
    );

    const root = screen.getByRole("progressbar");
    expect(root).toHaveAttribute("aria-labelledby", "lbl");
    expect(root).toHaveAccessibleName("Progreso de carga");
  });

  // ─── CT-006 a CT-008: Variantes de tamaño ──────────────────────────────────

  it("CT-006: dado size='sm', debe aplicar la clase 'ui-progress-bar--sm'", () => {
    renderProgressBar({ value: 50, size: "sm", "aria-label": "Progreso" });
    expect(screen.getByRole("progressbar")).toHaveClass("ui-progress-bar--sm");
  });

  it("CT-007: dado size='md', debe aplicar la clase 'ui-progress-bar--md'", () => {
    renderProgressBar({ value: 50, size: "md", "aria-label": "Progreso" });
    expect(screen.getByRole("progressbar")).toHaveClass("ui-progress-bar--md");
  });

  it("CT-008: dado size='lg', debe aplicar la clase 'ui-progress-bar--lg'", () => {
    renderProgressBar({ value: 50, size: "lg", "aria-label": "Progreso" });
    expect(screen.getByRole("progressbar")).toHaveClass("ui-progress-bar--lg");
  });

  // ─── CT-009 a CT-014: Variantes de color ───────────────────────────────────

  it("CT-009: dado color='default', debe aplicar la clase 'ui-progress-bar--default'", () => {
    renderProgressBar({ value: 50, color: "default", "aria-label": "Progreso" });
    expect(screen.getByRole("progressbar")).toHaveClass("ui-progress-bar--default");
  });

  it("CT-010: sin prop color, debe aplicar por defecto la clase 'ui-progress-bar--primary'", () => {
    renderProgressBar({ value: 50, "aria-label": "Progreso" });
    expect(screen.getByRole("progressbar")).toHaveClass("ui-progress-bar--primary");
  });

  it("CT-011: dado color='secondary', debe aplicar la clase 'ui-progress-bar--secondary'", () => {
    renderProgressBar({ value: 50, color: "secondary", "aria-label": "Progreso" });
    expect(screen.getByRole("progressbar")).toHaveClass("ui-progress-bar--secondary");
  });

  it("CT-012: dado color='warning', debe aplicar la clase 'ui-progress-bar--warning'", () => {
    renderProgressBar({ value: 50, color: "warning", "aria-label": "Progreso" });
    expect(screen.getByRole("progressbar")).toHaveClass("ui-progress-bar--warning");
  });

  it("CT-013: dado color='danger', debe aplicar la clase 'ui-progress-bar--danger'", () => {
    renderProgressBar({ value: 50, color: "danger", "aria-label": "Progreso" });
    expect(screen.getByRole("progressbar")).toHaveClass("ui-progress-bar--danger");
  });

  it("CT-014: dado color='success', debe aplicar la clase 'ui-progress-bar--success'", () => {
    renderProgressBar({ value: 50, color: "success", "aria-label": "Progreso" });
    expect(screen.getByRole("progressbar")).toHaveClass("ui-progress-bar--success");
  });

  // ─── CT-015 y CT-016: data-testid como API pública ─────────────────────────
  // `getByTestId` es obligatorio aquí: el contrato bajo prueba es precisamente el
  // atributo data-testid, que ninguna consulta accesible puede verificar.

  it("CT-015: sin prop testId, debe renderizar data-testid='ui-progress-bar' por defecto", () => {
    renderProgressBar({ value: 0, "aria-label": "Progreso" });
    expect(screen.getByTestId("ui-progress-bar")).toBeInTheDocument();
  });

  it("CT-016: dado testId='my-pb', debe renderizar data-testid='my-pb'", () => {
    renderProgressBar({ value: 0, testId: "my-pb", "aria-label": "Progreso" });
    expect(screen.getByTestId("my-pb")).toBeInTheDocument();
  });

  // ─── CT-017 y CT-018: Valores extremos del rango ───────────────────────────

  it("CT-017: dado value=0, el root debe llevar --ui-progress-bar-value: 0% y aria-valuenow='0'", () => {
    renderProgressBar({
      value: 0,
      "aria-label": "Progreso",
      children: (
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      ),
    });

    const root = screen.getByRole("progressbar");
    expect(root.style.getPropertyValue("--ui-progress-bar-value")).toBe("0%");
    expect(root).toHaveAttribute("aria-valuenow", "0");
  });

  it("CT-018: dado value=100, el root debe llevar --ui-progress-bar-value: 100% y aria-valuenow='100'", () => {
    renderProgressBar({
      value: 100,
      "aria-label": "Progreso",
      children: (
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      ),
    });

    const root = screen.getByRole("progressbar");
    expect(root.style.getPropertyValue("--ui-progress-bar-value")).toBe("100%");
    expect(root).toHaveAttribute("aria-valuenow", "100");
  });

  // ─── CT-019: Accesibilidad — axe-core (WCAG 2.1 AA) ────────────────────────

  it("CT-019: dado value=50 con aria-label, no debe presentar violaciones de accesibilidad (axe-core)", async () => {
    const { container } = renderProgressBar({ value: 50, "aria-label": "Progreso" });
    const result = await axe(container);
    expect(result).toHaveNoViolations();
  });
});
