import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLayoutContext } from '@tatians-react-ui-lib/ui';
import {
  AlertIcon,
  BoxIcon,
  ButtonGroupIcon,
  ButtonIcon,
  CheckboxGroupIcon,
  CheckboxIcon,
  Code2Icon,
  ComponentsIcon,
  DividerIcon,
  EditIcon,
  GlobeIcon,
  HomeIcon,
  LayersIcon,
  Menu,
  MenuIcon,
  ModalIcon,
  Sidebar,
  StarIcon,
  PaletteIcon,
  LayoutIcon,
  MessageSquareIcon,
  ZapIcon,
  type MenuItem,
} from '@tatians-react-ui-lib/ui';

const sidebarIcons = {
  home: <HomeIcon size={16} aria-hidden="true" />,
  layout: <LayoutIcon size={16} aria-hidden="true" />,
  theme: <PaletteIcon size={16} aria-hidden="true" />,
  components: <ComponentsIcon size={16} aria-hidden="true" />,
  button: <ButtonIcon size={16} aria-hidden="true" />,
  buttonGroup: <ButtonGroupIcon size={16} aria-hidden="true" />,
  dropdown: <MenuIcon size={16} aria-hidden="true" />,
  icons: <StarIcon size={16} aria-hidden="true" />,
  input: <EditIcon size={16} aria-hidden="true" />,
  label: <EditIcon size={16} aria-hidden="true" />,
  numberInput: <EditIcon size={16} aria-hidden="true" />,
  textarea: <MessageSquareIcon size={16} aria-hidden="true" />,
  checkbox: <CheckboxIcon size={16} aria-hidden="true" />,
  checkboxGroup: <CheckboxGroupIcon size={16} aria-hidden="true" />,
  divider: <DividerIcon size={16} aria-hidden="true" />,
  modal: <ModalIcon size={16} aria-hidden="true" />,
  alert: <AlertIcon size={16} aria-hidden="true" />,
  toast: <MessageSquareIcon size={16} aria-hidden="true" />,
  badge: <AlertIcon size={16} aria-hidden="true" />,
  card: <BoxIcon size={16} aria-hidden="true" />,
  skeleton: <LayersIcon size={16} aria-hidden="true" />,
  spinner: <ZapIcon size={16} aria-hidden="true" />,
  progressBar: <DividerIcon size={16} aria-hidden="true" />,
  code: <Code2Icon size={16} aria-hidden="true" />,
  link: <GlobeIcon size={16} aria-hidden="true" />,
  select: <EditIcon size={16} aria-hidden="true" />,
  tooltip: <MessageSquareIcon size={16} aria-hidden="true" />,
  radio: <CheckboxIcon size={16} aria-hidden="true" />,
  tabs: <LayersIcon size={16} aria-hidden="true" />,
};

