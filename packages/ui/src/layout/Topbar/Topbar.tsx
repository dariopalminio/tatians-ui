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

  /** Background style variant (default keeps neutral surface background) */
  background?: 'default' | 'gradient';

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
  background = 'default',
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

  const defaultTestId = `generated-ui-topbar-layout`;

  const isMobile = breakpoint === 'mobile';
  const showHamburger = hasSider && isMobile;
  // Feature 019 - FR-003: Show open button when sidebar is NOT visually present
  // Hide button when isVisuallyOpen (either sidebarOpen OR temporary expanded in icon mode)
  const showOpenButton = hasSider && !isMobile && sidebarMode !== 'none' && !isVisuallyOpen;

  const handleHamburgerClick = () => {
    toggleSidebar();
  };

  const handleOpenSidebar = () => {
    openSidebar();
  };

  const classes = [
    'ui-topbar',
    sticky && 'ui-topbar--sticky',
    background === 'gradient' && 'ui-topbar--gradient',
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
