import { Outlet } from 'react-router-dom';
import { ThemeToggle, useLayoutContext } from '@tatians-react-ui-lib/ui';
import { AppLayout, Topbar, Content, Footer } from '@tatians-react-ui-lib/ui';
import { SidebarDemo } from './SidebarDemo';

function LayoutContent() {
  // T058: Access floating mode state from context
  const { sidebarFloating, sidebarFloatingPinned } = useLayoutContext();

  return (
    <>
      <SidebarDemo />

      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Topbar sticky testId='main-topbar'>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Tatians UI Library Demo</h1>
              {/* T060: Visual indicator when floating mode is active */}
              {sidebarFloating && (
                <span 
                  style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    backgroundColor: 'var(--ui-color-primary, #2196f3)',
                    color: 'white',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                  }}
                  title="Sidebar is currently in floating preview mode"
                >
                  🎯 Floating
                </span>
              )}
              {sidebarFloatingPinned && (
                <span 
                  style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    backgroundColor: 'var(--ui-color-success, #4caf50)',
                    color: 'white',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                  }}
                  title="Sidebar is pinned in floating mode (click-opened)"
                >
                  📌 Pinned Float
                </span>
              )}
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
  return (
    <AppLayout hasSider testId="demo-layout">
      <LayoutContent />
    </AppLayout>
  );
}