const navItems: MenuItem[] = [
  { key: 'home', href: '/home', label: 'Home', startContent: sidebarIcons.home },
  {
    key: 'system',
    label: 'Design System',
    startContent: sidebarIcons.components,
    children: [
      { key: 'layout', href: '/layout-page', label: 'Layout', startContent: sidebarIcons.layout },
      { key: 'theme', href: '/theme', label: 'Theme Info', startContent: sidebarIcons.theme },
      { key: 'icons', href: '/icons', label: 'Icons', startContent: sidebarIcons.icons },
    ],
  },
  {
    key: 'actions',
    label: 'Actions',
    startContent: sidebarIcons.components,
    children: [
      { key: 'button', href: '/button', label: 'Button', startContent: sidebarIcons.button },
      { key: 'button-group', href: '/button-group', label: 'Button Group', startContent: sidebarIcons.buttonGroup },
      { key: 'dropdown', href: '/dropdown', label: 'Dropdown', startContent: sidebarIcons.dropdown },
    ],
  },
  {
    key: 'selection',
    label: 'Selection',
    startContent: sidebarIcons.components,
    children: [
      { key: 'checkbox', href: '/checkbox', label: 'Checkbox', startContent: sidebarIcons.checkbox },
      { key: 'checkbox-group', href: '/checkbox-group', label: 'CheckboxGroup', startContent: sidebarIcons.checkboxGroup },
      { key: 'radio', href: '/radio', label: 'Radio', startContent: sidebarIcons.radio },
      { key: 'radio-group', href: '/radio-group', label: 'RadioGroup', startContent: sidebarIcons.radio },
      { key: 'select', href: '/select', label: 'Select', startContent: sidebarIcons.select },
      { key: 'switch', href: '/switch', label: 'Switch', startContent: sidebarIcons.button },
    ],
  },
  {
    key: 'containers',
    label: 'Containers',
    startContent: sidebarIcons.components,
    children: [
      { key: 'modal', href: '/modal', label: 'Modal', startContent: sidebarIcons.modal },
      { key: 'card', href: '/card', label: 'Card', startContent: sidebarIcons.card },
    ],
  },
  {
    key: 'feedback',
    label: 'Feedback',
    startContent: sidebarIcons.components,
    children: [
      { key: 'tooltip', href: '/tooltip', label: 'Tooltip', startContent: sidebarIcons.tooltip },
      { key: 'alert', href: '/alert', label: 'Alert', startContent: sidebarIcons.alert },
      { key: 'toast', href: '/toast', label: 'Toast', startContent: sidebarIcons.toast },
      { key: 'badge', href: '/badge', label: 'Badge', startContent: sidebarIcons.badge },
      { key: 'skeleton', href: '/skeleton', label: 'Skeleton', startContent: sidebarIcons.skeleton },
      { key: 'spinner', href: '/spinner', label: 'Spinner', startContent: sidebarIcons.spinner },
      { key: 'progress-bar', href: '/progress-bar', label: 'ProgressBar', startContent: sidebarIcons.progressBar },
    ],
  },
  {
    key: 'data-enteries',
    label: 'Data Entries',
    startContent: sidebarIcons.components,
    children: [
      { key: 'input', href: '/input', label: 'Input', startContent: sidebarIcons.input },
      { key: 'label', href: '/label', label: 'Label', startContent: sidebarIcons.label },
      { key: 'number-input', href: '/number-input', label: 'NumberInput', startContent: sidebarIcons.numberInput },
      { key: 'textarea', href: '/textarea', label: 'Textarea', startContent: sidebarIcons.textarea },
    ],
  },
  {
    key: 'navigation',
    label: 'Navigation',
    startContent: sidebarIcons.components,
    children: [
      { key: 'link', href: '/link', label: 'Link', startContent: sidebarIcons.link },
      { key: 'tabs', href: '/tabs', label: 'Tabs', startContent: sidebarIcons.tabs },
    ],
  },
  {
    key: 'utilities',
    label: 'Utilities',
    startContent: sidebarIcons.components,
    children: [
      { key: 'divider', href: '/divider', label: 'Divider', startContent: sidebarIcons.divider },
      { key: 'code', href: '/code', label: 'Code', startContent: sidebarIcons.code },
      {
        key: 'disabled-roadmap-entry',
        href: '/roadmap',
        label: 'Roadmap (Coming Soon)',
        startContent: sidebarIcons.components,
        disabled: true,
      },
    ],
  },
];

function pathToMenuKey(pathname: string): string {
  if (pathname === '/layout-page') {
    return 'layout';
  }

  return pathname.replace(/^\//, '') || 'home';

}

export function DemoSidebar() {
  const { closeSidebar, sidebarMode, sidebarOpen } = useLayoutContext();
  const navigate = useNavigate();
  const location = useLocation();

  const selectedKey = useMemo(() => pathToMenuKey(location.pathname), [location.pathname]);
  const defaultOpenKeys = useMemo(
    () => ['system', 'actions', 'selection', 'containers', 'feedback', 'data-enteries', 'navigation', 'utilities'],
    []
  );
  const isMenuCollapsed = sidebarMode !== 'icon' && !sidebarOpen;

  const handleNavClick = () => {
    // Navigation closes the sidebar only in overlay mode.
    if (sidebarMode === 'overlay') {
      closeSidebar();
    }
  };

  return (
    <Sidebar
      aria-label="Demo navigation"
      testId='main-left-sidebar'
    >
      <Menu
        items={navItems}
        mode="inline"
        collapsed={isMenuCollapsed}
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
