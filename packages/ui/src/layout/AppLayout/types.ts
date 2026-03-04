import { type ReactNode } from 'react';
import type { DiagnosticSink } from '../diagnostics/diagnostics';

/**
 * Sidebar display mode for AppLayout.
 *
 * - `"push"`: The sidebar pushes the main content when open (no overlay).
 *   On mobile viewports (<768px) it automatically becomes `"overlay"`.
 * - `"overlay"`: The sidebar overlays the main content with a backdrop.
 *   Closes on Escape key press or backdrop click.
 * - `"icon"`: The sidebar renders in a compact state (icons only) when "closed"
 *   and temporarily expands on hover (desktop) or tap (touch devices).
 *   On mobile viewports (<768px) it automatically becomes `"overlay"`.
 * - `"none"`: No sidebar is rendered. The main content occupies the full width.
 *   Toggle controls are hidden automatically.
 */
export type SidebarMode = 'push' | 'overlay' | 'icon' | 'none';

/** Responsive breakpoint detected by the layout system. */
export type Breakpoint = 'mobile' | 'tablet' | 'desktop';

export interface AppLayoutProps {
  children: ReactNode;
  hasSider?: boolean;
  className?: string;
  testId?: string;
  /**
   * Sidebar display mode. Determines how the sidebar behaves relative to the main content.
    * @default "push"
   * @see SidebarMode for detailed per-mode behaviour.
   */
  sidebarMode?: SidebarMode;
  /**
   * Initial open/closed state of the sidebar when the component mounts.
    * Ignored when `sidebarMode` is `"none"` or `"icon"`.
   * @default true
   */
  sidebarDefaultOpen?: boolean;
  /**
   * Width of the sidebar when it is fully open.
   * Accepts a CSS string (e.g. `"280px"`, `"18rem"`) or a number in pixels.
   * Overrides the `--ui-sidebar-width` CSS variable for this layout instance.
   */
  sidebarWidth?: string | number;
  /**
    * Width of the sidebar in its compact state when `sidebarMode` is `"icon"`.
   * Accepts a CSS string (e.g. `"64px"`, `"4rem"`) or a number in pixels.
   * Overrides the `--ui-sidebar-mini-width` CSS variable for this layout instance.
   */
  sidebarMiniWidth?: string | number;
  /**
   * Optional diagnostic sink to observe non-fatal runtime events (e.g. invalid sidebar mode fallback).
   * When omitted, diagnostics use the default internal sink.
   */
  diagnosticSink?: DiagnosticSink;
}

export interface LayoutContextValue {
  /** @deprecated Use `sidebarOpen` and `toggleSidebar` instead. Will be removed in a future release. */
  siderCollapsed: boolean | null;
  /** @deprecated Use `openSidebar` / `closeSidebar` instead. Will be removed in a future release. */
  setSiderCollapsed: (collapsed: boolean) => void;
  /** Whether the layout includes an active sidebar (`hasSider && sidebarMode !== "none"`). */
  hasSider: boolean;
  /** Current responsive breakpoint detected by the layout system. */
  breakpoint: Breakpoint;
  /**
   * Active sidebar display mode as configured via the `sidebarMode` prop on `AppLayout`.
   * @see SidebarMode
   */
  sidebarMode: SidebarMode;
  /**
   * Whether the sidebar is currently open.
   * Always `false` when `sidebarMode` is `"none"`.
   */
  sidebarOpen: boolean;
  /**
   * Whether the sidebar is visually present on screen.
   * 
   * Derived state that unifies explicit open (`sidebarOpen`) and temporary expansion (`sidebarExpanded` in icon mode).
   * 
   * **Formula**: `sidebarOpen OR (effectiveMode === "icon" AND sidebarExpanded)`
   * 
   * Use this for:
   * - Determining control visibility (☰ vs ✕)
   * - Contextual close logic (Escape, backdrop click)
   * - Accessibility announcements
   * 
   * @since Feature 019: Sidebar Overlay UX
   */
  isVisuallyOpen: boolean;
  /** Toggles the sidebar between open and closed. No-op when `sidebarMode` is `"none"`. */
  toggleSidebar: () => void;
  /** Closes the sidebar explicitly. No-op when `sidebarMode` is `"none"`. */
  closeSidebar: () => void;
  /** Closes the sidebar only for contextual modes (e.g. overlay). */
  closeSidebarContextual: () => void;
  /** Opens the sidebar explicitly. No-op when `sidebarMode` is `"none"`. */
  openSidebar: () => void;
  /**
  * Whether the icon sidebar is currently in its temporarily-expanded state.
   * Only meaningful when `sidebarMode` is `"icon"`.
   */
  sidebarExpanded: boolean;
  /**
  * Sets the expanded state of the icon sidebar.
   * Only relevant when `sidebarMode` is `"icon"`.
   */
  setSidebarExpanded: (expanded: boolean) => void;
}
