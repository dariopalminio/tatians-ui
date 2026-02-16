/**
 * Layout System Type Contracts
 * 
 * Central export for all TypeScript interfaces used by layout components.
 * These contracts define the public API and serve as the specification
 * for component implementation.
 * 
 * Feature: 007-layout-system
 * Date: 2026-02-15
 */

// Component Props
export type {
  AppLayoutProps,
  SidebarProps,
  TopbarProps,
  ContentProps,
  FooterProps,
} from './ComponentProps';

// Context API
export type {
  Breakpoint,
  LayoutContextValue,
  UseLayoutContextReturn,
} from './LayoutContext';

export { BREAKPOINTS } from './LayoutContext';
