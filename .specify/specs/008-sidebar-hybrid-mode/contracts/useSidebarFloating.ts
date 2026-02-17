/**
 * TypeScript Contract: useSidebarFloating Hook
 * Feature: 008-sidebar-hybrid-mode
 * 
 * This contract defines the internal custom hook that encapsulates
 * floating mode logic (timers, breakpoint detection, event handlers).
 */

/**
 * Parameters for useSidebarFloating hook
 * 
 * @internal
 */
export interface UseSidebarFloatingParams {
  /**
   * Whether the sidebar is collapsed
   * Passed from Sidebar component's collapsed prop
   */
  collapsed: boolean;

  /**
   * Whether floating mode is enabled
   * Passed from Sidebar component's enableFloatingMode prop
   */
  enableFloatingMode: boolean;

  /**
   * Delay in ms before floating mode activates on hover
   * Passed from Sidebar component's hoverOpenDelay prop
   */
  hoverOpenDelay: number;

  /**
   * Delay in ms before floating mode deactivates on mouse leave
   * Passed from Sidebar component's hoverCloseDelay prop
   */
  hoverCloseDelay: number;
}

/**
 * Return value from useSidebarFloating hook
 * 
 * @internal
 */
export interface UseSidebarFloatingReturn {
  /**
   * Whether the sidebar is currently in floating hover state
   * 
   * Only true when ALL conditions are met:
   * - collapsed === true
   * - enableFloatingMode === true
   * - isDesktop === true (≥1024px)
   * - Mouse has been hovering for hoverOpenDelay ms
   */
  isFloating: boolean;

  /**
   * Whether the viewport is desktop (≥1024px)
   * 
   * Derived from window.matchMedia('(min-width: 1024px)')
   * Defaults to false during SSR for hydration safety
   */
  isDesktop: boolean;

  /**
   * Handler for mouse entering the sidebar detection area
   * 
   * Behavior:
   * - Starts hoverOpenDelay timer
   * - Cancels any pending hoverCloseDelay timer
   * - No-op if enableFloatingMode is false or isDesktop is false
   */
  handleMouseEnter: () => void;

  /**
   * Handler for mouse leaving the sidebar
   * 
   * Behavior:
   * - Cancels any pending hoverOpenDelay timer
   * - Starts hoverCloseDelay timer if isFloating is true
   * - No-op if not in floating mode
   */
  handleMouseLeave: () => void;
}

/**
 * Custom hook for managing sidebar floating mode
 * 
 * Responsibilities:
 * - Detect desktop breakpoint (≥1024px) via window.matchMedia
 * - Manage hoverOpenDelay and hoverCloseDelay timers
 * - Provide mouse event handlers
 * - Cleanup timers on unmount
 * - Handle edge cases (viewport resize, prop changes during hover)
 * 
 * @param params - Configuration from Sidebar component
 * @returns Floating state and event handlers
 * 
 * @internal
 * 
 * @example
 * ```tsx
 * function Sidebar({ collapsed, enableFloatingMode, hoverOpenDelay, hoverCloseDelay }) {
 *   const { isFloating, isDesktop, handleMouseEnter, handleMouseLeave } = useSidebarFloating({
 *     collapsed,
 *     enableFloatingMode,
 *     hoverOpenDelay,
 *     hoverCloseDelay,
 *   });
 * 
 *   const classes = cn(
 *     'ui-sidebar',
 *     collapsed && 'ui-sidebar--collapsed',
 *     isFloating && 'ui-sidebar--floating'
 *   );
 * 
 *   return (
 *     <aside
 *       className={classes}
 *       onMouseEnter={isDesktop && enableFloatingMode ? handleMouseEnter : undefined}
 *       onMouseLeave={isDesktop && enableFloatingMode ? handleMouseLeave : undefined}
 *     >
 *       {children}
 *     </aside>
 *   );
 * }
 * ```
 */
export function useSidebarFloating(
  params: UseSidebarFloatingParams
): UseSidebarFloatingReturn;

/**
 * Implementation Notes:
 * 
 * 1. Timer Management:
 * - Use useRef<NodeJS.Timeout | null> for timer IDs (no re-renders)
 * - Always clear existing timer before setting a new one
 * - Cleanup all timers in useEffect return function
 * 
 * 2. Breakpoint Detection:
 * - Initialize isDesktop to false (SSR-safe)
 * - Use window.matchMedia in useEffect (client-only)
 * - Listen for 'change' event to update on viewport resize
 * - Cleanup listener on unmount
 * 
 * 3. State Management:
 * - isFloating is internal state (useState)
 * - Reset isFloating to false if:
 *   - collapsed changes to false
 *   - enableFloatingMode changes to false
 *   - isDesktop changes to false
 * 
 * 4. Edge Cases:
 * - If component unmounts during timer: Cleanup prevents memory leak
 * - If viewport resizes to mobile during hover: isFloating resets to false
 * - If enableFloatingMode changes to false during hover: isFloating resets to false
 * - If collapsed changes to false during hover: isFloating resets to false
 * 
 * 5. Performance:
 * - No unnecessary re-renders (useRef for timer IDs)
 * - Event handlers are stable (useCallback if needed)
 * - matchMedia listener is efficient (browser-native)
 */

/**
 * Test Cases:
 * 
 * Unit Tests:
 * - ✅ Should initialize with isFloating=false, isDesktop=false
 * - ✅ Should set isDesktop=true on desktop viewport (≥1024px)
 * - ✅ Should set isFloating=true after hoverOpenDelay on mouseEnter
 * - ✅ Should cancel open timer if mouseLeave before delay expires
 * - ✅ Should set isFloating=false after hoverCloseDelay on mouseLeave
 * - ✅ Should cancel close timer if mouseEnter before delay expires
 * - ✅ Should reset isFloating if collapsed changes to false
 * - ✅ Should reset isFloating if enableFloatingMode changes to false
 * - ✅ Should reset isFloating if viewport resizes to mobile
 * - ✅ Should cleanup timers on unmount
 * - ✅ Should cleanup matchMedia listener on unmount
 * - ✅ Should not activate floating if enableFloatingMode=false
 * - ✅ Should not activate floating if isDesktop=false
 * 
 * Integration Tests:
 * - ✅ Should work with React 18 Strict Mode (double useEffect)
 * - ✅ Should be SSR-safe (no window access during render)
 * - ✅ Should handle rapid mouseEnter/mouseLeave sequences
 * - ✅ Should handle custom delay values (0ms, 1000ms, etc.)
 */
