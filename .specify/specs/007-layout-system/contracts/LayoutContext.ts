/**
 * Layout Context Type Contracts
 * 
 * Defines the context API for coordinating state across layout components.
 * 
 * Feature: 007-layout-system
 * Date: 2026-02-15
 */

/**
 * Responsive breakpoint types
 */
export type Breakpoint = 'mobile' | 'tablet' | 'desktop';

/**
 * Layout context value provided by AppLayout
 * 
 * Access via `useLayoutContext()` hook (must be inside AppLayout tree)
 */
export interface LayoutContextValue {
  /** Whether sidebar is currently collapsed (desktop) or closed (mobile drawer). Null when hasSider is false. */
  siderCollapsed: boolean | null;
  
  /** Setter for sidebar collapse state (controlled externally or by Sidebar) */
  setSiderCollapsed: (collapsed: boolean) => void;
  
  /** Whether layout includes a sidebar (from AppLayout hasSider prop) */
  hasSider: boolean;
  
  /** Current responsive breakpoint based on window width */
  breakpoint: Breakpoint;
}

/**
 * Return type for useLayoutContext hook
 * 
 * @throws Error if called outside AppLayout component tree
 * 
 * @example
 * ```tsx
 * function CustomComponent() {
 *   const { siderCollapsed, breakpoint } = useLayoutContext();
 *   return <div>Sidebar is {siderCollapsed ? 'collapsed' : 'expanded'}</div>;
 * }
 * ```
 */
export type UseLayoutContextReturn = LayoutContextValue;

/**
 * Breakpoint threshold values (pixels)
 * 
 * Mobile: < 768px
 * Tablet: 768px - 1023px
 * Desktop: >= 1024px
 */
export const BREAKPOINTS = {
  mobile: 768,   // Max width for mobile
  tablet: 1024,  // Max width for tablet, min for desktop
} as const;
