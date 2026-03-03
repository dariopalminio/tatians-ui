import type { ReactNode } from 'react';

export interface SidebarIconProps {
  children: ReactNode;
}

export function SidebarIcon({ children }: SidebarIconProps) {
  return <div className="ui-sidebar-mode ui-sidebar-mode--icon">{children}</div>;
}
