/**
 * useSidebarFloating Hook
 * 
 * Custom hook for managing sidebar floating hover mode.
 * Handles breakpoint detection, timer management, and mouse event coordination.
 * 
 * Feature: 008-sidebar-hybrid-mode
 */

"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import type { SidebarMode } from '../AppLayout/types';

/**
 * Parameters for useSidebarFloating hook
 */
export interface UseSidebarFloatingParams {
  /** Whether the sidebar is collapsed */
  collapsed: boolean;
  /** Whether floating mode is enabled */
  enableFloatingMode: boolean;
  /** Current sidebar mode (feature 019: floating restricted to icon mode only). Defaults to 'icon' for backward compatibility. */
  sidebarMode?: SidebarMode;
  /** Delay in ms before floating mode activates on hover */
  hoverOpenDelay: number;
  /** Delay in ms before floating mode deactivates on mouse leave */
  hoverCloseDelay: number;
}

/**
 * Return value from useSidebarFloating hook
 */
export interface UseSidebarFloatingReturn {
  /** Whether the sidebar is currently in floating hover state */
  isFloating: boolean;
  /** Whether the viewport is desktop (≥1024px) */
  isDesktop: boolean;
  /** Handler for mouse entering the sidebar detection area */
  handleMouseEnter: () => void;
  /** Handler for mouse leaving the sidebar */
  handleMouseLeave: () => void;
  /** Immediately closes the floating state (e.g. when user explicitly clicks close) */
  closeFloating: () => void;
}

/**
 * Custom hook for managing sidebar floating mode logic
 * 
 * @param params - Configuration from Sidebar component
 * @returns Floating state and event handlers
 */
export function useSidebarFloating({
  collapsed,
  enableFloatingMode,
  sidebarMode = 'icon', // Default to 'icon' for backward compatibility
  hoverOpenDelay,
  hoverCloseDelay,
}: UseSidebarFloatingParams): UseSidebarFloatingReturn {
  // Breakpoint detection: Desktop = ≥1024px
  // SSR-safe: Default to false to prevent hydration mismatch
  const [isDesktop, setIsDesktop] = useState<boolean>(false);

  // Floating state: Only true when collapsed, desktop, enabled, and hovering
  const [isFloating, setIsFloating] = useState<boolean>(false);

  // Feature 019: Calculate if floating is actually enabled for current mode
  // FR-007: enableActualFloating MUST be false in overlay mode
  const enableActualFloating = enableFloatingMode && sidebarMode === 'icon';

  // Timer references for cleanup
  const openTimerRef = useRef<NodeJS.Timeout | null>(null);
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  // T028: Track transition state to ignore hover during collapse/expand animations
  const isTransitioningRef = useRef<boolean>(false);
  const transitionTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Breakpoint detection effect
  useEffect(() => {
    // Guard: Only run in browser
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    
    // Set initial value
    const matches = mediaQuery.matches;
    console.log('[useSidebarFloating] Initial breakpoint detection:', matches ? 'desktop (≥1024px)' : 'mobile (<1024px)');
    setIsDesktop(matches);

    // Handler for breakpoint changes
    const handleBreakpointChange = (e: MediaQueryListEvent) => {
      console.log('[useSidebarFloating] Breakpoint changed:', e.matches ? 'desktop' : 'mobile');
      setIsDesktop(e.matches);
      
      // If switching from desktop to mobile, disable floating immediately
      if (!e.matches && isFloating) {
        setIsFloating(false);
        // Cancel any pending timers
        if (openTimerRef.current) {
          clearTimeout(openTimerRef.current);
          openTimerRef.current = null;
        }
        if (closeTimerRef.current) {
          clearTimeout(closeTimerRef.current);
          closeTimerRef.current = null;
        }
      }
    };

    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleBreakpointChange);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handleBreakpointChange);
    }

    // Cleanup
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleBreakpointChange);
      } else {
        mediaQuery.removeListener(handleBreakpointChange);
      }
    };
  }, [isFloating]);

  // Reset floating state when collapsed changes to false (expanded persistently)
  useEffect(() => {
    if (!collapsed && isFloating) {
      setIsFloating(false);
      // Cancel both timers
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    }
  }, [collapsed, isFloating]);

  // Feature 019: Reset floating state when enableActualFloating changes to false (e.g., mode switch from icon to overlay)
  useEffect(() => {
    if (!enableActualFloating && isFloating) {
      setIsFloating(false);
      // Cancel both timers
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    }
  }, [enableActualFloating, isFloating]);

  // T028: Track transitions - set isTransitioning flag for 300ms when collapsed changes
  useEffect(() => {
    // Mark as transitioning
    isTransitioningRef.current = true;
    
    // Clear any existing transition timer
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
    }
    
    // Reset after transition duration (300ms from --ui-layout-transition-duration)
    transitionTimerRef.current = setTimeout(() => {
      isTransitioningRef.current = false;
      transitionTimerRef.current = null;
    }, 300);
    
    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
    };
  }, [collapsed]);

  // Mouse enter handler
  const handleMouseEnter = useCallback(() => {
    console.log('[useSidebarFloating] handleMouseEnter called', {
      isTransitioning: isTransitioningRef.current,
      collapsed,
      enableFloatingMode,
      enableActualFloating,
      sidebarMode,
      isDesktop,
      isFloating,
    });

    // T028: Ignore hover during transitions
    if (isTransitioningRef.current) {
      console.log('[useSidebarFloating] Ignored: transitioning');
      return;
    }
    
    // Feature 019 - FR-007: Only activate if conditions are met AND mode is icon
    // Guard ensures enableActualFloating is false in overlay mode
    if (!collapsed || !enableActualFloating || !isDesktop) {
      console.log('[useSidebarFloating] Ignored: conditions not met or mode not icon');
      return;
    }

    // Cancel any pending close timer
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    // If already floating, no need to start open timer
    if (isFloating) {
      console.log('[useSidebarFloating] Already floating, keeping open');
      return;
    }

    // Start open timer
    console.log('[useSidebarFloating] Starting open timer:', hoverOpenDelay, 'ms');
    openTimerRef.current = setTimeout(() => {
      console.log('[useSidebarFloating] Opening sidebar (floating mode)');
      setIsFloating(true);
      openTimerRef.current = null;
    }, hoverOpenDelay);
  }, [collapsed, enableActualFloating, isDesktop, isFloating, hoverOpenDelay, sidebarMode, enableFloatingMode]);

  // Mouse leave handler
  const handleMouseLeave = useCallback(() => {
    // T028: Ignore hover during transitions
    if (isTransitioningRef.current) {
      return;
    }
    
    // Cancel any pending open timer
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }

    // If not floating, nothing to do
    if (!isFloating) {
      return;
    }

    // Start close timer
    closeTimerRef.current = setTimeout(() => {
      setIsFloating(false);
      closeTimerRef.current = null;
    }, hoverCloseDelay);
  }, [isFloating, hoverCloseDelay]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
      }
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  // Immediately closes floating state (no delay) — used when user explicitly closes the sidebar
  const closeFloating = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsFloating(false);
  }, []);

  return {
    isFloating,
    isDesktop,
    handleMouseEnter,
    handleMouseLeave,
    closeFloating,
  };
}
