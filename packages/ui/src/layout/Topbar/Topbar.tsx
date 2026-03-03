/**
 * Topbar Component
 * 
 * Header bar with optional sticky positioning.
 * Automatically shows hamburger menu button on mobile when sidebar is present.
 * 
 * Feature: 007-layout-system
 */

"use client";

import type { ReactNode } from 'react';
import { useLayoutContext } from '../AppLayout/useLayoutContext';
import { Button } from '../../components/Button';
import { MenuBarIcon } from '../../components/icons';
import './Topbar.css';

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
 * Topbar - Header bar component
 */
export function Topbar({
  children,
  sticky = false,
  height,
  className = '',
  testId,
}: TopbarProps) {
  const {
    hasSider,
    breakpoint,
    sidebarOpen,
    sidebarMode,
    toggleSidebar,
    openSidebar,
  } = useLayoutContext();

  const defaultTestId = `generated-ui-topbar-layout`;

  const isMobile = breakpoint === 'mobile';
  const showHamburger = hasSider && isMobile;
  // Show open button when sidebar can be explicitly opened:
  // - persistent: sidebar collapses to 0 width when closed, button needed to reopen
  // - floating: sidebar hides off-screen when closed, button needed to open it
  // - mini: compact icon rail; button pins it to full-width expanded state
  // - none: no sidebar, no button
  const showOpenButton = hasSider && !isMobile && sidebarMode !== 'none' && !sidebarOpen;

  const handleHamburgerClick = () => {
    toggleSidebar();
  };

  const handleOpenSidebar = () => {
    openSidebar();
  };

  const classes = [
    'ui-topbar',
    sticky && 'ui-topbar--sticky',
    className,
  ].filter(Boolean).join(' ');

  const customStyles = {} as React.CSSProperties & {
    '--topbar-height'?: string;
  };
  if (height) {
    customStyles['--topbar-height'] = typeof height === 'number' ? `${height}px` : height;
  }

  return (
    <header className={classes} style={customStyles} data-testid={testId || defaultTestId}>
      <div className="ui-topbar__content">
        {showHamburger && (
          <Button
            color="default"
            size="sm"
            isIconOnly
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
            onClick={handleOpenSidebar}
            aria-label="Open sidebar"
            className="ui-topbar__open-sidebar"
            testId="sidebar-open-btn"
          >
            <MenuBarIcon />
          </Button>
        )}

        {children}
      </div>
    </header>
  );
}
