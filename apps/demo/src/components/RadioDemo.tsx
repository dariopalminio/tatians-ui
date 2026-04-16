import { useState } from "react";
import { Radio } from "@tatians-react-ui-lib/ui";

export function RadioDemo() {
  const [selected, setSelected] = useState("monthly");
  const [isDisabled, setIsDisabled] = useState(false);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);

  return (
    <div className="space-y-8 p-6">
      {/* Playground interactivo */}
      <section>
        <h2 className="text-xl font-bold">Interactive Playground</h2>
        <div
          style={{
            marginTop: "0.75rem",
            padding: "1rem",
            border: "1px solid var(--ui-border-default)",
            borderRadius: "8px",
            background: "var(--ui-bg-surface-raised)",
          }}
        >
          {/* Controles */}
          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              marginBottom: "1rem",
              paddingBottom: "1rem",
              borderBottom: "1px solid var(--ui-border-subtle)",
            }}
          >
            <label style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.875rem", cursor: "pointer" }}>
              <input data-testid="radio-demo-control-disabled" type="checkbox" checked={isDisabled} onChange={(e) => setIsDisabled(e.target.checked)} />
              isDisabled
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.875rem", cursor: "pointer" }}>
              <input data-testid="radio-demo-control-readonly" type="checkbox" checked={isReadOnly} onChange={(e) => setIsReadOnly(e.target.checked)} />
              isReadOnly
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.875rem", cursor: "pointer" }}>
              <input data-testid="radio-demo-control-invalid" type="checkbox" checked={isInvalid} onChange={(e) => setIsInvalid(e.target.checked)} />
              isInvalid
            </label>
          </div>

          {/* Radios */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <Radio
              value="monthly"
              name="plan"
              isSelected={selected === "monthly"}
              onValueChange={() => setSelected("monthly")}
              isDisabled={isDisabled}
              isReadOnly={isReadOnly}
              isInvalid={isInvalid}
              description="Se factura mensualmente. Cancelá en cualquier momento."
              testId="radio-demo-monthly"
            >
              Plan Mensual — $9.99/mes
            </Radio>
            <Radio
              value="annual"
              name="plan"
              isSelected={selected === "annual"}
              onValueChange={() => setSelected("annual")}
              isDisabled={isDisabled}
              isReadOnly={isReadOnly}
              isInvalid={isInvalid}
              description="Ahorrás un 20 % respecto al plan mensual."
              testId="radio-demo-annual"
            >
              Plan Anual — $7.99/mes
            </Radio>
            <Radio
              value="lifetime"
              name="plan"
              isSelected={selected === "lifetime"}
              onValueChange={() => setSelected("lifetime")}
              isDisabled={isDisabled}
              isReadOnly={isReadOnly}
              isInvalid={isInvalid}
              description="Pago único. Acceso de por vida."
              testId="radio-demo-lifetime"
            >
              Plan Lifetime — $199 único
            </Radio>
          </div>

          <p
            style={{
              marginTop: "1rem",
              paddingTop: "0.75rem",
              borderTop: "1px solid var(--ui-border-subtle)",
              fontSize: "0.875rem",
              color: "var(--ui-fg-muted)",
            }}
          >
            Seleccionado: <strong data-testid="radio-demo-selected-value" style={{ color: "var(--ui-fg-default)" }}>{selected}</strong>
          </p>
        </div>
      </section>

      {/* Estados */}
      <section>
        <h2 className="text-xl font-bold">Estados</h2>
        <div
          style={{
            marginTop: "0.75rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "1rem",
          }}
        >
          <div
            style={{
              padding: "1rem",
              border: "1px solid var(--ui-border-default)",
              borderRadius: "8px",
            }}
          >
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.5rem" }}>Default</p>
            <Radio value="a">Sin seleccionar</Radio>
          </div>

          <div
            style={{
              padding: "1rem",
              border: "1px solid var(--ui-border-default)",
              borderRadius: "8px",
            }}
          >
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.5rem" }}>Selected</p>
            <Radio value="b" isSelected={true}>Seleccionada</Radio>
          </div>

          <div
            style={{
              padding: "1rem",
              border: "1px solid var(--ui-border-default)",
              borderRadius: "8px",
            }}
          >
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.5rem" }}>Disabled</p>
            <Radio value="c" isDisabled>Deshabilitada</Radio>
          </div>

          <div
            style={{
              padding: "1rem",
              border: "1px solid var(--ui-border-default)",
              borderRadius: "8px",
            }}
          >
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.5rem" }}>Disabled + Selected</p>
            <Radio value="d" isDisabled isSelected={true}>Deshab. seleccionada</Radio>
          </div>

          <div
            style={{
              padding: "1rem",
              border: "1px solid var(--ui-border-default)",
              borderRadius: "8px",
            }}
          >
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.5rem" }}>ReadOnly</p>
            <Radio value="e" isReadOnly isSelected={true}>Solo lectura</Radio>
          </div>

          <div
            style={{
              padding: "1rem",
              border: "1px solid var(--ui-border-default)",
              borderRadius: "8px",
            }}
          >
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.5rem" }}>Invalid</p>
            <Radio value="f" isInvalid>Inválida</Radio>
          </div>
        </div>
      </section>

      {/* Modo no controlado */}
      <section>
        <h2 className="text-xl font-bold">Uncontrolled (defaultSelected)</h2>
        <div
          style={{
            marginTop: "0.75rem",
            padding: "1rem",
            border: "1px solid var(--ui-border-default)",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          <Radio value="u1" name="uncontrolled" defaultSelected={true}>
            Opción A (seleccionada por defecto)
          </Radio>
          <Radio value="u2" name="uncontrolled">
            Opción B
          </Radio>
          <Radio value="u3" name="uncontrolled">
            Opción C
          </Radio>
        </div>
      </section>
    </div>
  );
}
