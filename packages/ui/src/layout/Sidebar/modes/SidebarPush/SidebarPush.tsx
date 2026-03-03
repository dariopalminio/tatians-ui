import type { ReactNode } from 'react';

export interface SidebarPushProps {
  children: ReactNode;
}

export function SidebarPush({ children }: SidebarPushProps) {
  return <div className="ui-sidebar-mode ui-sidebar-mode--push">{children}</div>;
}
