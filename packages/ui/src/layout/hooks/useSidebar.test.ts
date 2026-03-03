import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useSidebar } from './useSidebar';

describe('useSidebar', () => {
  it('initializes open for non-icon mode when active', () => {
    const { result } = renderHook(() => useSidebar({
      hasActiveSidebar: true,
      sidebarMode: 'push',
      sidebarDefaultOpen: true,
      supportsContextClose: false,
    }));

    expect(result.current.sidebarOpen).toBe(true);
    expect(result.current.sidebarExpanded).toBe(false);
  });

  it('keeps closed state for icon mode initially', () => {
    const { result } = renderHook(() => useSidebar({
      hasActiveSidebar: true,
      sidebarMode: 'icon',
      sidebarDefaultOpen: true,
      supportsContextClose: false,
    }));

    expect(result.current.sidebarOpen).toBe(false);
  });

  it('applies latest valid action in quick open/close sequence', () => {
    const { result } = renderHook(() => useSidebar({
      hasActiveSidebar: true,
      sidebarMode: 'overlay',
      sidebarDefaultOpen: false,
      supportsContextClose: true,
    }));

    act(() => {
      result.current.openSidebar();
      result.current.closeSidebar();
      result.current.openSidebar();
    });

    expect(result.current.sidebarOpen).toBe(true);
  });

  it('keeps no-op behavior when sidebar is inactive', () => {
    const { result } = renderHook(() => useSidebar({
      hasActiveSidebar: false,
      sidebarMode: 'none',
      sidebarDefaultOpen: true,
      supportsContextClose: false,
    }));

    act(() => {
      result.current.openSidebar();
      result.current.toggleSidebar();
      result.current.closeSidebar();
    });

    expect(result.current.sidebarOpen).toBe(false);
  });

  it('applies contextual close only when mode supports it', () => {
    const overlay = renderHook(() => useSidebar({
      hasActiveSidebar: true,
      sidebarMode: 'overlay',
      sidebarDefaultOpen: true,
      supportsContextClose: true,
    }));

    act(() => {
      overlay.result.current.closeSidebarContextual();
    });

    expect(overlay.result.current.sidebarOpen).toBe(false);

    const push = renderHook(() => useSidebar({
      hasActiveSidebar: true,
      sidebarMode: 'push',
      sidebarDefaultOpen: true,
      supportsContextClose: false,
    }));

    act(() => {
      push.result.current.closeSidebarContextual();
    });

    expect(push.result.current.sidebarOpen).toBe(true);
  });
});
