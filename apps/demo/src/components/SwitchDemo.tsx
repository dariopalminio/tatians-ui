import { Switch, Label } from "@tatians-react-ui-lib/ui";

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
    </div>
  );
}
