import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { ThemeToggle } from '@tatians-react-ui-lib/ui';
import { AppLayout, Sidebar, Topbar, Content, Footer } from '@tatians-react-ui-lib/ui';

const navItems = [
  { path: '/', label: 'Layout', icon: '🏠' },
  { path: '/theme', label: 'Theme Info', icon: '🎨' },
  { path: '/button', label: 'Button', icon: '🔘' },
  { path: '/button-group', label: 'Button Group', icon: '🔲' },
  { path: '/icons', label: 'Icons Components', icon: '⭐' },
  { path: '/input', label: 'Input', icon: '📝' },
];

export function Layout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  const handleNavClick = () => {
    // Close sidebar on mobile after navigation
    if (window.innerWidth < 768) {
      setSidebarCollapsed(true);
    }
  };

  return (
    <AppLayout hasSider testId="demo-layout">
      <Sidebar
        collapsible
        collapsed={sidebarCollapsed}
        onCollapse={setSidebarCollapsed}
        aria-label="Demo navigation"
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
            <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Tatians UI Library Demo</h1>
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
    </AppLayout>
  );
}
