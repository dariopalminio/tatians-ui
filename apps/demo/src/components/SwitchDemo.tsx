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
    </div>
  );
}
