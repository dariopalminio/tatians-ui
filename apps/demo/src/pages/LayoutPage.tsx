import { LayoutInfoDemo } from '../components/LayoutInfoDemo';
import { useDemoMode } from '../components/Layout';
import { useLayoutContext } from '@tatians-react-ui-lib/ui';
import type { SidebarMode } from '@tatians-react-ui-lib/ui';
import { Button } from "@tatians-react-ui-lib/ui";

const SIDEBAR_MODES: { mode: SidebarMode; label: string; description: string }[] = [
  {
    mode: 'push',
    label: 'Push',
    description: 'El sidebar empuja el contenido cuando está abierto. Sin superposición.',
  },
  {
    mode: 'overlay',
    label: 'Overlay',
    description: 'El sidebar se superpone con un backdrop. Cierra con Escape o click fuera.',
  },
  {
    mode: 'icon',
    label: 'Icon',
    description: 'Sidebar compacto (íconos). Expande al hover en desktop o tap en touch.',
  },
  {
    mode: 'none',
    label: 'None',
    description: 'Sin sidebar. El contenido ocupa el ancho completo.',
  },
];

const selectStyle: React.CSSProperties = {
  padding: '0.375rem 0.75rem',
  borderRadius: 'var(--ui-radius-sm)',
  border: '1px solid var(--ui-border-default)',
  background: 'var(--ui-bg-surface)',
  color: 'var(--ui-fg-default)',
  fontSize: '0.875rem',
  cursor: 'pointer',
};

function ModeSelector() {
  const { sidebarMode, setSidebarMode, topbarTransparent, setTopbarTransparent } = useDemoMode();
  const { openSidebar, closeSidebar } = useLayoutContext();

  const handleModeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSidebarMode(e.target.value as SidebarMode);
  };

  return (
    <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {/* Sidebar mode row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <label htmlFor="mode-select" style={{ fontWeight: 600 }}>
          Sidebar Mode:
        </label>
        <select
          id="mode-select"
          value={sidebarMode}
          onChange={handleModeChange}
          style={selectStyle}
        >
          {SIDEBAR_MODES.map(({ mode, label }) => (
            <option key={mode} value={mode}>
              {label}
            </option>
          ))}
        </select>

        {sidebarMode !== 'none' && sidebarMode !== 'icon' && (
          <>
            <Button color="secondary" testId="demo-btn-open-sidebar" size="sm" onClick={() => openSidebar()}>
              ☰ Open Sidebar
            </Button>
            <Button color="secondary" testId="demo-btn-close-sidebar" size="sm" onClick={() => closeSidebar()}>
              ✕ Close Sidebar
            </Button>
          </>
        )}

        <div style={{ marginLeft: 'auto', fontSize: '0.8125rem', color: 'var(--ui-fg-muted)' }}>
          {SIDEBAR_MODES.find((m) => m.mode === sidebarMode)?.description}
        </div>
      </div>

      {/* Topbar behavior row — Feature 027 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <label htmlFor="topbar-transparent-toggle" style={{ fontWeight: 600 }}>
          Topbar Mode:
        </label>
        <select
          id="topbar-transparent-toggle"
          value={topbarTransparent ? 'transparent' : 'gradient'}
          onChange={(e) => setTopbarTransparent(e.target.value === 'transparent')}
          style={selectStyle}
          data-testid="topbar-mode-select"
        >
          <option value="gradient">Gradient (default)</option>
          <option value="transparent">Transparent → Solid (scroll-driven)</option>
        </select>
        <div style={{ fontSize: '0.8125rem', color: 'var(--ui-fg-muted)' }}>
          {topbarTransparent
            ? 'Topbar empieza transparente y se vuelve sólida al hacer scroll (umbral: 64px).'
            : 'Topbar con fondo degradado fijo (comportamiento clásico).'}
        </div>
      </div>
    </div>
  );
}

export function LayoutPage() {
  return (
    <>
      <ModeSelector />
      <LayoutInfoDemo />
    </>
  );
}
