/**
 * API Contracts: Sidebar Modes System
 * Feature: 016-sidebar-modes
 * 
 * This file defines the TypeScript type contracts for the sidebar mode refactoring.
 * These types will be implemented in packages/ui/src/layout/AppLayout/types.ts
 */

// ============================================================================
// Core Types
// ============================================================================

/**
 * Union type defining the four supported sidebar modes.
 * 
 * @public
 * 
 * - `persistent`: Sidebar pushes content when open (no overlay)
 * - `floating`: Sidebar overlays content when open (with backdrop)
 * - `mini`: Sidebar shows compact version (icons only), expands on hover/focus
 * - `none`: Sidebar is not rendered
 */
export type SidebarMode = 'persistent' | 'floating' | 'mini' | 'none';

// ============================================================================
// Component Props
// ============================================================================

/**
 * Props for AppLayout component (subset relevant to sidebar modes).
 * 
 * @public
 */
export interface AppLayoutProps {
  /**
   * Sidebar behavior mode.
   * 
   * @default "persistent"
   * 
   * @example
   * ```tsx
   * <AppLayout sidebarMode="floating">
   *   <Sidebar>...</Sidebar>
   *   <Content>...</Content>
   * </AppLayout>
   * ```
   */
  sidebarMode?: SidebarMode;

  /**
   * Initial open/closed state of the sidebar.
   * Ignored when `sidebarMode="none"`.
   * 
   * @default true
   * 
   * @example
   * ```tsx
   * <AppLayout sidebarMode="persistent" sidebarDefaultOpen={false}>
   *   {/* Sidebar starts closed */}
   * </AppLayout>
   * ```
   */
  sidebarDefaultOpen?: boolean;

  /**
   * Custom width for sidebar when open (overrides CSS Variable).
   * Can be number (px) or string (any CSS length).
   * 
   * @default CSS Variable `--ui-sidebar-width` (typically 280px)
   * 
   * @example
   * ```tsx
   * <AppLayout sidebarWidth={320}> // 320px
   * <AppLayout sidebarWidth="20rem"> // 20rem
   * ```
   */
  sidebarWidth?: string | number;

  /**
   * Custom width for sidebar in `mini` mode compact state.
   * Can be number (px) or string (any CSS length).
   * 
   * @default CSS Variable `--ui-sidebar-mini-width` (typically 64px)
   * 
   * @example
   * ```tsx
   * <AppLayout sidebarMode="mini" sidebarMiniWidth={72}>
   *   {/* Mini sidebar will be 72px wide */}
   * </AppLayout>
   * ```
   */
  sidebarMiniWidth?: string | number;

  // ... other existing props (children, topbar, footer, etc.)
}

// ============================================================================
// Context API
// ============================================================================

/**
 * Context value exposed by LayoutProvider (useLayoutContext hook).
 * 
 * @public
 */
export interface LayoutContextValue {
  /**
   * Current sidebar mode (effective mode, may differ from prop in mobile).
   */
  sidebarMode: SidebarMode;

  /**
   * Whether sidebar is currently open.
   * Always `false` when `sidebarMode="none"`.
   */
  sidebarOpen: boolean;

  /**
   * Toggle sidebar open/closed state.
   * No-op when `sidebarMode="none"`.
   */
  toggleSidebar: () => void;

  /**
   * Close sidebar explicitly.
   * Used by Escape key handler and backdrop click.
   */
  closeSidebar: () => void;

  /**
   * Open sidebar explicitly.
   */
  openSidebar: () => void;

  /**
   * For mode `mini` only: whether sidebar is temporarily expanded.
   * Controlled by hover (:hover CSS pseudo-class) in desktop,
   * or explicit tap in touch devices.
   */
  sidebarExpanded: boolean;

  // ... other existing context values (if any)
}

// ============================================================================
// Internal State (not exported publicly, documented for implementation)
// ============================================================================

/**
 * Internal state shape for sidebar presentation.
 * Lives in React state within LayoutProvider.
 * 
 * @internal
 */
interface SidebarPresentationState {
  /**
   * Whether sidebar is open.
   */
  isOpen: boolean;

  /**
   * Whether sidebar is expanded (mini mode only).
   */
  isExpanded: boolean;
}

// ============================================================================
// Migration Helpers (optional, for backward compatibility period)
// ============================================================================

/**
 * DEPRECATED: Legacy props from sidebarFloatingPinned system.
 * These will be removed in the breaking change release.
 * 
 * @deprecated Use `sidebarMode` instead.
 */
export interface LegacySidebarProps {
  /**
   * @deprecated Use `sidebarMode="floating"` or `sidebarMode="persistent"` instead.
   */
  sidebarFloating?: boolean;

  /**
   * @deprecated Use `sidebarMode="persistent"` with `sidebarDefaultOpen={true}` instead.
   */
  sidebarFloatingPinned?: boolean;
}

/**
 * Helper function to map legacy props to new sidebarMode.
 * Used during migration period (if deprecation phase is implemented).
 * 
 * @internal
 */
export function mapLegacyPropsToMode(
  legacy: LegacySidebarProps
): SidebarMode {
  if (legacy.sidebarFloating === true) {
    return 'floating';
  }
  if (legacy.sidebarFloatingPinned === true) {
    return 'persistent'; // closest equivalent
  }
  return 'persistent'; // default
}

// ============================================================================
// CSS Class Naming Convention (BEM)
// ============================================================================

/**
 * CSS class names generated by the Layout system.
 * Documented here for reference (not exported as types).
 * 
 * Base classes:
 * - `.ui-layout` (container)
 * - `.ui-sidebar` (sidebar element)
 * - `.ui-layout__content` (main content area)
 * 
 * Mode modifiers:
 * - `.ui-sidebar--persistent`
 * - `.ui-sidebar--floating`
 * - `.ui-sidebar--mini`
 * - `.ui-sidebar--none` (not used, element not rendered)
 * 
 * State modifiers:
 * - `.ui-sidebar--open` (when sidebarOpen=true)
 * - `.ui-sidebar--closed` (when sidebarOpen=false)
 * - `.ui-sidebar--expanded` (mini mode only, when expanded)
 * 
 * Responsive:
 * - Media query `@media (max-width: 767px)` automatically applies
 *   floating behavior to persistent and mini modes.
 */

// ============================================================================
// Test IDs (data-testid attributes)
// ============================================================================

/**
 * Test IDs for sidebar mode system.
 * All components expose testId prop for overriding.
 * 
 * Default patterns:
 * - Sidebar element: `ui-sidebar-${mode}` (e.g., "ui-sidebar-persistent")
 * - Toggle button: `ui-sidebar-toggle` (or consumer-provided testId)
 * - Backdrop: `ui-sidebar-backdrop` (floating mode only)
 * 
 * Consumer override pattern:
 * - `<AppLayout testId="dashboard-layout">` → data-testid="dashboard-layout"
 * - `<Sidebar testId="nav-sidebar">` → data-testid="nav-sidebar"
 */
