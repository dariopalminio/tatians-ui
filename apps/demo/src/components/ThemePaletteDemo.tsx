import { useState } from "react";
import { Button } from "@tatians-react-ui-lib/ui";

type PaletteItem = {
  label: string;
  variable: string;
};

type PaletteGroup = {
  title: string;
  items: PaletteItem[];
};

const paletteGroups: PaletteGroup[] = [
  {
    title: "Background",
    items: [
      { label: "Surface", variable: "--ui-bg-surface" },
      { label: "Surface Raised", variable: "--ui-bg-surface-raised" },
      { label: "Surface Hover", variable: "--ui-bg-surface-hover" },
      { label: "Muted", variable: "--ui-bg-muted" },
      { label: "Primary", variable: "--ui-bg-primary" },
      { label: "Danger", variable: "--ui-bg-danger" },
    ],
  },
  {
    title: "Foreground",
    items: [
      { label: "Default", variable: "--ui-fg-default" },
      { label: "Muted", variable: "--ui-fg-muted" },
      { label: "On Primary", variable: "--ui-fg-on-primary" },
      { label: "On Danger", variable: "--ui-fg-on-danger" },
      { label: "Link", variable: "--ui-fg-link" },
    ],
  },
  {
    title: "Border",
    items: [
      { label: "Default", variable: "--ui-border-default" },
      { label: "Subtle", variable: "--ui-border-subtle" },
      { label: "Focus", variable: "--ui-border-focus" },
      { label: "Danger", variable: "--ui-border-danger" },
    ],
  },
  {
    title: "Action",
    items: [
      { label: "Primary", variable: "--ui-action-primary" },
      { label: "Primary Hover", variable: "--ui-action-primary-hover" },
      { label: "Secondary", variable: "--ui-action-secondary" },
      { label: "Secondary Hover", variable: "--ui-action-secondary-hover" },
      { label: "Success", variable: "--ui-action-success" },
      { label: "Warning", variable: "--ui-action-warning" },
      { label: "Danger", variable: "--ui-action-danger" },
    ],
  },
];

const GROUP_STYLE: React.CSSProperties = {
  marginTop: "1.5rem",
};

const GRID_STYLE: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
  gap: "0.75rem",
  marginTop: "0.75rem",
};

const CARD_STYLE: React.CSSProperties = {
  border: "1px solid var(--ui-border-default)",
  borderRadius: "8px",
  background: "var(--ui-bg-surface-raised)",
  overflow: "hidden",
};

const SWATCH_STYLE: React.CSSProperties = {
  height: "48px",
  borderBottom: "1px solid var(--ui-border-subtle)",
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: "0 0.5rem",
};

const META_STYLE: React.CSSProperties = {
  padding: "0.5rem 0.625rem",
};

const LABEL_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: "0.8125rem",
  fontWeight: 600,
};

const VAR_STYLE: React.CSSProperties = {
  margin: "0.125rem 0 0",
  fontSize: "0.75rem",
  color: "var(--ui-fg-muted)",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace",
};

const HEX_STYLE: React.CSSProperties = {
  margin: "0.125rem 0 0",
  fontSize: "0.75rem",
  color: "var(--ui-fg-default)",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace",
};

const SWATCH_HEX_STYLE: React.CSSProperties = {
  margin: 0,
  padding: "0.1rem 0.35rem",
  borderRadius: "4px",
  fontSize: "0.6875rem",
  fontWeight: 600,
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace",
  background: "rgba(255,255,255,0.2)",
  backdropFilter: "blur(1px)",
};

const ACTION_ROW_STYLE: React.CSSProperties = {
  marginTop: "0.5rem",
  display: "flex",
  justifyContent: "flex-end",
  gap: "0.5rem",
};

