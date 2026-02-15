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
      {/* Standalone Icons */}
      <section style={SECTION_STYLE} data-testid="menubar-icon-standalone-demo">
        <h2>MenuBarIcon — Standalone</h2>
        <p style={{ fontSize: "0.875rem", color: "#666", marginBottom: "0.5rem" }}>
          SVG hamburger menu icon with filled and outline variants, customizable size and color.
        </p>
        
        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Variants</h3>
        <div style={ROW_STYLE}>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon filled={false} data-testid="icon-outline" />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>
              Outline (1.5px)
            </p>
          </div>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon filled data-testid="icon-filled" />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>
              Filled (2px)
            </p>
          </div>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Sizes</h3>
        <div style={ROW_STYLE}>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon size={16} />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>16px</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon size={24} />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>24px (default)</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon size={32} />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>32px</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <MenuBarIcon size={48} />
            <p style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#666" }}>48px</p>
          </div>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Colors</h3>
        <div style={ROW_STYLE}>
          <MenuBarIcon color="#000000" />
          <MenuBarIcon color="#3b82f6" />
          <MenuBarIcon color="#ef4444" />
          <MenuBarIcon color="#10b981" />
          <MenuBarIcon color="#f59e0b" />
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Inherited Color (currentColor)</h3>
        <div style={ROW_STYLE}>
          <div style={{ color: "#ef4444" }}>
            <MenuBarIcon />
          </div>
          <div style={{ color: "#10b981" }}>
            <MenuBarIcon />
          </div>
          <div style={{ color: "#3b82f6" }}>
            <MenuBarIcon />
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
            <MenuBarIcon />
          </Button>
          <Button isIconOnly color="secondary" aria-label="Open menu">
            <MenuBarIcon />
          </Button>
          <Button isIconOnly color="danger" aria-label="Open menu">
            <MenuBarIcon />
          </Button>
          <Button isIconOnly color="success" aria-label="Open menu">
            <MenuBarIcon filled />
          </Button>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Button Sizes</h3>
        <div style={ROW_STYLE}>
          <Button isIconOnly size="sm" aria-label="Open menu small">
            <MenuBarIcon size={20} />
          </Button>
          <Button isIconOnly size="md" aria-label="Open menu medium">
            <MenuBarIcon size={24} />
          </Button>
          <Button isIconOnly size="lg" aria-label="Open menu large">
            <MenuBarIcon size={28} />
          </Button>
        </div>

        <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>Disabled State</h3>
        <div style={ROW_STYLE}>
          <Button isIconOnly isDisabled aria-label="Open menu (disabled)" testId="demo-menubar-btn-disabled">
            <MenuBarIcon />
          </Button>
        </div>
      </section>
    </>
  );
}
