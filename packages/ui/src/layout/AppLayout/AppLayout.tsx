/**
 * AppLayout Component
 * 
 * Root container for layout system. Provides context to child components
 * (Sidebar, Topbar, Content, Footer) and manages layout state.
 * 
 * Feature: 007-layout-system
 * Feature: 008-sidebar-hybrid-mode (floating mode state)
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
  
  // Manage sidebar collapse state (uncontrolled mode) - default to collapsed (Feature 008)
  const [siderCollapsed, setSiderCollapsed] = useState<boolean>(true);
  
  // Feature 008: Manage floating sidebar state
  const [sidebarFloating, setSidebarFloating] = useState<boolean>(false);
  const [floatingModeEnabled, setFloatingModeEnabled] = useState<boolean>(true);
  const [sidebarHoverHandlers, setSidebarHoverHandlers] = useState<{
    handleMouseEnter?: () => void;
    handleMouseLeave?: () => void;
  }>({});
  
  // Memoize setSiderCollapsed function (outside of useMemo)
  const setSiderCollapsedCallback = useCallback((collapsed: boolean) => {
    setSiderCollapsed(collapsed);
  }, []);
  
  // Memoize setSidebarFloating function
  const setSidebarFloatingCallback = useCallback((floating: boolean) => {
    setSidebarFloating(floating);
  }, []);
  
  // Memoize setFloatingModeEnabled function
  const setFloatingModeEnabledCallback = useCallback((enabled: boolean) => {
    setFloatingModeEnabled(enabled);
  }, []);
  
  // Memoize setSidebarHoverHandlers function (Feature 008)
  const setSidebarHoverHandlersCallback = useCallback((handlers: { handleMouseEnter?: () => void; handleMouseLeave?: () => void }) => {
    setSidebarHoverHandlers(handlers);
  }, []);
  
  // Memoize context value (Constitution requirement: prevent unnecessary re-renders)
  const contextValue = useMemo(() => ({
    siderCollapsed: hasSider ? siderCollapsed : null,
    setSiderCollapsed: setSiderCollapsedCallback,
    hasSider,
    breakpoint,
    sidebarFloating,
    setSidebarFloating: setSidebarFloatingCallback,
    floatingModeEnabled,
    setFloatingModeEnabled: setFloatingModeEnabledCallback,
    handleSidebarMouseEnter: sidebarHoverHandlers.handleMouseEnter,
    handleSidebarMouseLeave: sidebarHoverHandlers.handleMouseLeave,
    setSidebarHoverHandlers: setSidebarHoverHandlersCallback,
  }), [
    siderCollapsed,
    hasSider,
    breakpoint,
    sidebarFloating,
    floatingModeEnabled,
    setSiderCollapsedCallback,
    setSidebarFloatingCallback,
    setFloatingModeEnabledCallback,
    sidebarHoverHandlers,
    setSidebarHoverHandlersCallback,
  ]);
  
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
