import { useState, useEffect } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { ThemeToggle, useLayoutContext } from '@tatians-react-ui-lib/ui';
import { AppLayout, Sidebar, Topbar, Content, Footer } from '@tatians-react-ui-lib/ui';

const navItems = [
  { path: '/', label: 'Layout', icon: '🏠' },
  { path: '/theme', label: 'Theme Info', icon: '🎨' },
  { path: '/button', label: 'Button', icon: '🔘' },
  { path: '/button-group', label: 'Button Group', icon: '🔲' },
  { path: '/icons', label: 'Icons Components', icon: '⭐' },
  { path: '/input', label: 'Input', icon: '📝' },
];

function LayoutContent() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  // T058: Access floating mode state from context
  // Feature 009: Read sidebarOpenType from context (controlled by LayoutInfoDemo checkbox)
  const { floatingModeEnabled, sidebarFloating, sidebarFloatingPinned, sidebarOpenType, setSidebarOpenType } = useLayoutContext();

  // Debug: log initial state
  useEffect(() => {
    console.log('[Layout] Initial sidebarCollapsed:', sidebarCollapsed);
  }, []);

  useEffect(() => {
    console.log('[Layout] sidebarCollapsed changed to:', sidebarCollapsed);
  }, [sidebarCollapsed]);

  const handleNavClick = () => {
    // Close sidebar on mobile after navigation
    if (window.innerWidth < 768) {
      setSidebarCollapsed(true);
    }
  };

  return (
    <>
      <Sidebar
        collapsible
        collapsed={sidebarCollapsed}
        onCollapse={setSidebarCollapsed}
        aria-label="Demo navigation"
        enableFloatingMode={floatingModeEnabled}
        openType={sidebarOpenType}
      >
        <nav>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Components</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {navItems.map((item) => (
              <li key={item.path} style={{ marginBottom: '0.5rem' }}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={handleNavClick}
                  style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem',
                    borderRadius: 'var(--ui-radius-sm)',
                    textDecoration: 'none',
                    color: 'inherit',
                    fontSize: '1rem',
                    transition: 'background-color 200ms ease',
                    background: isActive 
                      ? 'var(--ui-bg-surface-hover)' 
                      : 'transparent',
                    fontWeight: isActive ? 500 : 400,
                  })}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Sidebar>

      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Topbar sticky>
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
              {/* Feature 009: Open type selector */}
              <select
                value={sidebarOpenType}
                onChange={(e) => setSidebarOpenType(e.target.value as 'push' | 'float')}
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  border: '1px solid var(--ui-color-border, #ccc)',
                  fontSize: '0.75rem',
                  background: 'var(--ui-bg-surface, #fff)',
                  color: 'inherit',
                  cursor: 'pointer',
                }}
                title="Sidebar open type (Feature 009)"
              >
                <option value="push">Open: Push</option>
                <option value="float">Open: Float</option>
              </select>
            </div>
            <ThemeToggle />
          </div>
        </Topbar>

        <Content padding="lg">
          <Outlet />
        </Content>

        <Footer>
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
