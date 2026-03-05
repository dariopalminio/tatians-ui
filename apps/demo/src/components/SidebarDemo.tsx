import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLayoutContext } from '@tatians-react-ui-lib/ui';
import { Menu, Sidebar, type MenuItem } from '@tatians-react-ui-lib/ui';

const navItems: MenuItem[] = [
  { key: 'layout', href: '/', label: 'Layout', icon: '🏠' },
  { key: 'theme', href: '/theme', label: 'Theme Info', icon: '🎨' },
  {
    key: 'components',
    label: 'Components',
    icon: '⭐',
    children: [
      { key: 'button', href: '/button', label: 'Button', icon: '🔘' },
      { key: 'button-group', href: '/button-group', label: 'Button Group', icon: '🔲' },
      { key: 'icons', href: '/icons', label: 'Icons Components', icon: '⭐' },
      { key: 'input', href: '/input', label: 'Input', icon: '📝' },
      { key: 'checkbox', href: '/checkbox', label: 'Checkbox', icon: '✅' },
      { key: 'checkbox-group', href: '/checkbox-group', label: 'CheckboxGroup', icon: '☑️' },
      { key: 'divider', href: '/divider', label: 'Divider', icon: '➖' },
      { key: 'modal', href: '/modal', label: 'Modal', icon: '🪟' },
      { key: 'alert', href: '/alert', label: 'Alert', icon: '🔔' },
    ],
  },
];

function pathToMenuKey(pathname: string): string {
  if (pathname === '/') {
    return 'layout';
  }

  return pathname.replace(/^\//, '');
}

export function SidebarDemo() {
  const { closeSidebar, sidebarMode } = useLayoutContext();
  const navigate = useNavigate();
  const location = useLocation();

  const selectedKey = useMemo(() => pathToMenuKey(location.pathname), [location.pathname]);
  const defaultOpenKeys = useMemo(() => ['components'], []);

  const handleNavClick = () => {
    // Navigation closes the sidebar only in overlay mode.
    if (sidebarMode === 'overlay') {
      closeSidebar();
    }
  };

  return (
    <Sidebar
      collapsible
      aria-label="Demo navigation"
      testId='main-left-sidebar'
    >
      <Menu
        items={navItems}
        mode="inline"
        selectedKeys={[selectedKey]}
        defaultOpenKeys={defaultOpenKeys}
        onSelect={(info) => {
          if (info.href && info.href !== location.pathname) {
            navigate(info.href);
          }
          handleNavClick();
        }}
        testId="ui-menu"
        aria-label="Components navigation"
      />
    </Sidebar>
  );
}
