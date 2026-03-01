import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useLayoutContext } from '@tatians-react-ui-lib/ui';
import { Sidebar } from '@tatians-react-ui-lib/ui';

const navItems = [
  { path: '/', label: 'Layout', icon: '🏠' },
  { path: '/theme', label: 'Theme Info', icon: '🎨' },
  { path: '/button', label: 'Button', icon: '🔘' },
  { path: '/button-group', label: 'Button Group', icon: '🔲' },
  { path: '/icons', label: 'Icons Components', icon: '⭐' },
  { path: '/input', label: 'Input', icon: '📝' },
  { path: '/checkbox', label: 'Checkbox', icon: '✅' },
  { path: '/checkbox-group', label: 'CheckboxGroup', icon: '☑️' },
  { path: '/divider', label: 'Divider', icon: '➖' },
  { path: '/modal', label: 'Modal', icon: '🪟' },
  { path: '/alert', label: 'Alert', icon: '🔔' },
  /* Aquí puedes agregar más opciones para nuevas páginas de componentes a medida que los desarrollas */
];

export function SidebarDemo() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const { floatingModeEnabled, sidebarOpenType } = useLayoutContext();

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
    <Sidebar
      collapsible
      collapsed={sidebarCollapsed}
      onCollapse={setSidebarCollapsed}
      aria-label="Demo navigation"
      enableFloatingMode={floatingModeEnabled}
      openType={sidebarOpenType}
      testId='main-left-sidebar'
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
  );
}
