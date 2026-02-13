import { Button, ThemeToggle, useTheme } from "@tatians-react-ui-lib/ui";

const SECTION_STYLE: React.CSSProperties = {
  marginTop: "2rem",
};

const ROW_STYLE: React.CSSProperties = {
  display: "flex",
  gap: "0.75rem",
  flexWrap: "wrap",
  alignItems: "center",
  marginTop: "0.75rem",
};

function ThemeInfo() {
  const { theme } = useTheme();
  return (
    <p style={{ fontSize: "var(--ui-font-size-sm)", color: "var(--ui-fg-muted)" }}>
      Current theme: <strong>{theme}</strong>
    </p>
  );
}

function App() {
  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Demo App — Tatians React UI Library</h1>
        <ThemeToggle />
      </div>

      <ThemeInfo />

      <p>Aplicacion que consume la libreria @tatians-react-ui-lib.</p>

      {/* Color variants */}
      <section style={SECTION_STYLE} data-testid="color-variants-demo">
        <h2>Color Variants</h2>
        <div style={ROW_STYLE}>
          <Button color="default" testId="demo-btn-default" onClick={() => alert("Click: Default")}>
            Default
          </Button>
          <Button color="primary" testId="demo-btn-primary" onClick={() => alert("Click: Primary")}>
            Primary
          </Button>
          <Button color="secondary" testId="demo-btn-secondary" onClick={() => alert("Click: Secondary")}>
            Secondary
          </Button>
          <Button color="success" testId="demo-btn-success" onClick={() => alert("Click: Success")}>
            Success
          </Button>
          <Button color="warning" testId="demo-btn-warning" onClick={() => alert("Click: Warning")}>
            Warning
          </Button>
          <Button color="danger" testId="demo-btn-danger" onClick={() => alert("Click: Danger")}>
            Danger
          </Button>
        </div>
      </section>

      {/* Size variants */}
      <section style={SECTION_STYLE}>
        <h2>Size Variants</h2>
        <div style={ROW_STYLE}>
          <Button size="sm" testId="demo-btn-sm">
            Small
          </Button>
          <Button size="md" testId="demo-btn-md">
            Medium
          </Button>
          <Button size="lg" testId="demo-btn-lg">
            Large
          </Button>
        </div>
      </section>

      {/* Radius variants */}
      <section style={SECTION_STYLE}>
        <h2>Radius Variants</h2>
        <div style={ROW_STYLE}>
          <Button radius="none">None</Button>
          <Button radius="sm">Small</Button>
          <Button radius="md">Medium</Button>
          <Button radius="lg">Large</Button>
          <Button radius="full">Full</Button>
        </div>
      </section>

      {/* Disabled state */}
      <section style={SECTION_STYLE}>
        <h2>Disabled State</h2>
        <div style={ROW_STYLE}>
          <Button isDisabled testId="demo-btn-disabled">
            Disabled Primary
          </Button>
          <Button color="secondary" isDisabled>
            Disabled Secondary
          </Button>
          <Button color="danger" isDisabled>
            Disabled Danger
          </Button>
        </div>
      </section>

      {/* Composition */}
      <section style={SECTION_STYLE}>
        <h2>Composition (Children)</h2>
        <div style={ROW_STYLE}>
          <Button color="primary" size="lg" radius="full">
            Save
          </Button>
          <Button color="danger" size="md">
            Delete
          </Button>
        </div>
      </section>

      {/* Combined props */}
      <section style={SECTION_STYLE}>
        <h2>Combined Props</h2>
        <div style={ROW_STYLE}>
          <Button color="danger" size="lg" radius="full">
            Large Danger Full
          </Button>
          <Button color="secondary" size="sm" radius="none">
            Small Secondary None
          </Button>
          <Button color="primary" size="lg" radius="lg" isDisabled>
            Disabled Large Primary
          </Button>
        </div>
      </section>
    </div>
  );
}

export default App;
