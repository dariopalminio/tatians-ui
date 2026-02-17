/**
 * TypeScript Contract: LayoutContext Extension
 * Feature: 008-sidebar-hybrid-mode
 * 
 * This contract extends the existing LayoutContext from 007-layout-system
 * to expose floating mode state to consumers.
 */

/**
 * Layout context value exposed to all AppLayout children
 * 
 * @public
 * @since 0.1.0 (007-layout-system)
 * @since 0.2.0 (008-sidebar-hybrid-mode) - Added sidebarFloating, floatingModeEnabled
 */
export interface LayoutContextValue {
  /**
   * Whether the layout has a Sidebar component
   * 
   * @since 0.1.0
   */
  hasSider: boolean;

  /**
   * Whether the sidebar is collapsed (64px) or expanded (240px)
   * 
   * This is the PERSISTENT state set by the user via toggle button.
   * For temporary hover state, use sidebarFloating.
   * 
   * @since 0.1.0
   */
  siderCollapsed: boolean;

  /**
   * Whether the sidebar is currently in floating hover mode
   * 
   * This is a TEMPORARY state that:
   * - Is only true when siderCollapsed=true AND user is hovering (desktop only)
   * - Resets to false when mouse leaves after hoverCloseDelay
   * - Resets to false if viewport becomes mobile (<1024px)
   * 
   * Consumers can use this to:
   * - Adjust content padding during hover (optional)
   * - Show/hide visual indicators
   * - Track analytics events
   * 
   * Note: Most consumers should NOT need this value. The Sidebar
   * handles its own visual state internally.
   * 
   * @since 0.2.0
   */
  sidebarFloating: boolean;

  /**
   * Whether floating mode is globally enabled for the sidebar
   * 
   * Set by the Sidebar component via enableFloatingMode prop.
   * Consumers can read this to know if hover behavior is active.
   * 
   * Note: Even if true, floating mode only activates on desktop (≥1024px)
   * 
   * @since 0.2.0
   */
  floatingModeEnabled: boolean;
}

/**
 * Default context value (used when AppLayout is missing)
 */
export const layoutContextDefaultValue: LayoutContextValue = {
  hasSider: false,
  siderCollapsed: false,
  sidebarFloating: false,
  floatingModeEnabled: false,
};

/**
 * Diff from 007-layout-system:
 * 
 * ADDED:
 * - sidebarFloating: boolean
 * - floatingModeEnabled: boolean
 * 
 * UNCHANGED:
 * - hasSider: boolean
 * - siderCollapsed: boolean
 */

/**
 * Usage Example:
 * 
 * ```tsx
 * import { useLayoutContext } from '@tatians/ui';
 * 
 * function ContentArea() {
 *   const { siderCollapsed, sidebarFloating } = useLayoutContext();
 * 
 *   // Example: Show an indicator when sidebar is floating
 *   const showFloatingIndicator = sidebarFloating;
 * 
 *   return (
 *     <div>
 *       {showFloatingIndicator && (
 *         <div className="floating-indicator">Sidebar is hovering</div>
 *       )}
 *       <h1>Content</h1>
 *     </div>
 *   );
 * }
 * ```
 * 
 * Note: In practice, most apps won't need to access sidebarFloating.
 * This is primarily for advanced use cases like analytics tracking.
 */