export function ThemePaletteDemo() {
  const [copiedVar, setCopiedVar] = useState<string | null>(null);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const rgbToHex = (rgbValue: string): string | null => {
    const match = rgbValue
      .trim()
      .match(/^rgba?\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\)$/i);

    if (!match) {
      return null;
    }

    const r = Number(match[1]);
    const g = Number(match[2]);
    const b = Number(match[3]);
    const alpha = match[4] !== undefined ? Number(match[4]) : 1;

    if ([r, g, b].some((channel) => Number.isNaN(channel) || channel < 0 || channel > 255)) {
      return null;
    }

    const toHex = (value: number) => value.toString(16).padStart(2, "0").toUpperCase();
    const base = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

    if (alpha >= 1 || Number.isNaN(alpha)) {
      return base;
    }

    const alphaByte = Math.round(Math.min(Math.max(alpha, 0), 1) * 255);
    return `${base}${toHex(alphaByte)}`;
  };

  const resolveVariableColorHex = (variable: string): string | null => {
    if (typeof window === "undefined") {
      return null;
    }

    const root = document.documentElement;
    const styles = getComputedStyle(root);

    const resolveValue = (value: string, depth = 0): string => {
      const normalized = value.trim();
      if (!normalized || depth > 8) {
        return normalized;
      }

      const varMatch = normalized.match(/^var\((--[a-zA-Z0-9-]+)(?:\s*,\s*([^\)]+))?\)$/);
      if (!varMatch) {
        return normalized;
      }

      const next = styles.getPropertyValue(varMatch[1]).trim();
      if (next) {
        return resolveValue(next, depth + 1);
      }

      return varMatch[2] ? resolveValue(varMatch[2], depth + 1) : normalized;
    };

    const resolved = resolveValue(`var(${variable})`);

    if (resolved.startsWith("#")) {
      return resolved.toUpperCase();
    }

    const probe = document.createElement("span");
    probe.style.color = resolved;
    probe.style.position = "absolute";
    probe.style.left = "-9999px";
    root.appendChild(probe);
    const computed = getComputedStyle(probe).color;
    root.removeChild(probe);

    return rgbToHex(computed);
  };

  const getContrastingTextColor = (hex: string | null): string => {
    if (!hex || !hex.startsWith("#")) {
      return "#111111";
    }

    const normalized = hex.replace("#", "");
    let r = 0;
    let g = 0;
    let b = 0;

    if (normalized.length === 3 || normalized.length === 4) {
      r = Number.parseInt(`${normalized[0]}${normalized[0]}`, 16);
      g = Number.parseInt(`${normalized[1]}${normalized[1]}`, 16);
      b = Number.parseInt(`${normalized[2]}${normalized[2]}`, 16);
    } else if (normalized.length === 6 || normalized.length === 8) {
      r = Number.parseInt(normalized.slice(0, 2), 16);
      g = Number.parseInt(normalized.slice(2, 4), 16);
      b = Number.parseInt(normalized.slice(4, 6), 16);
    } else {
      return "#111111";
    }

    if ([r, g, b].some((value) => Number.isNaN(value))) {
      return "#111111";
    }

    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.58 ? "#111111" : "#FFFFFF";
  };

  const copyVariableName = async (variable: string) => {
    try {
      await navigator.clipboard.writeText(variable);
      setCopiedVar(variable);
      window.setTimeout(() => setCopiedVar((current) => (current === variable ? null : current)), 1400);
    } catch {
      setCopiedVar(null);
    }
  };

  const copyColorHex = async (variable: string, hex: string | null) => {
    if (!hex) {
      setCopiedColor(null);
      return;
    }

    try {
      await navigator.clipboard.writeText(hex);
      setCopiedColor(variable);
      window.setTimeout(() => setCopiedColor((current) => (current === variable ? null : current)), 1400);
    } catch {
      setCopiedColor(null);
    }
  };

  return (
    <section style={{ marginTop: "2rem" }} data-testid="theme-palette-demo">
      <h3>Current Theme Palette</h3>
      <p style={{ color: "var(--ui-fg-muted)", marginTop: "0.25rem" }}>
        These swatches read live CSS variables, so they update automatically when the theme changes.
      </p>

      {paletteGroups.map((group) => (
        <div key={group.title} style={GROUP_STYLE}>
          <h4 style={{ margin: 0 }}>{group.title}</h4>
          <div style={GRID_STYLE}>
            {group.items.map((item) => {
              const hexColor = resolveVariableColorHex(item.variable);

              return (
                <div key={item.variable} style={CARD_STYLE}>
                  <div
                    style={{
                      ...SWATCH_STYLE,
                      background: `var(${item.variable})`,
                    }}
                  >
                    <p style={{ ...SWATCH_HEX_STYLE, color: getContrastingTextColor(hexColor) }}>
                      {hexColor ?? "N/A"}
                    </p>
                  </div>
                  <div style={META_STYLE}>
                    <p style={LABEL_STYLE}>{item.label}</p>
                    <p style={VAR_STYLE}>{item.variable}</p>
                    <p style={HEX_STYLE}>{hexColor ?? "N/A"}</p>
                    <div style={ACTION_ROW_STYLE}>
                      <Button
                        size="sm"
                        color="secondary"
                        onClick={() => void copyVariableName(item.variable)}
                        aria-label={`Copy variable ${item.variable}`}
                        testId={`copy-token-${item.variable.replace(/[^a-z0-9-]/gi, "-").toLowerCase()}`}
                      >
                        {copiedVar === item.variable ? "Copied" : "Copy Token"}
                      </Button>
                      <Button
                        size="sm"
                        color="primary"
                        onClick={() => void copyColorHex(item.variable, hexColor)}
                        aria-label={`Copy hex color for ${item.variable}`}
                        testId={`copy-color-${item.variable.replace(/[^a-z0-9-]/gi, "-").toLowerCase()}`}
                        isDisabled={!hexColor}
                      >
                        {copiedColor === item.variable ? "Copied" : "Copy Color"}
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
