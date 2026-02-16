/**
 * Type Contracts for Layout System Components
 * 
 * These interfaces define the public API for all layout components.
 * They serve as the contract between the component library and consumers.
 * 
 * Feature: 007-layout-system
 * Date: 2026-02-15
 */

import { ReactNode } from 'react';

/**
 * Props for AppLayout component (root container)
 */
export interface AppLayoutProps {
  /** Children components (Sidebar, Topbar, Content, Footer, or nested AppLayout) */
  children: ReactNode;
  
  /** Whether layout includes a sidebar (changes flex direction to row) */
  hasSider?: boolean;
  
  /** Optional CSS class name for container customization */
  className?: string;
  
  /** Test ID for E2E testing (default: 'app-layout') */
  testId?: string;
}

/**
 * Props for Sidebar component (navigation panel)
 */
export interface SidebarProps {
  /** Children (navigation items, typically nav links or custom content) */
  children: ReactNode;
  
  /** Enable collapse/expand toggle button */
  collapsible?: boolean;
  
  /** Controlled: collapsed state (if provided, component is controlled) */
  collapsed?: boolean;
  
  /** Controlled: callback when collapse state changes */
  onCollapse?: (collapsed: boolean) => void;
  
  /** Override default width (desktop expanded, default: 240px) */
  width?: number | string;
  
  /** Override collapsed width (default: 64px) */
  collapsedWidth?: number | string;
  
  /** ARIA label for navigation landmark (default: 'Main navigation') */
  'aria-label'?: string;
  
  /** Custom CSS class */
  className?: string;
  
  /** Test ID (default: 'sidebar') */
  testId?: string;
}

/**
 * Props for Topbar component (header bar)
 */
export interface TopbarProps {
  /** Children (logo, nav links, search, actions, etc.) */
  children: ReactNode;
  
  /** Make topbar sticky (position: sticky, default: false) */
  sticky?: boolean;
  
  /** Override default height (default: 64px) */
  height?: number | string;
  
  /** Custom CSS class */
  className?: string;
  
  /** Test ID (default: 'topbar') */
  testId?: string;
}

/**
 * Props for Content component (main content area)
 */
export interface ContentProps {
  /** Main content to display */
  children: ReactNode;
  
  /** 
   * Apply padding to content area using semantic spacing tokens
   * - String: Token name ('none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl')
   * - Number: Scale index (0='none', 1='xs', 2='sm', 3='md', 4='lg', 5='xl')
   * Mapped to --ui-space-* CSS variables
   */
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 0 | 1 | 2 | 3 | 4 | 5;
  
  /** Custom CSS class */
  className?: string;
  
  /** Test ID (default: 'content') */
  testId?: string;
}

/**
 * Props for Footer component (footer bar)
 */
export interface FooterProps {
  /** Footer content (links, text, icons) */
  children: ReactNode;
  
  /** Override default height (default: 48px) */
  height?: number | string;
  
  /** Custom CSS class */
  className?: string;
  
  /** Test ID (default: 'footer') */
  testId?: string;
}
