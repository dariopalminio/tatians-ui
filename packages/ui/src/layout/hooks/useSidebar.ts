import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { SidebarMode } from '../AppLayout/types';

export interface UseSidebarOptions {
  hasActiveSidebar: boolean;
  sidebarMode: SidebarMode;
  sidebarDefaultOpen: boolean;
  supportsContextClose: boolean;
}

export interface UseSidebarResult {
  sidebarOpen: boolean;
  sidebarExpanded: boolean;
  /**
   * Whether the sidebar is visually present (open OR temporarily expanded in icon mode).
   * 
   * **Formula**: `sidebarOpen OR (sidebarMode === "icon" AND sidebarExpanded)`
   * 
   * @since Feature 019: Sidebar Overlay UX
   */
  isVisuallyOpen: boolean;
  toggleSidebar: () => void;
  openSidebar: () => void;
  closeSidebar: () => void;
  closeSidebarContextual: () => void;
  setSidebarExpanded: (expanded: boolean) => void;
  setSiderCollapsed: (collapsed: boolean) => void;
}

export function useSidebar({
  hasActiveSidebar,
  sidebarMode,
  sidebarDefaultOpen,
  supportsContextClose,
}: UseSidebarOptions): UseSidebarResult {
  const initialOpen = sidebarMode === 'icon' ? false : sidebarDefaultOpen;
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(hasActiveSidebar ? initialOpen : false);
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(false);

  const lastActionRef = useRef<'open' | 'close' | 'toggle' | null>(null);

  useEffect(() => {
    if (!hasActiveSidebar) {
      setSidebarOpen(false);
      setSidebarExpanded(false);
      lastActionRef.current = 'close';
      return;
    }

    const nextOpen = sidebarMode === 'icon' ? false : sidebarDefaultOpen;
    setSidebarOpen(nextOpen);
    setSidebarExpanded(false);
    lastActionRef.current = nextOpen ? 'open' : 'close';
  }, [hasActiveSidebar, sidebarDefaultOpen, sidebarMode]);

  const toggleSidebar = useCallback(() => {
    if (!hasActiveSidebar) {
      return;
    }

    setSidebarOpen((currentOpen) => {
      lastActionRef.current = 'toggle';
      return !currentOpen;
    });
  }, [hasActiveSidebar]);

  const closeSidebar = useCallback(() => {
    if (!hasActiveSidebar) {
      return;
    }

    lastActionRef.current = 'close';
    setSidebarOpen(false);
    setSidebarExpanded(false);
  }, [hasActiveSidebar]);

  const closeSidebarContextual = useCallback(() => {
    if (!hasActiveSidebar || !supportsContextClose) {
      return;
    }

    lastActionRef.current = 'close';
    setSidebarOpen(false);
    setSidebarExpanded(false);
  }, [hasActiveSidebar, supportsContextClose]);

  const openSidebar = useCallback(() => {
    if (!hasActiveSidebar) {
      return;
    }

    lastActionRef.current = 'open';
    setSidebarOpen(true);
  }, [hasActiveSidebar]);

  const setSiderCollapsed = useCallback((collapsed: boolean) => {
    if (!hasActiveSidebar) {
      return;
    }

    lastActionRef.current = collapsed ? 'close' : 'open';
    setSidebarOpen(!collapsed);
  }, [hasActiveSidebar]);

  // Feature 019: Calculate derived visual state
  // isVisuallyOpen = sidebarOpen OR (icon mode AND sidebarExpanded)
  const isVisuallyOpen = useMemo(() => {
    return sidebarOpen || (sidebarMode === 'icon' && sidebarExpanded);
  }, [sidebarOpen, sidebarMode, sidebarExpanded]);

  return useMemo(() => ({
    sidebarOpen,
    sidebarExpanded,
    isVisuallyOpen,
    toggleSidebar,
    openSidebar,
    closeSidebar,
    closeSidebarContextual,
    setSidebarExpanded,
    setSiderCollapsed,
  }), [
    closeSidebarContextual,
    closeSidebar,
    openSidebar,
    setSiderCollapsed,
    sidebarExpanded,
    sidebarOpen,
    isVisuallyOpen,
    toggleSidebar,
  ]);
}
