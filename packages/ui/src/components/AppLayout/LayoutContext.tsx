/**
 * Layout Context
 * 
 * Provides shared state across layout component hierarchy:
 * - Sidebar collapse/expand state
 * - Responsive breakpoint detection
 * - Layout configuration (hasSider)
 * 
 * Feature: 007-layout-system
 * @see contracts/LayoutContext.ts for type definitions
 */

import { createContext, type ReactNode } from 'react';

/**
 * Responsive breakpoint types
 */
export type Breakpoint = 'mobile' | 'tablet' | 'desktop';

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
}

/**
 * Layout context - must be consumed within AppLayout component tree
 */
export const LayoutContext = createContext<LayoutContextValue | null>(null);

LayoutContext.displayName = 'LayoutContext';
