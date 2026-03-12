/**
 * Topbar Component
 *
 * Header bar with optional sticky positioning and transparent-to-solid scroll behavior.
 * Automatically shows hamburger menu button on mobile when sidebar is present.
 *
 * Feature: 007-layout-system
 * Feature: 027-sticky-topbar-solid
 */

"use client";

import type { ReactNode } from 'react';
import { useState, useEffect } from 'react';
import { useLayoutContext } from '../AppLayout/useLayoutContext';
import { Button } from '../../components/Button';
import { MenuBarIcon } from '../../components/icons';
import './Topbar.css';

/** Minimum valid scroll threshold in pixels */
const SCROLL_THRESHOLD_MIN = 0;

/** Maximum valid scroll threshold in pixels */
const SCROLL_THRESHOLD_MAX = 256;

/** Default scroll threshold before topbar becomes solid (px) */
const SCROLL_THRESHOLD_DEFAULT = 16;

/** Default anti-flicker hysteresis buffer near threshold (px) */
const SCROLL_HYSTERESIS_DEFAULT = 4;

export interface TopbarProps {
  /** Children (logo, nav links, search, actions, etc.) */
  children: ReactNode;

  /** Make topbar sticky (position: sticky, default: false) */
  sticky?: boolean;

  /** Override default height (default: 64px) */
  height?: number | string;

  /** Custom CSS class */
  className?: string;

  /** Background style variant (default keeps neutral surface background) */
  background?: 'default' | 'gradient';

  /**
   * Enable transparent-to-solid surface transition on scroll.
   * When true, topbar starts transparent and becomes solid when scrolled past `scrollThreshold`.
   * The `background` gradient variant is suppressed while this mode is active.
   * @default false
   */
  transparentToSolid?: boolean;

  /**
   * Scroll distance in pixels before topbar transitions to solid state.
   * Clamped to the valid range [0, 256]. Values outside the range are normalized
   * to the nearest limit.
   * @default 16
   */
  scrollThreshold?: number;

  /**
   * Anti-flicker hysteresis buffer in pixels applied when transitioning back to transparent.
   * Prevents rapid state toggling when the user scrolls near the threshold boundary.
   * @default 4
   */
  scrollHysteresis?: number;

  /**
   * Ref to the scrollable container element to listen to instead of `window`.
   * Use this when the scroll happens inside a specific element (e.g. the main content area)
   * rather than at the window/document level.
   * When provided, listens to `scrollTop` on the referenced element.
   * @example
   * const scrollRef = useRef<HTMLDivElement>(null);
   * <Topbar transparentToSolid scrollContainerRef={scrollRef}>...</Topbar>
   * <div ref={scrollRef} style={{ overflowY: 'auto' }}>...</div>
   */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;

  /** Test ID (default: 'generated-ui-topbar-layout') */
  testId?: string;
}

/**
 * Topbar - Header bar component.
 *
 * Supports transparent-to-solid surface transition on scroll via `transparentToSolid` prop.
 * Use `scrollThreshold` to customize the pixel offset before the solid state activates.
 * Use `scrollHysteresis` to prevent flickering near the threshold boundary.
 *
 * @example
 * // Basic sticky topbar
 * <Topbar sticky>My App</Topbar>
 *
 * @example
 * // Transparent hero topbar that becomes solid on scroll
 * <Topbar sticky transparentToSolid scrollThreshold={64}>My App</Topbar>
 */
