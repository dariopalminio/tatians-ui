import { createContext, useContext, useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ThemeToggle, useLayoutContext } from '@tatians-react-ui-lib/ui';
import { AppLayout, Topbar, Content, Footer } from '@tatians-react-ui-lib/ui';
import type { SidebarMode } from '@tatians-react-ui-lib/ui';
import { SidebarDemo } from './SidebarDemo';

// Demo-only context for sidebar mode selection
interface DemoModeContextValue {
  sidebarMode: SidebarMode;
  setSidebarMode: (mode: SidebarMode) => void;
}

const DemoModeContext = createContext<DemoModeContextValue>({
  sidebarMode: 'push',
  setSidebarMode: () => {},
});

export const useDemoMode = () => useContext(DemoModeContext);

function LayoutContent() {
  const { sidebarMode, sidebarOpen, closeSidebar } = useLayoutContext();
  const { sidebarMode: requestedSidebarMode } = useDemoMode();
  const location = useLocation();
  const isIconMode = sidebarMode === 'icon';

  // Close sidebar on navigation (FR-009: cierre automático por navegación en overlay)
  // Only trigger on pathname change, not on sidebarOpen change
  useEffect(() => {
    if (sidebarMode === 'overlay' && sidebarOpen) {
      closeSidebar();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <>
      <SidebarDemo />

      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Topbar sticky background="gradient" testId='main-topbar'>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Tatians UI Demo</h1>
              <span
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  backgroundColor: 'var(--ui-bg-surface-secondary)',
                  color: 'var(--ui-fg-default)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                }}
              >
                Requested: {requestedSidebarMode}
              </span>
              <span
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  backgroundColor: 'var(--ui-bg-surface-secondary)',
                  color: 'var(--ui-fg-default)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                }}
              >
                Effective: {sidebarMode}
              </span>
              <span
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  backgroundColor: sidebarOpen ? 'var(--ui-color-success, #4caf50)' : 'var(--ui-bg-surface-secondary)',
                  color: sidebarOpen ? 'white' : 'var(--ui-fg-default)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                }}
              >
                {isIconMode
                  ? (sidebarOpen ? 'Pinned Expanded' : 'Compact')
                  : (sidebarOpen ? 'Open' : 'Closed')}
              </span>
            </div>
            <ThemeToggle testId='theme-toggle'/>
          </div>
        </Topbar>

        <Content padding="lg" testId='main-content'>
          <Outlet />
        </Content>

        <Footer testId='main-footer'>
          <span>© 2026 Tatians React UI Library</span>
          <span>•</span>
          <a href="#privacy" style={{ color: 'inherit' }}>Privacy</a>
          <span>•</span>
          <a href="#terms" style={{ color: 'inherit' }}>Terms</a>
        </Footer>
      </div>
    </>
  );
}

export function Layout() {
  const [sidebarMode, setSidebarMode] = useState<SidebarMode>('push');

  return (
    <DemoModeContext.Provider value={{ sidebarMode, setSidebarMode }}>
      <AppLayout
        hasSider={sidebarMode !== 'none'}
        sidebarMode={sidebarMode}
        sidebarDefaultOpen={false}
        testId="demo-layout"
      >
        <LayoutContent />
      </AppLayout>
    </DemoModeContext.Provider>
  );
}
