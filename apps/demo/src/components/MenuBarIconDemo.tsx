import { Button, MenuBarIcon } from "@tatians-react-ui-lib/ui";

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

export function MenuBarIconDemo() {
  return (
    <>
      {/* AI-friendly micro guide */}
      <section style={SECTION_STYLE} data-testid="ai-friendly-demo">
        <h2>🤖 AI-friendly Icons</h2>
        <div style={{
          marginTop: '0.75rem',
          padding: '0.875rem 1rem',
          background: 'var(--ui-bg-muted)',
          border: '1px solid var(--ui-border-default)',
          borderRadius: '8px',
          fontSize: '0.875rem',
        }}>
          <p style={{ margin: 0, color: 'var(--ui-fg-muted)' }}>
            Copy any of these standalone SVG icons into your project — no library dependency needed.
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
            <code>{`npx tatians-ui@latest add add-icon
npx tatians-ui@latest add edit-icon
npx tatians-ui@latest add trash-icon
npx tatians-ui@latest add close-icon
npx tatians-ui@latest add menu-bar-icon`}</code>
          </pre>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--ui-fg-muted)' }}>
            Each icon copies to its own folder · rename with <code style={{ fontSize: '0.8125rem' }}>--name MyIcon</code>
          </p>
        </div>
      </section>

      {/* Standalone Icons */}
      <section style={SECTION_STYLE} data-testid="menubar-icon-standalone-demo">
        <h2>MenuBarIcon — Standalone</h2>
        <p style={{ fontSize: "0.875rem", color: "#666", marginBottom: "0.5rem" }}>
          SVG hamburger menu icon with filled and outline variants, customizable size and color.
        </p>
        
        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Variants</h3>
        <div style={ROW_STYLE}>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon filled={false} testId ="icon-outline" />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>
              Outline (1.5px)
            </p>
          </div>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon filled testId="icon-filled" />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>
              Filled (2px)
            </p>
          </div>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Sizes</h3>
        <div style={ROW_STYLE}>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon size={16} testId="menu-bar-icon-16" />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>16px</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon size={24} testId="menu-bar-icon-24" />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>24px (default)</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon size={32} testId="menu-bar-icon-32" />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>32px</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon size={48} testId="menu-bar-icon-48" />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>48px</p>
          </div>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Colors</h3>
        <div style={ROW_STYLE}>
          <MenuBarIcon color="#000000" testId="menu-bar-icon-black" />
          <MenuBarIcon color="#3b82f6" testId="menu-bar-icon-blue" />
          <MenuBarIcon color="#ef4444" testId="menu-bar-icon-red" />
          <MenuBarIcon color="#10b981" testId="menu-bar-icon-green" />
          <MenuBarIcon color="#f59e0b" testId="menu-bar-icon-yellow" />
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Inherited Color (currentColor)</h3>
        <div style={ROW_STYLE}>
          <div style={{ color: "#ef4444" }}>
            <MenuBarIcon testId="menu-bar-icon-inherited-red" />
          </div>
          <div style={{ color: "#10b981" }}>
            <MenuBarIcon testId="menu-bar-icon-inherited-green" />
          </div>
          <div style={{ color: "#3b82f6" }}>
            <MenuBarIcon testId="menu-bar-icon-inherited-blue" />
          </div>
        </div>
      </section>

      {/* Integration with Button */}
      <section style={SECTION_STYLE} data-testid="menubar-icon-button-demo">
        <h2>MenuBarIcon — Inside Button</h2>
        <p style={{ fontSize: "0.875rem", color: "#666", marginBottom: "0.5rem" }}>
          MenuBarIcon integrates seamlessly with Button isIconOnly for menu actions.
        </p>
        
        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Button Variants</h3>
        <div style={ROW_STYLE}>
          <Button isIconOnly color="primary" aria-label="Open menu" testId="demo-menubar-btn-primary">
            <MenuBarIcon testId="demo-menubar-icon-primary" />
          </Button>
          <Button isIconOnly color="secondary" aria-label="Open menu" testId="demo-menubar-btn-secondary">
            <MenuBarIcon testId="demo-menubar-icon-secondary" />
          </Button>
          <Button isIconOnly color="danger" aria-label="Open menu" testId="demo-menubar-btn-danger">
            <MenuBarIcon testId="demo-menubar-icon-danger" />
          </Button>
          <Button isIconOnly color="success" aria-label="Open menu" testId="demo-menubar-btn-success">
            <MenuBarIcon filled testId="demo-menubar-icon-success" />
          </Button>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Button Sizes</h3>
        <div style={ROW_STYLE}>
          <Button isIconOnly size="sm" aria-label="Open menu small" testId="demo-menubar-btn-small">
            <MenuBarIcon size={20} testId="demo-menubar-icon-small" />
          </Button>
          <Button isIconOnly size="md" aria-label="Open menu medium" testId="demo-menubar-btn-medium">
            <MenuBarIcon size={24} testId="demo-menubar-icon-medium" />
          </Button>
          <Button isIconOnly size="lg" aria-label="Open menu large" testId="demo-menubar-btn-large">
            <MenuBarIcon size={28} testId="demo-menubar-icon-large" />
          </Button>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Disabled State</h3>
        <div style={ROW_STYLE}>
          <Button isIconOnly isDisabled aria-label="Open menu (disabled)" testId="demo-menubar-btn-disabled">
            <MenuBarIcon testId="demo-menubar-icon-disabled" />
          </Button>
        </div>
      </section>
    </>
  );
}
