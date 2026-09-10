import { Button, AddIcon, EditIcon, TrashIcon, CloseIcon } from "@tatians-react-ui-lib/ui";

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

export function ButtonDemo() {
  return (
    <>
      {/* AI-friendly micro guide */}
      <section style={SECTION_STYLE} data-testid="ai-friendly-demo">
        <h2>🤖 AI-friendly Button</h2>
        <div style={{
          marginTop: '0.75rem',
          padding: '0.875rem 1rem',
          background: 'var(--ui-bg-muted)',
          border: '1px solid var(--ui-border-default)',
          borderRadius: '8px',
          fontSize: '0.875rem',
        }}>
          <p style={{ margin: 0, color: 'var(--ui-fg-muted)' }}>
            Copy a standalone <strong>Button</strong> into your project — no library
            dependency needed. Edit freely with plain CSS and TypeScript.
          </p>
          <pre style={{
            margin: '0.625rem 0 0',
            padding: '0.5rem 0.75rem',
            background: 'var(--ui-bg-surface-raised)',
            border: '1px solid var(--ui-border-subtle)',
            borderRadius: '6px',
            fontSize: '0.875rem',
            overflowX: 'auto',
          }}>
            <code>npx tatians-ui@latest add button</code>
          </pre>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--ui-fg-muted)' }}>
            Copies to <code style={{ fontSize: '0.8125rem' }}>./components/ui/button/</code>
            {' '}· existing files are preserved on re-run.
          </p>
        </div>
      </section>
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
          <Button size="sm" testId="demo-btn-size-sm">
            Small
          </Button>
          <Button size="md" testId="demo-btn-size-md">
            Medium
          </Button>
          <Button size="lg" testId="demo-btn-size-lg">
            Large
          </Button>
        </div>
      </section>

      {/* Radius variants */}
      <section style={SECTION_STYLE}>
        <h2>Radius Variants</h2>
        <div style={ROW_STYLE}>
          <Button radius="none" testId="demo-btn-radius-none">None</Button>
          <Button radius="sm" testId="demo-btn-radius-sm">Small</Button>
          <Button radius="md" testId="demo-btn-radius-md">Medium</Button>
          <Button radius="lg" testId="demo-btn-radius-lg">Large</Button>
          <Button radius="full" testId="demo-btn-radius-full">Full</Button>
        </div>
      </section>

      {/* Disabled state */}
      <section style={SECTION_STYLE}>
        <h2>Disabled State</h2>
        <div style={ROW_STYLE}>
          <Button isDisabled testId="demo-btn-disabled-primary">
            Disabled Primary
          </Button>
          <Button color="secondary" isDisabled testId="demo-btn-disabled-secondary">
            Disabled Secondary
          </Button>
          <Button color="danger" isDisabled testId="demo-btn-disabled-danger">
            Disabled Danger
          </Button>
        </div>
      </section>

      {/* Composition */}
      <section style={SECTION_STYLE}>
        <h2>Composition (Children)</h2>
        <div style={ROW_STYLE}>
          <Button color="primary" size="lg" radius="full" testId="demo-btn-composition-primary-lg-full">
            Save
          </Button>
          <Button color="danger" size="md" testId="demo-btn-composition-danger-md">
            Delete
          </Button>
        </div>
      </section>

      {/* Combined props */}
      <section style={SECTION_STYLE}>
        <h2>Combined Props</h2>
        <div style={ROW_STYLE}>
          <Button color="danger" size="lg" radius="full" testId="demo-btn-combined-danger-lg-full">
            Large Danger Full
          </Button>
          <Button color="secondary" size="sm" radius="none" testId="demo-btn-combined-secondary-sm-none">
            Small Secondary None
          </Button>
          <Button color="primary" size="lg" radius="lg" isDisabled testId="demo-btn-combined-primary-lg-lg">
            Disabled Large Primary
          </Button>
        </div>
      </section>

      {/* Transparent appearance */}
      <section style={SECTION_STYLE} data-testid="transparent-appearance-demo">
        <h2>Transparent Appearance</h2>
        <p style={{ fontSize: "0.875rem", color: "#666", marginBottom: "0.5rem" }}>
          Transparent buttons keep a minimal visual footprint and become more visible on hover.
        </p>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Color Variants</h3>
        <div style={ROW_STYLE}>
          <Button appearance="transparent" color="default" testId="demo-btn-transparent-default">
            Default
          </Button>
          <Button appearance="transparent" color="primary" testId="demo-btn-transparent-primary">
            Primary
          </Button>
          <Button appearance="transparent" color="secondary" testId="demo-btn-transparent-secondary">
            Secondary
          </Button>
          <Button appearance="transparent" color="success" testId="demo-btn-transparent-success">
            Success
          </Button>
          <Button appearance="transparent" color="warning" testId="demo-btn-transparent-warning">
            Warning
          </Button>
          <Button appearance="transparent" color="danger" testId="demo-btn-transparent-danger">
            Danger
          </Button>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Icon Only</h3>
        <div style={ROW_STYLE}>
          <Button
            appearance="transparent"
            isIconOnly
            color="primary"
            aria-label="Add item transparent"
            testId="demo-icon-btn-transparent-primary"
          >
            <AddIcon />
          </Button>
        </div>
      </section>

      {/* Icon Only Mode */}
      <section style={SECTION_STYLE} data-testid="icon-only-demo">
        <h2>Icon Only Mode</h2>
        <p style={{ fontSize: "0.875rem", color: "#666", marginBottom: "0.5rem" }}>
          Compact buttons with only icons. Maintains 44x44px minimum for WCAG accessibility.
        </p>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Color Variants</h3>
        <div style={ROW_STYLE}>
          <Button
            isIconOnly
            color="primary"
            aria-label="Add item"
            testId="demo-icon-btn-color-primary"
          >
            <AddIcon />
          </Button>
          <Button
            isIconOnly
            color="secondary"
            aria-label="Edit item"
            testId="demo-icon-btn-color-secondary"
          >
            <EditIcon />
          </Button>
          <Button
            isIconOnly
            color="danger"
            aria-label="Delete item"
            testId="demo-icon-btn-color-danger"
          >
            <TrashIcon />
          </Button>
          <Button
            isIconOnly
            color="success"
            aria-label="Close item"
            testId="demo-icon-btn-color-success"
          >
            <CloseIcon />
          </Button>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Sizes</h3>
        <div style={ROW_STYLE}>
          <Button isIconOnly size="sm" aria-label="Add small" testId="demo-icon-btn-size-sm">
            <AddIcon size={20} />
          </Button>
          <Button isIconOnly size="md" aria-label="Add medium" testId="demo-icon-btn-size-md">
            <AddIcon size={24} />
          </Button>
          <Button isIconOnly size="lg" aria-label="Add large" testId="demo-icon-btn-size-lg">
            <AddIcon size={28} />
          </Button>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Disabled State</h3>
        <div style={ROW_STYLE}>
          <Button
            isIconOnly
            isDisabled
            aria-label="Add (disabled)"
            testId="demo-icon-btn-disabled"
          >
            <AddIcon />
          </Button>
        </div>
      </section>
    </>
  );
}

