/**
 * Sidebar Component
 * 
 * Navigation sidebar with collapse/expand (desktop) and drawer (mobile) modes.
 * Integrates with LayoutContext for state management and responsive behavior.
 * 
 * Feature: 007-layout-system
 * Feature: 008-sidebar-hybrid-mode (floating hover mode)
 */

"use client";

import { useEffect, useRef, type ReactNode } from 'react';
import { FocusTrap } from 'focus-trap-react';
import { useLayoutContext } from '../AppLayout/useLayoutContext';
import { useSidebarFloating } from '../hooks/useSidebarFloating';
import { Button } from '../../components/Button';
import { CloseIcon, MenuBarIcon } from '../../components/icons';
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

    /**
     * Enable floating hover mode (Feature 008)
     * When true, hovering over collapsed sidebar expands it temporarily
     * @default true
     */
    enableFloatingMode?: boolean;

    /**
     * Delay in ms before floating mode activates on hover (Feature 008)
     * @default 150
     */
    hoverOpenDelay?: number;

    /**
     * Delay in ms before floating mode deactivates on mouse leave (Feature 008)
     * @default 300
     */
    hoverCloseDelay?: number;
}

/**
 * Sidebar - Collapsible navigation panel
 */
export function Sidebar({
    children,
    collapsible = false,
    collapsed = true,  // Default to collapsed for floating mode (Feature 008)
    onCollapse,
    width,
    collapsedWidth,
    'aria-label': ariaLabel = 'Main navigation',
    className = '',
    testId = 'sidebar',
    enableFloatingMode = true,
    hoverOpenDelay = 150,
    hoverCloseDelay = 300,
}: SidebarProps) {
    const { 
        breakpoint, 
        setSiderCollapsed, 
        siderCollapsed: contextCollapsed, 
        setSidebarFloating,
        setSidebarHoverHandlers,
    } = useLayoutContext();
    const lastPropCollapsed = useRef(collapsed);

    // Feature 008: Floating hover mode
    const { isFloating, isDesktop, handleMouseEnter, handleMouseLeave } = useSidebarFloating({
        collapsed,
        enableFloatingMode,
        hoverOpenDelay,
        hoverCloseDelay,
    });

    const isMobile = breakpoint === 'mobile';

    // Expose hover handlers to LayoutContext for Topbar button (Feature 008)
    useEffect(() => {
        if (setSidebarHoverHandlers) {
            setSidebarHoverHandlers({
                handleMouseEnter,
                handleMouseLeave,
            });
        }
        
        // Cleanup on unmount
        return () => {
            if (setSidebarHoverHandlers) {
                setSidebarHoverHandlers({});
            }
        };
    }, [handleMouseEnter, handleMouseLeave, setSidebarHoverHandlers]);

    // Debug logging (T061: Enhanced Dev Mode Logging)
    useEffect(() => {
        if (process.env.NODE_ENV === 'development') {
            console.log(
                '[Sidebar] State Update:',
                {
                    collapsed,
                    isFloating,
                    isDesktop,
                    isMobile,
                    breakpoint,
                    enableFloatingMode,
                },
                'Prop `collapsed`:', collapsed,
                'Context `siderCollapsed`:', contextCollapsed
            );
        }
    }, [collapsed, isFloating, isDesktop, isMobile, breakpoint, enableFloatingMode, contextCollapsed]);

    // Sync floating state to context
    useEffect(() => {
        setSidebarFloating(isFloating);
    }, [isFloating, setSidebarFloating]);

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

    // T047: Validate floating mode props (development only)
    useEffect(() => {
        if (process.env.NODE_ENV === 'development') {
            if (hoverOpenDelay < 0) {
                console.warn(
                    `Sidebar: hoverOpenDelay (${hoverOpenDelay}ms) is negative. ` +
                    'This may cause unexpected behavior. Use a value >= 0.'
                );
            }
            if (hoverCloseDelay < 0) {
                console.warn(
                    `Sidebar: hoverCloseDelay (${hoverCloseDelay}ms) is negative. ` +
                    'This may cause unexpected behavior. Use a value >= 0.'
                );
            }
            if (hoverCloseDelay < 100) {
                console.warn(
                    `Sidebar: hoverCloseDelay (${hoverCloseDelay}ms) is very short. ` +
                    'Values < 100ms may cause flickering. Consider using >= 200ms.'
                );
            }
        }
    }, [hoverOpenDelay, hoverCloseDelay]);

    const isOpen = !collapsed;

    // T027: Handle close/toggle button clicks
    const handleClose = () => {
        // If floating mode is active, convert to persistent expanded instead of closing
        if (isFloating) {
            onCollapse?.(false); // false = expanded persistently
        } else {
            onCollapse?.(true); // true = collapsed/closed
        }
    };

    const handleBackdropClick = () => {
        handleClose();
    };

    const handleEscapeKey = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape' && isOpen) {
            handleClose();
        }
    };

    // Feature 008: Handle clicks inside floating sidebar (navigation items)
    const handleSidebarClick = (e: React.MouseEvent) => {
        // If floating and user clicks a navigation item, collapse immediately
        if (isFloating && e.target !== e.currentTarget) {
            // Check if click target is a link or button (navigation item)
            const target = e.target as HTMLElement;
            const isNavigationClick = target.closest('a, button:not(.ui-sidebar__header button)');
            
            if (isNavigationClick) {
                onCollapse?.(true); // Collapse sidebar immediately
            }
        }
    };

    const sidebarClasses = [
        'ui-sidebar',
        collapsed && !isMobile && 'ui-sidebar--collapsed',
        isFloating && 'ui-sidebar--floating',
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

    // Desktop mode: regular sidebar (with optional floating backdrop)
    if (!isMobile) {
        return (
            <>
                {/* Floating trigger area - wider detection zone when collapsed */}
                {collapsed && isDesktop && enableFloatingMode && (
                    <div
                        className="ui-sidebar__floating-detector"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        aria-hidden="true"
                    >
                        <button
                            className="ui-sidebar__floating-trigger"
                            aria-label="Open sidebar"
                            type="button"
                        >
                            <MenuBarIcon aria-hidden="true" />
                        </button>
                    </div>
                )}

                {/* Floating mode backdrop - transparent, collapses on click */}
                {isFloating && (
                    <div
                        className="ui-sidebar__floating-backdrop"
                        onClick={() => onCollapse?.(true)}
                        aria-hidden="true"
                    />
                )}

                <aside
                    className={sidebarClasses}
                    style={customStyles}
                    aria-label={ariaLabel}
                    data-testid={testId}
                    onKeyDown={handleEscapeKey}
                    onMouseEnter={(collapsed && enableFloatingMode && isDesktop) ? handleMouseEnter : undefined}
                    onMouseLeave={(collapsed && enableFloatingMode && isDesktop) ? handleMouseLeave : undefined}
                    onClick={handleSidebarClick}
                >
                    <div className="ui-sidebar__content">
                        {closeButton}
                        <div className="ui-sidebar__body">
                            {children}
                        </div>
                    </div>
                </aside>
            </>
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
