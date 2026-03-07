import { Button, ButtonGroup } from "@tatians-react-ui-lib/ui";

const SECTION_STYLE: React.CSSProperties = {
  marginTop: "2rem",
};

const ROW_STYLE: React.CSSProperties = {
  display: "flex",
  gap: "1rem",
  flexWrap: "wrap",
  alignItems: "center",
  marginTop: "0.75rem",
};

// Simple icons for demos
const BoldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
    <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
  </svg>
);

const ItalicIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="4" x2="10" y2="4" />
    <line x1="14" y1="20" x2="5" y2="20" />
    <line x1="15" y1="4" x2="9" y2="20" />
  </svg>
);

const UnderlineIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3" />
    <line x1="4" y1="21" x2="20" y2="21" />
  </svg>
);

const AlignLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="17" y1="10" x2="3" y2="10" />
    <line x1="21" y1="6" x2="3" y2="6" />
    <line x1="21" y1="14" x2="3" y2="14" />
    <line x1="17" y1="18" x2="3" y2="18" />
  </svg>
);

const AlignCenterIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="10" x2="6" y2="10" />
    <line x1="21" y1="6" x2="3" y2="6" />
    <line x1="21" y1="14" x2="3" y2="14" />
    <line x1="18" y1="18" x2="6" y2="18" />
  </svg>
);

const AlignRightIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="21" y1="10" x2="7" y2="10" />
    <line x1="21" y1="6" x2="3" y2="6" />
    <line x1="21" y1="14" x2="3" y2="14" />
    <line x1="21" y1="18" x2="7" y2="18" />
  </svg>
);

