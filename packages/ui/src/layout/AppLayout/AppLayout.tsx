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

import { useState, useMemo, useCallback, useEffect, useRef, type CSSProperties } from 'react';
import { LayoutContext } from './LayoutContext';
import { useBreakpoint } from './useBreakpoint';
import { type AppLayoutProps, type SidebarMode } from './types';
import './AppLayout.css';

const ALLOWED_SIDEBAR_MODES: SidebarMode[] = ['push', 'overlay', 'icon', 'none'];

/**
 * AppLayout - Root layout container with context provider
 */
export function AppLayout({
  children,
  hasSider = false,
  className = '',
  testId,
  sidebarMode: sidebarModeInput = 'push',
  sidebarDefaultOpen = true,
  sidebarWidth,
  sidebarMiniWidth,
}: AppLayoutProps) {
  const sidebarMode: SidebarMode = ALLOWED_SIDEBAR_MODES.includes(sidebarModeInput)
    ? sidebarModeInput
    : 'none';

  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') {
      return;
    }

    if (!ALLOWED_SIDEBAR_MODES.includes(sidebarModeInput)) {
      console.warn(
        `AppLayout: invalid sidebarMode "${String(sidebarModeInput)}". Falling back to "none".`
      );
    }
  }, [sidebarModeInput]);

  // Detect current responsive breakpoint
  const breakpoint = useBreakpoint();
  const hasActiveSidebar = hasSider && sidebarMode !== 'none';

  const initialOpen = sidebarMode === 'icon' ? false : sidebarDefaultOpen;
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(hasActiveSidebar ? initialOpen : false);
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(false);

  // Reset open/expanded state when sidebar is disabled
  useEffect(() => {
    if (!hasActiveSidebar) {
      setSidebarOpen(false);
      setSidebarExpanded(false);
    }
  }, [hasActiveSidebar]);

  const setSiderCollapsedCallback = useCallback((collapsed: boolean) => {
    setSidebarOpen(!collapsed);
  }, []);

  const toggleSidebar = useCallback(() => {
    if (!hasActiveSidebar) return;
    setSidebarOpen((open) => !open);
  }, [hasActiveSidebar]);

  const closeSidebar = useCallback(() => {
    if (!hasActiveSidebar) return;
    setSidebarOpen(false);
  }, [hasActiveSidebar]);

  const openSidebar = useCallback(() => {
    if (!hasActiveSidebar) return;
    setSidebarOpen(true);
  }, [hasActiveSidebar]);

  // Close when mode is none; when returning from none, apply default open
  const prevHasActiveRef = useRef(hasActiveSidebar);

  useEffect(() => {
    if (!hasActiveSidebar) {
      setSidebarOpen(false);
      setSidebarExpanded(false);
    } else if (!prevHasActiveRef.current && hasActiveSidebar) {
      const nextOpen = sidebarMode === 'icon' ? false : sidebarDefaultOpen;
      setSidebarOpen(nextOpen);
      setSidebarExpanded(false);
    }
    prevHasActiveRef.current = hasActiveSidebar;
  }, [hasActiveSidebar, sidebarDefaultOpen, sidebarMode]);

  // Close overlay sidebar with Escape key (US2)
  useEffect(() => {
    const shouldHandleEscape = hasActiveSidebar && (sidebarMode === 'overlay' || breakpoint === 'mobile');
    if (!shouldHandleEscape || !sidebarOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [hasActiveSidebar, sidebarMode, breakpoint, sidebarOpen]);

  const inlineStyles = useMemo(() => {
    const styles: Record<string, string> = {};

    if (sidebarWidth !== undefined) {
      styles['--ui-sidebar-width'] = typeof sidebarWidth === 'number' ? `${sidebarWidth}px` : sidebarWidth;
    }

    if (sidebarMiniWidth !== undefined) {
      styles['--ui-sidebar-mini-width'] = typeof sidebarMiniWidth === 'number' ? `${sidebarMiniWidth}px` : sidebarMiniWidth;
    }

    return styles as CSSProperties;
  }, [sidebarMiniWidth, sidebarWidth]);
  
  const contextValue = useMemo(() => ({
    siderCollapsed: hasActiveSidebar ? !sidebarOpen : null,
    setSiderCollapsed: setSiderCollapsedCallback,
    hasSider: hasActiveSidebar,
    breakpoint,
    sidebarMode,
    sidebarOpen,
    toggleSidebar,
    closeSidebar,
    openSidebar,
    sidebarExpanded,
    setSidebarExpanded,
  }), [
    hasActiveSidebar,
    sidebarOpen,
    setSiderCollapsedCallback,
    breakpoint,
    sidebarMode,
    toggleSidebar,
    closeSidebar,
    openSidebar,
    sidebarExpanded,
    setSidebarExpanded,
  ]);
  
  const classes = [
    'ui-app-layout',
    hasActiveSidebar && 'ui-app-layout--has-sider',
    `ui-app-layout--${breakpoint}`,
    hasActiveSidebar && `ui-app-layout--sidebar-${sidebarMode}`,
    hasActiveSidebar && (sidebarOpen ? 'ui-app-layout--sidebar-open' : 'ui-app-layout--sidebar-closed'),
    className,
  ].filter(Boolean).join(' ');
  
  const defaultTestId = `generated-ui-app-layout`;

  return (
    <LayoutContext.Provider value={contextValue}>
      <div className={classes} data-testid={testId || defaultTestId} style={inlineStyles}>
        {children}
      </div>
    </LayoutContext.Provider>
  );
}
