import { useState } from "react";
import { Radio, RadioGroup } from "@tatians-react-ui-lib/ui";

export function RadioGroupDemo() {
  const [plan, setPlan] = useState("monthly");
  const [isDisabled, setIsDisabled] = useState(false);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);
  const [orientation, setOrientation] = useState<"vertical" | "horizontal">("vertical");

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
              fontSize: "0.875rem",
            }}
          >
            <label style={{ display: "flex", alignItems: "center", gap: "0.375rem", cursor: "pointer" }}>
              <input type="checkbox" checked={isDisabled} onChange={(e) => setIsDisabled(e.target.checked)} />
              isDisabled
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.375rem", cursor: "pointer" }}>
              <input type="checkbox" checked={isReadOnly} onChange={(e) => setIsReadOnly(e.target.checked)} />
              isReadOnly
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.375rem", cursor: "pointer" }}>
              <input type="checkbox" checked={isInvalid} onChange={(e) => setIsInvalid(e.target.checked)} />
              isInvalid
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.375rem", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={orientation === "horizontal"}
                onChange={(e) => setOrientation(e.target.checked ? "horizontal" : "vertical")}
              />
              orientation=horizontal
            </label>
          </div>

          <RadioGroup
            value={plan}
            onChange={setPlan}
            isDisabled={isDisabled}
            isReadOnly={isReadOnly}
            isInvalid={isInvalid}
            orientation={orientation}
            label="Plan de suscripción"
            description="Podés cambiar tu plan en cualquier momento."
            errorMessage={isInvalid ? "Seleccioná un plan para continuar." : undefined}
            name="plan-demo"
            testId="radio-group-demo"
          >
            <Radio value="monthly" description="Se factura mensualmente." testId="radio-group-demo-monthly">
              Plan Mensual — $9.99/mes
            </Radio>
            <Radio value="annual" description="Ahorrás un 20 %." testId="radio-group-demo-annual">
              Plan Anual — $7.99/mes
            </Radio>
            <Radio value="lifetime" description="Pago único." testId="radio-group-demo-lifetime">
              Plan Lifetime — $199
            </Radio>
          </RadioGroup>

          <p style={{ marginTop: "1rem", fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
            Seleccionado: <strong style={{ color: "var(--ui-fg-default)" }}>{plan}</strong>
          </p>
        </div>
      </section>

      {/* Orientación */}
      <section>
        <h2 className="text-xl font-bold">Orientación</h2>
        <div style={{ marginTop: "0.75rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div style={{ padding: "1rem", border: "1px solid var(--ui-border-default)", borderRadius: "8px" }}>
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.75rem" }}>vertical (default)</p>
            <RadioGroup defaultValue="a" name="orient-v" testId="radio-group-demo-vertical">
              <Radio value="a">Opción A</Radio>
              <Radio value="b">Opción B</Radio>
              <Radio value="c">Opción C</Radio>
            </RadioGroup>
          </div>
          <div style={{ padding: "1rem", border: "1px solid var(--ui-border-default)", borderRadius: "8px" }}>
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.75rem" }}>horizontal</p>
            <RadioGroup defaultValue="a" orientation="horizontal" name="orient-h" testId="radio-group-demo-horizontal">
              <Radio value="a">A</Radio>
              <Radio value="b">B</Radio>
              <Radio value="c">C</Radio>
            </RadioGroup>
          </div>
        </div>
      </section>

      {/* Estados */}
      <section>
        <h2 className="text-xl font-bold">Estados</h2>
        <div style={{ marginTop: "0.75rem", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
          <div style={{ padding: "1rem", border: "1px solid var(--ui-border-default)", borderRadius: "8px" }}>
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.5rem" }}>Disabled</p>
            <RadioGroup isDisabled defaultValue="a" name="state-dis" testId="radio-group-demo-disabled">
              <Radio value="a">Opción A</Radio>
              <Radio value="b">Opción B</Radio>
            </RadioGroup>
          </div>
          <div style={{ padding: "1rem", border: "1px solid var(--ui-border-default)", borderRadius: "8px" }}>
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.5rem" }}>ReadOnly</p>
            <RadioGroup isReadOnly defaultValue="b" name="state-ro" testId="radio-group-demo-readonly">
              <Radio value="a">Opción A</Radio>
              <Radio value="b">Opción B</Radio>
            </RadioGroup>
          </div>
          <div style={{ padding: "1rem", border: "1px solid var(--ui-border-default)", borderRadius: "8px" }}>
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.5rem" }}>Invalid</p>
            <RadioGroup isInvalid errorMessage="Campo requerido" name="state-inv" testId="radio-group-demo-invalid">
              <Radio value="a">Opción A</Radio>
              <Radio value="b">Opción B</Radio>
            </RadioGroup>
          </div>
          <div style={{ padding: "1rem", border: "1px solid var(--ui-border-default)", borderRadius: "8px" }}>
            <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginBottom: "0.5rem" }}>Radio local sobrescribe grupo</p>
            <RadioGroup isDisabled name="state-override" testId="radio-group-demo-override">
              <Radio value="a">Deshabilitado</Radio>
              <Radio value="b" isDisabled={false}>Habilitado (override)</Radio>
            </RadioGroup>
          </div>
        </div>
      </section>

      {/* Render prop */}
      <section>
        <h2 className="text-xl font-bold">Render Prop</h2>
        <div
          style={{
            marginTop: "0.75rem",
            padding: "1rem",
            border: "1px solid var(--ui-border-default)",
            borderRadius: "8px",
          }}
        >
          <RadioGroup value="b" testId="radio-group-demo-render-prop">
            {(ctx) => (
              <>
                <Radio value="a">Opción A</Radio>
                <Radio value="b">Opción B</Radio>
                <p style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)", marginTop: "0.5rem" }}>
                  Contexto del grupo → valor: <strong>{ctx.value || "(ninguno)"}</strong>
                </p>
              </>
            )}
          </RadioGroup>
        </div>
      </section>
    </div>
  );
}
