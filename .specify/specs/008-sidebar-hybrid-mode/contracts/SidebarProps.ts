/**
 * TypeScript Contract: Sidebar Component Props
 * Feature: 008-sidebar-hybrid-mode
 * 
 * This contract defines the API surface for the Sidebar component
 * with floating hover mode extensions.
 */

import type { ReactNode } from 'react';

/**
 * Props for Sidebar component
 * 
 * @public
 * @since 0.1.0 (007-layout-system)
 * @since 0.2.0 (008-sidebar-hybrid-mode) - Added floating mode props
 */
export interface SidebarProps {
  /**
   * Content to display inside the sidebar
   */
  children?: ReactNode;

  /**
   * Additional CSS class name for styling
   */
  className?: string;

  /**
   * Whether the sidebar is collapsed (64px) or expanded (240px)
   * 
   * When true and enableFloatingMode is true (desktop only):
   * - Sidebar width is 64px
   * - Hovering triggers floating mode after hoverOpenDelay
   * 
   * @default false
   */
  collapsed?: boolean;

  /**
   * Enables floating hover mode (expands on mouse hover when collapsed)
   * 
   * Behavior:
   * - Only activates on desktop viewports (≥1024px)
   * - Requires collapsed=true to be visible
   * - Expands sidebar to 240px on hover after hoverOpenDelay
   * - Collapses back to 64px after mouse leaves and hoverCloseDelay
   * - Uses position: fixed with z-index: 50 and box-shadow
   * - NOT accessible via keyboard (mouse-only enhancement)
   * 
   * @default true
   * @since 0.2.0
   */
  enableFloatingMode?: boolean;

  /**
   * Delay in milliseconds before floating mode activates on hover
   * 
   * Recommended range: 100-500ms
   * - Too short (< 100ms): May activate accidentally on fast cursor movements
   * - Too long (> 500ms): Feels unresponsive
   * 
   * @default 150
   * @since 0.2.0
   */
  hoverOpenDelay?: number;

  /**
   * Delay in milliseconds before floating mode deactivates on mouse leave
   * 
   * Recommended range: 200-500ms
   * - Too short (< 200ms): May flicker if user cursor briefly exits
   * - Too long (> 500ms): Sidebar lingers annoyingly
   * 
   * Should typically be longer than hoverOpenDelay to avoid flickering.
   * 
   * @default 300
   * @since 0.2.0
   */
  hoverCloseDelay?: number;
}

/**
 * Default prop values
 */
export const sidebarDefaultProps: Required<
  Pick<SidebarProps, 'collapsed' | 'enableFloatingMode' | 'hoverOpenDelay' | 'hoverCloseDelay'>
> = {
  collapsed: false,
  enableFloatingMode: true,
  hoverOpenDelay: 150,
  hoverCloseDelay: 300,
};

/**
 * Type guard to validate SidebarProps at runtime (development only)
 */
export function validateSidebarProps(props: SidebarProps): string[] {
  const errors: string[] = [];

  if (props.hoverOpenDelay !== undefined && props.hoverOpenDelay < 0) {
    errors.push(`hoverOpenDelay must be >= 0, got: ${props.hoverOpenDelay}`);
  }

  if (props.hoverCloseDelay !== undefined && props.hoverCloseDelay < 0) {
    errors.push(`hoverCloseDelay must be >= 0, got: ${props.hoverCloseDelay}`);
  }

  if (props.hoverCloseDelay !== undefined && props.hoverCloseDelay < 100) {
    errors.push(
      `hoverCloseDelay < 100ms may cause flickering, got: ${props.hoverCloseDelay}. Consider values >= 200ms.`
    );
  }

  if (
    props.hoverOpenDelay !== undefined &&
    props.hoverCloseDelay !== undefined &&
    props.hoverOpenDelay > props.hoverCloseDelay
  ) {
    errors.push(
      `hoverOpenDelay (${props.hoverOpenDelay}) should typically be <= hoverCloseDelay (${props.hoverCloseDelay}) to avoid flickering.`
    );
  }

  return errors;
}

/**
 * Usage Example:
 * 
 * ```tsx
 * import { AppLayout } from '@tatians/ui';
 * 
 * function MyApp() {
 *   const [collapsed, setCollapsed] = useState(false);
 * 
 *   return (
 *     <AppLayout>
 *       <AppLayout.Sidebar
 *         collapsed={collapsed}
 *         enableFloatingMode={true}
 *         hoverOpenDelay={150}
 *         hoverCloseDelay={300}
 *       >
 *         <nav>...</nav>
 *       </AppLayout.Sidebar>
 * 
 *       <AppLayout.Content>
 *         <button onClick={() => setCollapsed(!collapsed)}>
 *           Toggle Sidebar
 *         </button>
 *       </AppLayout.Content>
 *     </AppLayout>
 *   );
 * }
 * ```
 */
