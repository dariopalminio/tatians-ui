/**
 * useLayoutContext Hook
 * 
 * Access layout state from AppLayout context.
 * Must be used within AppLayout component tree.
 * 
 * Feature: 007-layout-system
 * 
 * @throws Error if used outside AppLayout
 * 
 * @example
 * ```tsx
 * function CustomComponent() {
 *   const { siderCollapsed, breakpoint } = useLayoutContext();
 *   return <div>Sidebar is {siderCollapsed ? 'collapsed' : 'expanded'}</div>;
 * }
 * ```
 */

import { useContext } from 'react';
import { LayoutContext, type LayoutContextValue } from './LayoutContext';

/**
 * Hook to consume LayoutContext
 * 
 * @returns {LayoutContextValue} Layout context value with sidebar state, hasSider flag, and current breakpoint
 * @throws {Error} If called outside AppLayout component tree
 */
export function useLayoutContext(): LayoutContextValue {
  const context = useContext(LayoutContext);
  
  if (context === null) {
    throw new Error(
      'useLayoutContext must be used within an AppLayout component. ' +
      'Wrap your component tree with <AppLayout> to provide layout context.'
    );
  }
  
  return context;
}
