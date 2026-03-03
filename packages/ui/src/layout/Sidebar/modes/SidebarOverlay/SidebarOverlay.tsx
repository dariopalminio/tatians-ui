import type { ReactNode } from 'react';

export interface SidebarOverlayProps {
  children: ReactNode;
}

export function SidebarOverlay({ children }: SidebarOverlayProps) {
  return <div className="ui-sidebar-mode ui-sidebar-mode--overlay">{children}</div>;
}
