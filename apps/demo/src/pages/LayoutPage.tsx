import { LayoutInfoDemo } from '../components_demo/LayoutInfoDemo';
import { useDemoMode } from '../components_demo/Layout';
import { useLayoutContext } from '@tatians-react-ui-lib/ui';
import type { SidebarMode } from '@tatians-react-ui-lib/ui';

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

function ModeSelector() {
  const { sidebarMode, setSidebarMode } = useDemoMode();
  const { openSidebar, closeSidebar } = useLayoutContext();

  const handleModeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSidebarMode(e.target.value as SidebarMode);
  };

  return (
    <div style={{ marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
      <label htmlFor="mode-select" style={{ fontWeight: 600 }}>
        Sidebar Mode:
      </label>
      <select
        id="mode-select"
        value={sidebarMode}
        onChange={handleModeChange}
        style={{
          padding: '0.375rem 0.75rem',
          borderRadius: 'var(--ui-radius-sm)',
          border: '1px solid var(--ui-border-default)',
          background: 'var(--ui-bg-surface)',
          color: 'var(--ui-fg-default)',
          fontSize: '0.875rem',
          cursor: 'pointer',
        }}
      >
        {SIDEBAR_MODES.map(({ mode, label }) => (
          <option key={mode} value={mode}>
            {label}
          </option>
        ))}
      </select>

      {sidebarMode !== 'none' && sidebarMode !== 'icon' && (
        <>
          <button
            onClick={() => openSidebar()}
            style={{
              padding: '0.375rem 0.75rem',
              borderRadius: 'var(--ui-radius-sm)',
              border: '1px solid var(--ui-border-default)',
              background: 'var(--ui-bg-surface)',
              color: 'var(--ui-fg-default)',
              fontSize: '0.875rem',
              cursor: 'pointer',
            }}
          >
            ☰ Open Sidebar
          </button>
          <button
            onClick={() => closeSidebar()}
            style={{
              padding: '0.375rem 0.75rem',
              borderRadius: 'var(--ui-radius-sm)',
              border: '1px solid var(--ui-border-default)',
              background: 'var(--ui-bg-surface)',
              color: 'var(--ui-fg-default)',
              fontSize: '0.875rem',
              cursor: 'pointer',
            }}
          >
            ✕ Close Sidebar
          </button>
        </>
      )}

      <div style={{ marginLeft: 'auto', fontSize: '0.8125rem', color: 'var(--ui-fg-muted)' }}>
        {SIDEBAR_MODES.find((m) => m.mode === sidebarMode)?.description}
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
