/**
 * useBreakpoint Hook
 * 
 * Detects current responsive breakpoint using matchMedia API.
 * Updates automatically when window is resized across breakpoint thresholds.
 * 
 * Breakpoints:
 * - Mobile: < 768px
 * - Tablet: 768px - 1023px  
 * - Desktop: >= 1024px
 * 
 * Feature: 007-layout-system
 * 
 * @example
 * ```tsx
 * function ResponsiveComponent() {
 *   const breakpoint = useBreakpoint();
 *   return <div>{breakpoint === 'mobile' ? 'Mobile view' : 'Desktop view'}</div>;
 * }
 * ```
 */

import { useState, useEffect } from 'react';
import type { Breakpoint } from './LayoutContext';

/**
 * Breakpoint threshold values (pixels)
 */
const BREAKPOINTS = {
  mobile: 768,   // Max width for mobile
  tablet: 1024,  // Max width for tablet, min for desktop
} as const;

/**
 * Hook to detect and track current responsive breakpoint
 * 
 * @returns {Breakpoint} Current breakpoint ('mobile', 'tablet', or 'desktop')
 */
export function useBreakpoint(): Breakpoint {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>(() => {
    // SSR-safe initialization
    if (typeof window === 'undefined') {
      return 'desktop';
    }
    
    // Determine initial breakpoint
    if (window.innerWidth < BREAKPOINTS.mobile) {
      return 'mobile';
    } else if (window.innerWidth < BREAKPOINTS.tablet) {
      return 'tablet';
    } else {
      return 'desktop';
    }
  });
  
  useEffect(() => {
    // Skip if not in browser environment or matchMedia is not available
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    
    // Create media queries
    const mobileQuery = window.matchMedia(`(max-width: ${BREAKPOINTS.mobile - 1}px)`);
    const tabletQuery = window.matchMedia(
      `(min-width: ${BREAKPOINTS.mobile}px) and (max-width: ${BREAKPOINTS.tablet - 1}px)`
    );
    
    /**
     * Update breakpoint based on current media query matches
     */
    const updateBreakpoint = () => {
      if (mobileQuery.matches) {
        setBreakpoint('mobile');
      } else if (tabletQuery.matches) {
        setBreakpoint('tablet');
      } else {
        setBreakpoint('desktop');
      }
    };
    
    // Set initial value
    updateBreakpoint();
    
    // Listen for changes (modern browsers)
    mobileQuery.addEventListener('change', updateBreakpoint);
    tabletQuery.addEventListener('change', updateBreakpoint);
    
    // Cleanup listeners on unmount
    return () => {
      mobileQuery.removeEventListener('change', updateBreakpoint);
      tabletQuery.removeEventListener('change', updateBreakpoint);
    };
  }, []);
  
  return breakpoint;
}
