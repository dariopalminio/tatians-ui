import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "../../../vitest.setup";
import { Spinner } from "./Spinner";

describe("Spinner", () => {
  // ─── CT-001 to CT-006: Default rendering, accessibility attributes and testId ──

  it("CT-001: renders default classes, role and aria-label when no props are passed", () => {
    render(<Spinner />);
    const spinner = screen.getByTestId("ui-spinner");
    expect(spinner).toHaveClass("ui-spinner");
    expect(spinner).toHaveClass("ui-spinner--md");
    expect(spinner).toHaveClass("ui-spinner--default");
    expect(spinner).toHaveAttribute("role", "status");
    expect(spinner).toHaveAttribute("aria-label", "Cargando");
  });

  it("CT-002: root element has role='status' and aria-label='Cargando' by default", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveAttribute("aria-label", "Cargando");
  });

  it("CT-003: accepts a custom ariaLabel", () => {
    render(<Spinner ariaLabel="Loading data" />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "Loading data");
  });

  it("CT-004: uses default testId 'ui-spinner'", () => {
    render(<Spinner />);
    expect(screen.getByTestId("ui-spinner")).toBeInTheDocument();
  });

  it("CT-005: accepts a custom testId", () => {
    render(<Spinner testId="my-spinner" />);
    expect(screen.getByTestId("my-spinner")).toBeInTheDocument();
  });

  it("CT-006: applies additional className without removing base BEM classes", () => {
    render(<Spinner className="custom-loader" testId="ui-spinner" />);
    const spinner = screen.getByTestId("ui-spinner");
    expect(spinner).toHaveClass("ui-spinner");
    expect(spinner).toHaveClass("custom-loader");
  });

  // ─── CT-007 to CT-009: size variants ────────────────────────────────────────

  it("CT-007: size='sm' applies class 'ui-spinner--sm'", () => {
    render(<Spinner size="sm" testId="ui-spinner" />);
    expect(screen.getByTestId("ui-spinner")).toHaveClass("ui-spinner--sm");
  });

  it("CT-008: size='md' applies class 'ui-spinner--md'", () => {
    render(<Spinner size="md" testId="ui-spinner" />);
    expect(screen.getByTestId("ui-spinner")).toHaveClass("ui-spinner--md");
  });

  it("CT-009: size='lg' applies class 'ui-spinner--lg'", () => {
    render(<Spinner size="lg" testId="ui-spinner" />);
    expect(screen.getByTestId("ui-spinner")).toHaveClass("ui-spinner--lg");
  });

  // ─── CT-010 to CT-015: color variants ───────────────────────────────────────

  it("CT-010: color='default' applies class 'ui-spinner--default'", () => {
    render(<Spinner color="default" testId="ui-spinner" />);
    expect(screen.getByTestId("ui-spinner")).toHaveClass("ui-spinner--default");
  });

  it("CT-011: color='primary' applies class 'ui-spinner--primary'", () => {
    render(<Spinner color="primary" testId="ui-spinner" />);
    expect(screen.getByTestId("ui-spinner")).toHaveClass("ui-spinner--primary");
  });

  it("CT-012: color='secondary' applies class 'ui-spinner--secondary'", () => {
    render(<Spinner color="secondary" testId="ui-spinner" />);
    expect(screen.getByTestId("ui-spinner")).toHaveClass("ui-spinner--secondary");
  });

  it("CT-013: color='warning' applies class 'ui-spinner--warning'", () => {
    render(<Spinner color="warning" testId="ui-spinner" />);
    expect(screen.getByTestId("ui-spinner")).toHaveClass("ui-spinner--warning");
  });

  it("CT-014: color='danger' applies class 'ui-spinner--danger'", () => {
    render(<Spinner color="danger" testId="ui-spinner" />);
    expect(screen.getByTestId("ui-spinner")).toHaveClass("ui-spinner--danger");
  });

  it("CT-015: color='success' applies class 'ui-spinner--success'", () => {
    render(<Spinner color="success" testId="ui-spinner" />);
    expect(screen.getByTestId("ui-spinner")).toHaveClass("ui-spinner--success");
  });

  // ─── CT-016: Accessibility — axe-core ───────────────────────────────────────

  it("CT-016: has no axe-core accessibility violations (WCAG 2.1 AA)", async () => {
    const { container } = render(<Spinner />);
    const result = await axe(container);
    expect(result).toHaveNoViolations();
  });

  // ─── CT-017: does not accept children (type-only verification) ─────────────
  //
  // Per design.md (Non-Goals) and testcases.md notes, SpinnerProps does not
  // declare a `children` field, so `<Spinner>texto</Spinner>` is rejected by the
  // TypeScript compiler in strict mode before it could ever reach the DOM. This
  // is a compile-time guarantee, not a runtime behavior: writing
  // `<Spinner>{"texto"}</Spinner>` here would either fail `tsc` (as intended) or
  // require an invalid `as any` cast that does not verify anything meaningful at
  // runtime. Per the testcases.md guidance for CT-017, no runtime test is
  // generated for this case — it is enforced purely by the type system.
});