export function ButtonGroupDemo() {
  return (
    <>
      {/* AI-friendly micro guide */}
      <section style={SECTION_STYLE} data-testid="ai-friendly-demo">
        <h2>🤖 AI-friendly ButtonGroup</h2>
        <div style={{
          marginTop: '0.75rem',
          padding: '0.875rem 1rem',
          background: 'var(--ui-bg-muted)',
          border: '1px solid var(--ui-border-default)',
          borderRadius: '8px',
          fontSize: '0.875rem',
        }}>
          <p style={{ margin: 0, color: 'var(--ui-fg-muted)' }}>
            Copy a standalone <strong>ButtonGroup</strong> into your project. Requires the Button component.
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
            <code>npx tatians-ui@latest add button-group</code>
          </pre>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--ui-fg-muted)' }}>
            Copies to <code style={{ fontSize: '0.8125rem' }}>./components/ui/button-group/</code>
            {' '}· run <code style={{ fontSize: '0.8125rem' }}>npx tatians-ui add button</code> first.
          </p>
        </div>
      </section>

      {/* Text Button Groups */}
      <section style={SECTION_STYLE} data-testid="section-button-group-text-demo">
        <h2>ButtonGroup — Text Buttons</h2>
        <p style={{ fontSize: "0.875rem", color: "#666", marginBottom: "0.5rem" }}>
          Groups of text buttons with seamless horizontal alignment (gap: 0).
        </p>
        <div style={ROW_STYLE}>
          <ButtonGroup testId="button-group-text-demo">
            <Button color="primary" testId="demo-group-save">Save</Button>
            <Button color="secondary" testId="demo-group-cancel">Cancel</Button>
            <Button color="danger" testId="demo-group-delete">Delete</Button>
          </ButtonGroup>
        </div>
      </section>

      {/* Icon-Only Toolbars */}
      <section style={SECTION_STYLE} data-testid="section-button-group-icon-demo">
        <h2>ButtonGroup — Icon-Only Toolbars</h2>
        <p style={{ fontSize: "0.875rem", color: "#666", marginBottom: "0.5rem" }}>
          Compact toolbars with icon-only buttons for text editing, alignment, and actions.
        </p>
        
        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Text Formatting</h3>
        <div style={ROW_STYLE}>
          <ButtonGroup testId="demo-button-group-toolbar">
            <Button isIconOnly aria-label="Bold" testId="demo-group-bold">
              <BoldIcon />
            </Button>
            <Button isIconOnly aria-label="Italic"  testId="demo-group-italic">
              <ItalicIcon />
            </Button>
            <Button isIconOnly aria-label="Underline" testId="demo-group-underline">
              <UnderlineIcon />
            </Button>
          </ButtonGroup>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Text Alignment</h3>
        <div style={ROW_STYLE}>
          <ButtonGroup testId="demo-button-group-alignment">
            <Button isIconOnly aria-label="Align left" testId="demo-group-align-left">
              <AlignLeftIcon />
            </Button>
            <Button isIconOnly aria-label="Align center" testId="demo-group-align-center">
              <AlignCenterIcon />
            </Button>
            <Button isIconOnly aria-label="Align right" testId="demo-group-align-right">
              <AlignRightIcon />
            </Button>
          </ButtonGroup>
        </div>
      </section>

      {/* Disabled Groups */}
      <section style={SECTION_STYLE}>
        <h2>ButtonGroup — Disabled State</h2>
        <p style={{ fontSize: "0.875rem", color: "#666", marginBottom: "0.5rem" }}>
          When isDisabled is true, all buttons in the group are disabled automatically.
        </p>
        <div style={ROW_STYLE}>
          <ButtonGroup isDisabled testId="demo-group-disabled">
            <Button isIconOnly aria-label="Bold" testId="demo-button-group-disabled">
              <BoldIcon />
            </Button>
            <Button isIconOnly aria-label="Italic" testId="demo-button-group-disabled-italic">
              <ItalicIcon />
            </Button>
            <Button isIconOnly aria-label="Underline" testId="demo-button-group-disabled-underline">
              <UnderlineIcon />
            </Button>
          </ButtonGroup>
        </div>
      </section>

      {/* Mixed Sizes */}
      <section style={SECTION_STYLE}>
        <h2>ButtonGroup — Mixed Sizes</h2>
        <p style={{ fontSize: "0.875rem", color: "#666", marginBottom: "0.5rem" }}>
          Buttons of different sizes align vertically to the center.
        </p>
        <div style={ROW_STYLE}>
          <ButtonGroup testId="demo-button-group-mixed-sizes">
            <Button size="sm" testId="demo-button-grouped-small">Small</Button>
            <Button size="md" testId="demo-button-grouped-medium">Medium</Button>
            <Button size="lg" testId="demo-button-grouped-large">Large</Button>
          </ButtonGroup>
        </div>
        <div style={ROW_STYLE}>
          <ButtonGroup testId="demo-button-group-mixed-sizes-icons">
            <Button isIconOnly size="sm" aria-label="Bold small" testId="demo-button-grouped-icon-sm">
              <BoldIcon />
            </Button>
            <Button isIconOnly size="md" aria-label="Italic medium" testId="demo-button-grouped-icon-md">
              <ItalicIcon />
            </Button>
            <Button isIconOnly size="lg" aria-label="Underline large" testId="demo-button-grouped-icon-lg">
              <UnderlineIcon />
            </Button>
          </ButtonGroup>
        </div>
      </section>

      {/* Mixed Colors */}
      <section style={SECTION_STYLE}>
        <h2>ButtonGroup — Mixed Colors</h2>
        <p style={{ fontSize: "0.875rem", color: "#666", marginBottom: "0.5rem" }}>
          Buttons with different color variants grouped together.
        </p>
        <div style={ROW_STYLE}>
          <ButtonGroup testId="demo-button-group-mixed-colors">
            <Button color="primary" isIconOnly aria-label="Save" testId="demo-button-grouped-color-primary">
              <BoldIcon />
            </Button>
            <Button color="secondary" isIconOnly aria-label="Edit" testId="demo-button-grouped-color-secondary">
              <ItalicIcon />
            </Button>
            <Button color="danger" isIconOnly aria-label="Delete" testId="demo-button-grouped-color-danger">
              <UnderlineIcon />
            </Button>
          </ButtonGroup>
        </div>
      </section>
    </>
  );
}

