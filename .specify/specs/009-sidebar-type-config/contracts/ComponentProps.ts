/**
 * Component Props Contracts: 009-sidebar-type-config
 *
 * TypeScript interfaces for the new/modified props in this feature.
 * These contracts define the PUBLIC API surface affected.
 */

// ─── New Type ────────────────────────────────────────────────

/**
 * Defines how the sidebar opens when the user clicks "Open sidebar".
 *
 * - `'push'`: Sidebar expands and displaces content to the right (default, current behavior)
 * - `'float'`: Sidebar opens as a floating overlay without displacing content
 *
 * This only affects click behavior on desktop. Hover behavior and mobile drawer are unaffected.
 */
export type SidebarOpenType = 'push' | 'float';

// ─── Modified: SidebarProps (new prop added) ─────────────────

/**
 * New prop to add to existing SidebarProps interface.
 * Extends the current interface — all existing props remain unchanged.
 */
export interface SidebarPropsExtension {
  /**
   * Defines how the sidebar opens when the user clicks "Open sidebar" in the Topbar.
   *
   * - `'push'` (default): Sidebar expands and displaces content to the right.
   *   This is the current/existing behavior.
   * - `'float'`: Sidebar opens as a floating overlay without displacing content.
   *   Visually identical to the hover floating mode but stays open until explicitly closed.
   *
   * Does NOT affect:
   * - Hover behavior (always opens as temporary float regardless of this prop)
   * - Mobile behavior (always opens as drawer regardless of this prop)
   *
   * @default 'push'
   */
  openType?: SidebarOpenType;
}

// ─── Modified: LayoutContextValue (new fields) ──────────────

/**
 * New fields to add to the existing LayoutContextValue interface.
 * All existing fields remain unchanged.
 */
export interface LayoutContextExtension {
  /** The Sidebar's configured open type, propagated through context */
  sidebarOpenType: SidebarOpenType;

  /** Update the open type (called internally by Sidebar when prop changes) */
  setSidebarOpenType: (type: SidebarOpenType) => void;

  /** Whether the sidebar is currently in "pinned floating" state (opened float via click) */
  sidebarFloatingPinned: boolean;

  /** Set the pinned floating state (called by Topbar on click when openType is 'float') */
  setSidebarFloatingPinned: (pinned: boolean) => void;
}
