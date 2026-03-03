/**
 * Layout Context
 * 
 * Provides shared state across layout component hierarchy:
 * - Sidebar collapse/expand state
 * - Responsive breakpoint detection
 * - Layout configuration (hasSider)
 * - Floating sidebar mode state (Feature 008)
 * 
 * Feature: 007-layout-system
 * Feature: 008-sidebar-hybrid-mode
 * @see contracts/LayoutContext.ts for type definitions
 */

import { createContext } from 'react';
import type { Breakpoint, LayoutContextValue } from './types';

export type { Breakpoint, LayoutContextValue } from './types';

/**
 * Layout context - must be consumed within AppLayout component tree
 */
export const LayoutContext = createContext<LayoutContextValue | null>(null);

LayoutContext.displayName = 'LayoutContext';
