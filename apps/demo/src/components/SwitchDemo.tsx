import { useState } from "react";
import { Switch, Label, SwitchGroup, SunIcon, MoonIcon } from "@tatians-react-ui-lib/ui";

function ThemeIconSwitchExample() {
  const [isOn, setIsOn] = useState(false);
  const icon = isOn ? <MoonIcon size={12} /> : <SunIcon size={12} />;
  return (
    <Switch isSelected={isOn} onChange={setIsOn} testId="switch-demo-thumb-icon-switch">
      <Switch.Control>
        <Switch.Thumb thumbIcon={icon} />
      </Switch.Control>
      <Switch.Content>
        <Label>{isOn ? "Dark mode" : "Light mode"}</Label>
      </Switch.Content>
    </Switch>
  );
}

function ControlledSwitchExample() {
  const [value, setValue] = useState(false);
  return (
    <div>
      <Switch isSelected={value} onChange={setValue} testId="switch-demo-controlled">
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Two-factor authentication</Label>
        </Switch.Content>
      </Switch>
      <p data-testid="switch-demo-controlled-value" style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>
        {String(value)}
      </p>
    </div>
  );
}

export function SwitchDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem", padding: "1.5rem" }}>
      <section>
        <h2 style={{ marginBottom: "1rem", fontSize: "1.125rem", fontWeight: 600 }}>
          Default (off)
        </h2>
        <Switch testId="switch-demo-default">
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          <Switch.Content>
            <Label>Enable notifications</Label>
          </Switch.Content>
        </Switch>
      </section>

      <section>
        <h2 style={{ marginBottom: "1rem", fontSize: "1.125rem", fontWeight: 600 }}>
          Checked (on)
        </h2>
        <Switch defaultSelected testId="switch-demo-checked">
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          <Switch.Content>
            <Label>Dark mode</Label>
          </Switch.Content>
        </Switch>
      </section>

      <section>
        <h2 style={{ marginBottom: "1rem", fontSize: "1.125rem", fontWeight: 600 }}>
          Disabled
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <Switch isDisabled testId="switch-demo-disabled-off">
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>Feature unavailable (off)</Label>
            </Switch.Content>
          </Switch>
          <Switch isDisabled defaultSelected testId="switch-demo-disabled-on">
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>Feature unavailable (on)</Label>
            </Switch.Content>
          </Switch>
        </div>
      </section>

      {/* ── FEAT-027: Tamaños y posición de etiqueta ────────────────────────────
          GREEN phase: props size, labelPlacement y aria-label implementadas.
      ─────────────────────────────────────────────────────────────────────── */}
      <section>
        <h2 style={{ marginBottom: "1rem", fontSize: "1.125rem", fontWeight: 600 }}>
          FEAT-027: Tamaños y posición de etiqueta
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

          {/* E2E-001 — size small */}
          <Switch size="small" testId="switch-demo-small">
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>Compact mode</Label>
            </Switch.Content>
          </Switch>

          {/* E2E-002 — size medium (default explícito) */}
          <Switch size="medium" testId="switch-demo-medium">
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>Standard mode</Label>
            </Switch.Content>
          </Switch>

          {/* E2E-003 — size large */}
          <Switch size="large" testId="switch-demo-large">
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>Large mode</Label>
            </Switch.Content>
          </Switch>

          {/* E2E-004 — labelPlacement left */}
          <Switch labelPlacement="left" testId="switch-demo-label-left">
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>WiFi</Label>
            </Switch.Content>
          </Switch>

          {/* E2E-005 — sin etiqueta visible, con aria-label */}
          <Switch aria-label="Activar notificaciones" testId="switch-demo-no-label">
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
          </Switch>

        </div>
      </section>

      {/* ── FEAT-028: Modo controlado y descripción accesible ─────────────────────────
          RED phase: props isSelected, onChange, description no existen en types.ts.
      ────────────────────────────────────────────────────────────────────────────── */}
      <section>
        <h2 style={{ marginBottom: "1rem", fontSize: "1.125rem", fontWeight: 600 }}>
          FEAT-028: Modo controlado y descripción
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

          {/* E2E-001 — switch controlado */}
          <ControlledSwitchExample />

          {/* E2E-002 — switch no controlado con defaultSelected */}
          <Switch defaultSelected testId="switch-demo-uncontrolled28">
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>Uncontrolled 28</Label>
            </Switch.Content>
          </Switch>

          {/* E2E-003 — switch con descripción */}
          <Switch description="Two-factor authentication adds extra security" testId="switch-demo-description">
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>2FA</Label>
            </Switch.Content>
          </Switch>

        </div>
      </section>

      {/* ── FEAT-029: Icono en thumb y grupo con orientación ──────────────────────
          GREEN phase: thumbIcon en SwitchThumb y SwitchGroup implementados.
      ─────────────────────────────────────────────────────────────────────────── */}
      <section>
        <h2 style={{ marginBottom: "1rem", fontSize: "1.125rem", fontWeight: 600 }}>
          FEAT-029: Icono en thumb y grupo con orientación
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

          {/* E2E-001 — switch con thumbIcon (sol/luna según estado) */}
          <ThemeIconSwitchExample />

          {/* E2E-002 — grupo horizontal */}
          <div>
            <p style={{ marginBottom: "0.5rem", fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
              Grupo horizontal
            </p>
            <SwitchGroup orientation="horizontal" testId="switch-demo-group-horizontal">
              <Switch defaultSelected={false} testId="switch-demo-group-h-wifi">
                <Switch.Control>
                  <Switch.Thumb />
                </Switch.Control>
                <Switch.Content>
                  <Label>WiFi</Label>
                </Switch.Content>
              </Switch>
              <Switch defaultSelected={true} testId="switch-demo-group-h-bt">
                <Switch.Control>
                  <Switch.Thumb />
                </Switch.Control>
                <Switch.Content>
                  <Label>Bluetooth</Label>
                </Switch.Content>
              </Switch>
            </SwitchGroup>
          </div>

          {/* E2E-003 — grupo vertical (por defecto) */}
          <div>
            <p style={{ marginBottom: "0.5rem", fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
              Grupo vertical (por defecto)
            </p>
            <Switch.Group testId="switch-demo-group-vertical">
              <Switch defaultSelected={false} testId="switch-demo-group-v-notif">
                <Switch.Control>
                  <Switch.Thumb />
                </Switch.Control>
                <Switch.Content>
                  <Label>Notificaciones</Label>
                </Switch.Content>
              </Switch>
              <Switch defaultSelected={false} testId="switch-demo-group-v-sounds">
                <Switch.Control>
                  <Switch.Thumb />
                </Switch.Control>
                <Switch.Content>
                  <Label>Sonidos</Label>
                </Switch.Content>
              </Switch>
            </Switch.Group>
          </div>

        </div>
      </section>
    </div>
  );
}
