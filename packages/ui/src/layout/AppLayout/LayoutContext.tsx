/**
 * Layout Context
 * 
 * Provides shared state across layout component hierarchy:
 * - Sidebar collapse/expand state
 * - Responsive breakpoint detection
 * - Layout configuration (hasSider)
 * - Floating sidebar mode state (Feature 008)
 * 
 * Feature: 007-layout-system
 * Feature: 008-sidebar-hybrid-mode
 * @see contracts/LayoutContext.ts for type definitions
 */

import { createContext, type ReactNode } from 'react';

/**
 * Responsive breakpoint types
 */
export type Breakpoint = 'mobile' | 'tablet' | 'desktop';

/**
 * Defines how the sidebar opens when clicking "Open sidebar" (Feature 009)
 * - 'push': expands displacing content (default, current behavior)
 * - 'float': opens as floating overlay without displacing content
 */
export type SidebarOpenType = 'push' | 'float';

/**
 * Layout context value provided by AppLayout
 */
export interface LayoutContextValue {
  /** Whether sidebar is currently collapsed (desktop) or closed (mobile drawer). Null when hasSider is false. */
  siderCollapsed: boolean | null;
  
  /** Setter for sidebar collapse state */
  setSiderCollapsed: (collapsed: boolean) => void;
  
  /** Whether layout includes a sidebar (from AppLayout hasSider prop) */
  hasSider: boolean;
  
  /** Current responsive breakpoint based on window width */
  breakpoint: Breakpoint;
  
  /** Whether sidebar is currently in floating hover mode (Feature 008) */
  sidebarFloating: boolean;
  
  /** Setter for sidebar floating state (Feature 008) */
  setSidebarFloating: (floating: boolean) => void;
  
  /** Whether floating mode is globally enabled (Feature 008) */
  floatingModeEnabled: boolean;
  
  /** Setter for floating mode enabled state (Feature 008) */
  setFloatingModeEnabled: (enabled: boolean) => void;
  
  /** Feature 008: Handler to trigger sidebar hover open */
  handleSidebarMouseEnter?: () => void;
  
  /** Feature 008: Handler to trigger sidebar hover close */
  handleSidebarMouseLeave?: () => void;
  
  /** Feature 008: Setter for sidebar hover handlers (called by Sidebar) */
  setSidebarHoverHandlers?: (handlers: { handleMouseEnter?: () => void; handleMouseLeave?: () => void }) => void;

  /** Sidebar's configured open type (Feature 009) */
  sidebarOpenType: SidebarOpenType;

  /** Setter for sidebar open type (Feature 009) */
  setSidebarOpenType: (type: SidebarOpenType) => void;

  /** Whether sidebar is in pinned floating state - opened via click with openType='float' (Feature 009) */
  sidebarFloatingPinned: boolean;

  /** Setter for pinned floating state (Feature 009) */
  setSidebarFloatingPinned: (pinned: boolean) => void;
}

/**
 * Layout context - must be consumed within AppLayout component tree
 */
export const LayoutContext = createContext<LayoutContextValue | null>(null);

LayoutContext.displayName = 'LayoutContext';
