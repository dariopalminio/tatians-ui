/**
 * AppLayout Component
 * 
 * Root container for layout system. Provides context to child components
 * (Sidebar, Topbar, Content, Footer) and manages layout state.
 * 
 * Feature: 007-layout-system
 */

"use client";

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { LayoutContext } from './LayoutContext';
import { useBreakpoint } from './useBreakpoint';
import './AppLayout.css';

export interface AppLayoutProps {
  /** Children components (Sidebar, Topbar, Content, Footer, or nested AppLayout) */
  children: ReactNode;
  
  /** Whether layout includes a sidebar (changes flex direction to row) */
  hasSider?: boolean;
  
  /** Optional CSS class name for container customization */
  className?: string;
  
  /** Test ID for E2E testing (default: 'app-layout') */
  testId?: string;
}

/**
 * AppLayout - Root layout container with context provider
 */
export function AppLayout({
  children,
  hasSider = false,
  className = '',
  testId = 'app-layout',
}: AppLayoutProps) {
  // Detect current responsive breakpoint
  const breakpoint = useBreakpoint();
  
  // Manage sidebar collapse state (uncontrolled mode)
  const [siderCollapsed, setSiderCollapsed] = useState<boolean>(false);
  
  // Memoize setSiderCollapsed function (outside of useMemo)
  const setSiderCollapsedCallback = useCallback((collapsed: boolean) => {
    setSiderCollapsed(collapsed);
  }, []);
  
  // Memoize context value (Constitution requirement: prevent unnecessary re-renders)
  const contextValue = useMemo(() => ({
    siderCollapsed: hasSider ? siderCollapsed : null,
    setSiderCollapsed: setSiderCollapsedCallback,
    hasSider,
    breakpoint,
  }), [siderCollapsed, hasSider, breakpoint, setSiderCollapsedCallback]);
  
  const classes = [
    'ui-app-layout',
    hasSider && 'ui-app-layout--has-sider',
    `ui-app-layout--${breakpoint}`,
    className,
  ].filter(Boolean).join(' ');
  
  return (
    <LayoutContext.Provider value={contextValue}>
      <div className={classes} data-testid={testId}>
        {children}
      </div>
    </LayoutContext.Provider>
  );
}
