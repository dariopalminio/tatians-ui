/**
 * Sidebar Component
 * 
 * Navigation sidebar with collapse/expand (desktop) and drawer (mobile) modes.
 * Integrates with LayoutContext for state management and responsive behavior.
 * 
 * Feature: 007-layout-system
 */

"use client";

import { useEffect, useRef, type ReactNode } from 'react';
import { FocusTrap } from 'focus-trap-react';
import { useLayoutContext } from '../AppLayout/useLayoutContext';
import { Button } from '../../components/Button';
import { CloseIcon } from '../../components/icons';
import './Sidebar.css';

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
 * Sidebar - Collapsible navigation panel
 */
export function Sidebar({
    children,
    collapsible = false,
    collapsed = false,
    onCollapse,
    width,
    collapsedWidth,
    'aria-label': ariaLabel = 'Main navigation',
    className = '',
    testId = 'sidebar',
}: SidebarProps) {
    const { breakpoint, setSiderCollapsed, siderCollapsed: contextCollapsed } = useLayoutContext();
    const lastPropCollapsed = useRef(collapsed);

    // Sync prop to context when prop changes
    useEffect(() => {
        if (collapsed !== lastPropCollapsed.current) {
            lastPropCollapsed.current = collapsed;
            setSiderCollapsed(collapsed);
        }
    }, [collapsed, setSiderCollapsed]);

    // Notify parent when context changes (from Topbar)
    useEffect(() => {
        if (contextCollapsed !== null && contextCollapsed !== lastPropCollapsed.current && onCollapse) {
            onCollapse(contextCollapsed);
        }
    }, [contextCollapsed, onCollapse]);

    // Warn if controlled prop without callback (development only)
    useEffect(() => {
        if (process.env.NODE_ENV === 'development' && collapsed !== undefined && !onCollapse) {
            console.warn(
                'Sidebar: You provided a `collapsed` prop without an `onCollapse` handler. ' +
                'This will make the sidebar read-only.'
            );
        }
    }, [collapsed, onCollapse]);

    const isMobile = breakpoint === 'mobile';
    const isOpen = !collapsed;

    const handleClose = () => {
        onCollapse?.(true); // true = collapsed/closed
    };

    const handleBackdropClick = () => {
        handleClose();
    };

    const handleEscapeKey = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape' && isOpen) {
            handleClose();
        }
    };

    const sidebarClasses = [
        'ui-sidebar',
        collapsed && !isMobile && 'ui-sidebar--collapsed',
        isMobile && 'ui-sidebar--drawer',
        isMobile && isOpen && 'ui-sidebar--open',
        className,
    ].filter(Boolean).join(' ');

    const customStyles = {} as React.CSSProperties & {
        '--sidebar-width'?: string;
        '--sidebar-collapsed-width'?: string;
    };
    if (width) customStyles['--sidebar-width'] = typeof width === 'number' ? `${width}px` : width;
    if (collapsedWidth) customStyles['--sidebar-collapsed-width'] = typeof collapsedWidth === 'number' ? `${collapsedWidth}px` : collapsedWidth;

    // Close button (always in the same position)
    const closeButton = collapsible ? (
        <div className="ui-sidebar__header">
            <Button
                color="default"
                size="sm"
                isIconOnly
                onClick={handleClose}
                aria-label="Close sidebar"
            >
                <CloseIcon />
            </Button>
        </div>
    ) : null;

    // Desktop mode: regular sidebar
    if (!isMobile) {
        return (
            <aside
                className={sidebarClasses}
                style={customStyles}
                aria-label={ariaLabel}
                data-testid={testId}
                onKeyDown={handleEscapeKey}
            >
                <div className="ui-sidebar__content">
                    {closeButton}
                    <div className="ui-sidebar__body">
                        {children}
                    </div>
                </div>
            </aside>
        );
    }

    // Mobile mode: drawer with backdrop and focus trap
    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="ui-sidebar__backdrop"
                    onClick={handleBackdropClick}
                    aria-hidden="true"
                />
            )}

            {/* Drawer - FocusTrap with active prop to avoid conditional hooks */}
            <FocusTrap
                active={isOpen}
                focusTrapOptions={{
                    escapeDeactivates: true,
                    clickOutsideDeactivates: true,
                    allowOutsideClick: true,
                }}
            >
                <aside
                    className={sidebarClasses}
                    style={customStyles}
                    aria-label={ariaLabel}
                    data-testid={testId}
                    role="dialog"
                    aria-modal="true"
                    onKeyDown={handleEscapeKey}
                >
                    <div className="ui-sidebar__content">
                        {closeButton}
                        <div className="ui-sidebar__body">
                            {children}
                        </div>
                    </div>
                </aside>
            </FocusTrap>
        </>
    );
}