export function Topbar({
  children,
  sticky = false,
  height,
  className = '',
  background = 'default',
  transparentToSolid = false,
  scrollThreshold = SCROLL_THRESHOLD_DEFAULT,
  scrollHysteresis = SCROLL_HYSTERESIS_DEFAULT,
  scrollContainerRef,
  testId,
}: TopbarProps) {
  const {
    hasSider,
    breakpoint,
    sidebarOpen,
    isVisuallyOpen,
    sidebarMode,
    toggleSidebar,
    openSidebar,
  } = useLayoutContext();

  // Clamp threshold to valid range [0, 256] per contract ResolveSurfaceModeRequest
  const clampedThreshold = Math.max(
    SCROLL_THRESHOLD_MIN,
    Math.min(SCROLL_THRESHOLD_MAX, scrollThreshold)
  );

  // Clamp hysteresis to non-negative value
  const clampedHysteresis = Math.max(0, scrollHysteresis);

  // AI: isSolid tracks the current surface state — modify here to add intermediate states
  const [isSolid, setIsSolid] = useState(false);

  // Scroll-driven transparent/solid state with hysteresis anti-flicker.
  // Listens to scrollContainerRef.current when provided, otherwise falls back to window.
  useEffect(() => {
    if (!transparentToSolid) {
      setIsSolid(false);
      return;
    }

    // Resolve the scroll target: custom container or window
    const container = scrollContainerRef?.current ?? null;
    const target: EventTarget = container ?? window;

    const getScrollY = () =>
      container !== null ? container.scrollTop : window.scrollY;

    const handleScroll = () => {
      const scrollY = getScrollY();
      setIsSolid((prev) => {
        // Transition to solid when scrolled past threshold
        if (!prev && scrollY >= clampedThreshold) return true;
        // Return to transparent with hysteresis gap to prevent flickering
        if (prev && scrollY < clampedThreshold - clampedHysteresis) return false;
        return prev;
      });
    };

    // Evaluate current scroll position immediately on mount/ref change
    handleScroll();

    target.addEventListener('scroll', handleScroll, { passive: true } as AddEventListenerOptions);
    return () => target.removeEventListener('scroll', handleScroll);
  }, [transparentToSolid, clampedThreshold, clampedHysteresis, scrollContainerRef]);

  const defaultTestId = `generated-ui-topbar-layout`;

  const isMobile = breakpoint === 'mobile';
  const showHamburger = hasSider && isMobile;
  // Keep icon-mode trigger stable: temporary hover expansion should not hide the topbar open button.
  const showOpenButton =
    hasSider &&
    !isMobile &&
    sidebarMode !== 'none' &&
    sidebarMode !== 'icon' &&
    !isVisuallyOpen;

  const handleHamburgerClick = () => {
    toggleSidebar();
  };

  const handleOpenSidebar = () => {
    openSidebar();
  };

  // AI: Modify class list here to add additional BEM modifiers
  const classes = [
    'ui-topbar',
    sticky && 'ui-topbar--sticky',
    // Gradient variant is suppressed when scroll-driven mode is active
    !transparentToSolid && background === 'gradient' && 'ui-topbar--gradient',
    transparentToSolid && 'ui-topbar--scroll-driven',
    transparentToSolid && !isSolid && 'ui-topbar--transparent',
    transparentToSolid && isSolid && 'ui-topbar--solid',
    className,
  ].filter(Boolean).join(' ');

  const customStyles = {} as React.CSSProperties & {
    '--topbar-height'?: string;
  };
  if (height) {
    customStyles['--topbar-height'] = typeof height === 'number' ? `${height}px` : height;
  }

  return (
    <header
      role="banner"
      className={classes}
      style={customStyles}
      data-testid={testId || defaultTestId}
      data-surface={transparentToSolid ? (isSolid ? 'solid' : 'transparent') : undefined}
    >
      <div className="ui-topbar__content">
        {showHamburger && (
          <Button
            color="default"
            size="sm"
            isIconOnly
            appearance="transparent"
            onClick={handleHamburgerClick}
            aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={sidebarOpen}
            className="ui-topbar__hamburger"
            testId="sidebar-mobile-toggle"
          >
            <MenuBarIcon />
          </Button>
        )}

        {showOpenButton && (
          <Button
            color="default"
            size="sm"
            isIconOnly
            appearance="transparent"
            onClick={handleOpenSidebar}
            aria-label="Open sidebar"
            className="ui-topbar__open-sidebar"
            testId="sidebar-toggle-open"
          >
            <MenuBarIcon />
          </Button>
        )}

        {children}
      </div>
    </header>
  );
}
