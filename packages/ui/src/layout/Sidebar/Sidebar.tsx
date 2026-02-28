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
import type { SidebarOpenType } from '../AppLayout/LayoutContext';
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

    /**
     * How the sidebar opens when clicking "Open sidebar" (Feature 009)
     * - 'push': expands displacing content (default, current behavior)
     * - 'float': opens as floating overlay without displacing content
     * @default 'push'
     */
    openType?: SidebarOpenType;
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
    testId,
    enableFloatingMode = true,
    hoverOpenDelay = 150,
    hoverCloseDelay = 300,
    openType = 'push',
}: SidebarProps) {
    const defaultTestId = `generated-ui-sidebar-layout`;
    const {
        breakpoint,
        setSiderCollapsed,
        siderCollapsed: contextCollapsed,
        setSidebarFloating,
        setSidebarHoverHandlers,
        setSidebarOpenType,
        sidebarFloatingPinned,
        setSidebarFloatingPinned,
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

    // Feature 009: Propagate openType prop to LayoutContext (T005)
    useEffect(() => {
        setSidebarOpenType(openType ?? 'push');
    }, [openType, setSidebarOpenType]);

    // Feature 009: Validate openType in development (T012)
    useEffect(() => {
        if (process.env.NODE_ENV === 'development') {
            if (openType && openType !== 'push' && openType !== 'float') {
                console.warn(
                    `Sidebar: Invalid openType "${openType}". ` +
                    'Supported values are "push" and "float". Falling back to "push".'
                );
            }
        }
    }, [openType]);

    // Feature 009: Reset floatingPinned when sidebar expands persistently (T011)
    useEffect(() => {
        if (!collapsed && sidebarFloatingPinned) {
            setSidebarFloatingPinned(false);
        }
    }, [collapsed, sidebarFloatingPinned, setSidebarFloatingPinned]);

    // Feature 009: Close sidebar if openType changes dynamically while open (T042)
    const prevOpenType = useRef(openType);
    useEffect(() => {
        if (prevOpenType.current !== openType) {
            // If sidebar is in any open/floating state, collapse it
            if (sidebarFloatingPinned) {
                setSidebarFloatingPinned(false);
                onCollapse?.(true);
            } else if (!collapsed) {
                onCollapse?.(true);
            }
            prevOpenType.current = openType;
        }
    }, [openType, collapsed, sidebarFloatingPinned, setSidebarFloatingPinned, onCollapse]);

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

    const isOpen = !collapsed || sidebarFloatingPinned;

    // T027: Handle close/toggle button clicks (updated for Feature 009: T010)
    const handleClose = () => {
        if (sidebarFloatingPinned) {
            // Feature 009: Close pinned float → collapse directly
            setSidebarFloatingPinned(false);
            onCollapse?.(true);
        } else if (isFloating) {
            // Feature 008: convert hover-float to persistent expanded
            onCollapse?.(false); // false = expanded persistently
        } else {
            // Default: collapse expanded sidebar
            onCollapse?.(true); // true = collapsed/closed
        }
    };

    const handleBackdropClick = () => {
        handleClose();
    };

    const handleEscapeKey = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape' && (isOpen || isFloating)) {
            handleClose();
        }
    };

    // Feature 008: Handle clicks inside floating sidebar (navigation items)
    const handleSidebarClick = (e: React.MouseEvent) => {
        // If floating (hover or pinned) and user clicks a navigation item, collapse immediately
        if ((isFloating || sidebarFloatingPinned) && e.target !== e.currentTarget) {
            // Check if click target is a link or button (navigation item)
            const target = e.target as HTMLElement;
            const isNavigationClick = target.closest('a, button:not(.ui-sidebar__header button)');

            if (isNavigationClick) {
                if (sidebarFloatingPinned) {
                    setSidebarFloatingPinned(false);
                }
                onCollapse?.(true); // Collapse sidebar immediately
            }
        }
    };

    const sidebarClasses = [
        'ui-sidebar',
        collapsed && !isMobile && !sidebarFloatingPinned && 'ui-sidebar--collapsed',
        (isFloating || sidebarFloatingPinned) && 'ui-sidebar--floating',
        sidebarFloatingPinned && 'ui-sidebar--floating-pinned',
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
                testId="sidebar-close-btn"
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
                {collapsed && isDesktop && enableFloatingMode && !sidebarFloatingPinned && (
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
                            tabIndex={-1}
                            data-testid="sidebar-floating-detector"
                        >
                            <MenuBarIcon aria-hidden="true" />
                        </button>
                    </div>
                )}

                {/* Floating mode backdrop - transparent, collapses on click (Feature 008 + 009) */}
                {(isFloating || sidebarFloatingPinned) && (
                    <div
                        className={`ui-sidebar__floating-backdrop${sidebarFloatingPinned ? ' ui-sidebar__floating-backdrop--pinned' : ''}`}
                        onClick={() => {
                            if (sidebarFloatingPinned) {
                                setSidebarFloatingPinned(false);
                            }
                            onCollapse?.(true);
                        }}
                        aria-hidden="true"
                        data-testid={sidebarFloatingPinned ? "sidebar-floating-backdrop-pinned" : "sidebar-floating-backdrop"}
                    />
                )}

                <aside
                    className={sidebarClasses}
                    style={customStyles}
                    aria-label={ariaLabel}
                    data-testid={testId || defaultTestId}
                    onKeyDown={handleEscapeKey}
                    onMouseEnter={(collapsed && enableFloatingMode && isDesktop && !sidebarFloatingPinned) ? handleMouseEnter : undefined}
                    onMouseLeave={(collapsed && enableFloatingMode && isDesktop && !sidebarFloatingPinned) ? handleMouseLeave : undefined}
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
                    data-testid="sidebar-backdrop"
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
                    data-testid={testId || defaultTestId}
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
