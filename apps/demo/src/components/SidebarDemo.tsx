import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLayoutContext } from '@tatians-react-ui-lib/ui';
import { Menu, Sidebar, type MenuItem } from '@tatians-react-ui-lib/ui';

const sidebarIcons = {
  layout: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 10v10h14V10" />
    </svg>
  ),
  theme: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3 3h-2a2 2 0 0 0-2 2 4 4 0 0 1-4 4" />
      <circle cx="7.5" cy="10" r="1" />
      <circle cx="10" cy="7.5" r="1" />
    </svg>
  ),
  components: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="8" height="8" rx="1" />
      <rect x="13" y="3" width="8" height="8" rx="1" />
      <rect x="3" y="13" width="8" height="8" rx="1" />
      <rect x="13" y="13" width="8" height="8" rx="1" />
    </svg>
  ),
  button: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="8" width="16" height="8" rx="4" />
      <circle cx="9" cy="12" r="1" />
    </svg>
  ),
  buttonGroup: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="7" width="8" height="10" rx="2" />
      <rect x="13" y="7" width="8" height="10" rx="2" />
    </svg>
  ),
  icons: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 3l1.8 3.6L18 8l-3.2 2.8.8 4.2L12 13l-3.6 2 0.8-4.2L6 8l4.2-1.4z" />
    </svg>
  ),
  input: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 20l4.5-1L19 8.5 15.5 5 5 15.5 4 20z" />
      <path d="M14.5 6L18 9.5" />
    </svg>
  ),
  checkbox: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 12l3 3 5-6" />
    </svg>
  ),
  checkboxGroup: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 7h10" />
      <path d="M4 12h10" />
      <path d="M4 17h10" />
      <path d="M16 7l1.5 1.5L20 6" />
      <path d="M16 12l1.5 1.5L20 11" />
    </svg>
  ),
  divider: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 12h16" />
    </svg>
  ),
  modal: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 9h18" />
    </svg>
  ),
  alert: (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 4a5 5 0 0 1 5 5v3.5L19 15H5l2-2.5V9a5 5 0 0 1 5-5z" />
      <path d="M10 18a2 2 0 0 0 4 0" />
    </svg>
  ),
};

const navItems: MenuItem[] = [
  { key: 'layout', href: '/', label: 'Layout', startContent: sidebarIcons.layout },
  { key: 'theme', href: '/theme', label: 'Theme Info', startContent: sidebarIcons.theme },
  {
    key: 'components',
    label: 'Components',
    startContent: sidebarIcons.components,
    children: [
      { key: 'button', href: '/button', label: 'Button', startContent: sidebarIcons.button },
      { key: 'button-group', href: '/button-group', label: 'Button Group', startContent: sidebarIcons.buttonGroup },
      { key: 'icons', href: '/icons', label: 'Icons Components', startContent: sidebarIcons.icons },
      { key: 'input', href: '/input', label: 'Input', startContent: sidebarIcons.input },
      { key: 'checkbox', href: '/checkbox', label: 'Checkbox', startContent: sidebarIcons.checkbox },
      { key: 'checkbox-group', href: '/checkbox-group', label: 'CheckboxGroup', startContent: sidebarIcons.checkboxGroup },
      { key: 'divider', href: '/divider', label: 'Divider', startContent: sidebarIcons.divider },
      { key: 'modal', href: '/modal', label: 'Modal', startContent: sidebarIcons.modal },
      { key: 'alert', href: '/alert', label: 'Alert', startContent: sidebarIcons.alert },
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
