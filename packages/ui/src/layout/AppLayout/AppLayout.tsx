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

import { useMemo, useEffect, type CSSProperties } from 'react';
import { LayoutContext } from './LayoutContext';
import { useBreakpoint } from './useBreakpoint';
import { type AppLayoutProps } from './types';
import { resolveSidebarMode } from './resolveSidebarMode';
import { useSidebar } from '../hooks/useSidebar';
import { defaultDiagnosticSink } from '../diagnostics/diagnostics';
import './AppLayout.css';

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
  diagnosticSink,
}: AppLayoutProps) {
  // Detect current responsive breakpoint
  const breakpoint = useBreakpoint();
  const modeResolution = useMemo(() => {
    return resolveSidebarMode({
      requestedMode: String(sidebarModeInput),
      breakpoint,
    });
  }, [breakpoint, sidebarModeInput]);

  const sidebarMode = modeResolution.resolvedMode;
  const hasActiveSidebar = hasSider && sidebarMode !== 'none';

  const {
    sidebarOpen,
    sidebarExpanded,
    isVisuallyOpen,
    toggleSidebar,
    closeSidebar,
    closeSidebarContextual,
    openSidebar,
    setSidebarExpanded,
    setSiderCollapsed,
  } = useSidebar({
    hasActiveSidebar,
    sidebarMode,
    sidebarDefaultOpen,
    supportsContextClose: modeResolution.supportsContextClose,
  });

  useEffect(() => {
    const sink = diagnosticSink ?? defaultDiagnosticSink;
    modeResolution.diagnostics.forEach((diagnostic) => {
      sink(diagnostic);
    });
  }, [diagnosticSink, modeResolution.diagnostics]);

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
    setSiderCollapsed,
    hasSider: hasActiveSidebar,
    breakpoint,
    sidebarMode,
    sidebarOpen,
    isVisuallyOpen,
    toggleSidebar,
    closeSidebar,
    closeSidebarContextual,
    openSidebar,
    sidebarExpanded,
    setSidebarExpanded,
  }), [
    hasActiveSidebar,
    sidebarOpen,
    isVisuallyOpen,
    setSiderCollapsed,
    breakpoint,
    sidebarMode,
    toggleSidebar,
    closeSidebar,
    closeSidebarContextual,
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
