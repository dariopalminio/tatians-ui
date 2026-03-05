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
import { SidebarPush } from './modes/SidebarPush';
import { SidebarOverlay } from './modes/SidebarOverlay';
import { SidebarIcon } from './modes/SidebarIcon';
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
    collapsed,
    onCollapse,
    width,
    collapsedWidth,
    'aria-label': ariaLabel = 'Main navigation',
    className = '',
    testId,
    enableFloatingMode = true,
    hoverOpenDelay = 150,
    hoverCloseDelay = 300,
}: SidebarProps) {
    const {
        breakpoint,
        setSiderCollapsed,
        siderCollapsed: contextCollapsed,
        hasSider,
        sidebarMode,
        sidebarOpen,
        isVisuallyOpen: contextIsVisuallyOpen,
        closeSidebar,
        closeSidebarContextual,
        sidebarExpanded,
        setSidebarExpanded,
    } = useLayoutContext();

    const defaultTestId = `ui-sidebar-${sidebarMode}`;

    if (!hasSider || sidebarMode === 'none') {
        return null;
    }

    const isMiniMode = sidebarMode === 'icon';
    const isMobile = breakpoint === 'mobile';
    const effectiveMode = sidebarMode === 'overlay' || isMobile ? 'overlay' : sidebarMode;
    const resolvedCollapsed = isMiniMode ? false : (collapsed ?? !sidebarOpen);
    const isMiniExpanded = isMiniMode && (sidebarOpen || sidebarExpanded);
    const lastPropCollapsed = useRef(collapsed);
    // Ref used as FocusTrap fallbackFocus (prevents "no tabbable nodes" error)
    const sidebarRef = useRef<HTMLElement>(null);

    // Feature 019 - FR-007: Floating hover mode restricted to icon mode only
    // enableActualFloating MUST be false when effectiveMode is overlay
    const enableActualFloating = enableFloatingMode && effectiveMode === 'icon';
    const { isFloating, isDesktop, handleMouseEnter, handleMouseLeave, closeFloating } = useSidebarFloating({
        collapsed: resolvedCollapsed,
        enableFloatingMode: enableActualFloating,
        sidebarMode: effectiveMode,
        hoverOpenDelay,
        hoverCloseDelay,
    });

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

    // Mini mode expansion (hover/focus) state sync
    useEffect(() => {
        if (isMiniMode) {
            setSidebarExpanded(isMiniExpanded);
        }
    }, [isMiniExpanded, isMiniMode, setSidebarExpanded]);

    // Sync prop to context when prop changes
    useEffect(() => {
        if (resolvedCollapsed !== lastPropCollapsed.current) {
            lastPropCollapsed.current = resolvedCollapsed;
            setSiderCollapsed(resolvedCollapsed);
        }
    }, [resolvedCollapsed, setSiderCollapsed]);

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

    const isOpen = isMiniMode ? sidebarOpen : !resolvedCollapsed;

    // Visual open state: sidebar should appear open (either click-opened or hover-floating)
    // Mini mode is always "open" at compact width — expansion is handled via --expanded class
    const isVisuallyOpen = isMiniMode
        ? false  // mini never uses --open/--closed; always shows at compact width
        : (isOpen || (effectiveMode === 'overlay' && isFloating));

    const setCollapsed = (next: boolean) => {
        if (onCollapse) {
            onCollapse(next);
        } else {
            setSiderCollapsed(next);
        }
    };

    // T027: Handle close/toggle button clicks
    const handleClose = () => {
        // Always reset hover-floating state immediately (in case sidebar was hover-opened)
        closeFloating();
        if (onCollapse) {
            onCollapse(true);
        } else {
            closeSidebar();
        }
    };

    const handleBackdropClick = () => {
        closeFloating();
        closeSidebarContextual();
    };

    // Feature 019 - FR-004: Escape closes sidebar when isVisuallyOpen (not just isOpen)
    // This ensures consistent close behavior for both explicit open and temporary expansion
    const handleEscapeKey = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape' && contextIsVisuallyOpen) {
            closeFloating();
            closeSidebarContextual();
        }
    };

    const isCoarsePointer = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

    const renderModeContent = (content: ReactNode) => {
        if (sidebarMode === 'overlay') {
            return <SidebarOverlay>{content}</SidebarOverlay>;
        }

        if (sidebarMode === 'icon') {
            return <SidebarIcon>{content}</SidebarIcon>;
        }

        return <SidebarPush>{content}</SidebarPush>;
    };

    // Handle clicks inside sidebar
    const handleSidebarClick = (e: React.MouseEvent) => {
        if (isMiniMode && isCoarsePointer && !sidebarOpen) {
            setSidebarExpanded(true);
            setCollapsed(false);
            return;
        }

        if ((isFloating || effectiveMode === 'overlay') && e.target !== e.currentTarget) {
            const target = e.target as HTMLElement;
            const isNavigationClick = target.closest('a, button:not(.ui-sidebar__header button)');

            if (isNavigationClick) {
                setCollapsed(true);
            }
        }
    };

    const sidebarClasses = [
        'ui-sidebar',
        `ui-sidebar--${effectiveMode}`,
        // Mini mode never uses --open/--closed; its compact/expanded states are handled by --expanded and CSS :hover
        !isMiniMode && isVisuallyOpen && 'ui-sidebar--open',
        !isMiniMode && !isVisuallyOpen && 'ui-sidebar--closed',
        isMiniExpanded && 'ui-sidebar--expanded',
        // --collapsed only for push (not icon/overlay): hidden off-screen when closed
        !isMiniMode && resolvedCollapsed && !isMobile && effectiveMode !== 'overlay' && 'ui-sidebar--collapsed',
        // --overlay only when effectiveMode is actually overlay (not leaked from push hover)
        effectiveMode === 'overlay' && 'ui-sidebar--overlay',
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
                appearance="transparent"
                onClick={handleClose}
                aria-label="Close sidebar"
                testId="sidebar-close-btn"
            >
                <CloseIcon />
            </Button>
        </div>
    ) : null;

    // Feature 019 - FR-006: Backdrop ONLY for explicit open (sidebarOpen), NOT for hover temporary (isFloating)
    const showFloatingBackdrop = effectiveMode === 'overlay' && sidebarOpen;

    // Desktop mode: regular sidebar (with optional floating backdrop)
    if (!isMobile) {
        return (
            <>
                {/* Floating trigger area - only visible when sidebar is fully closed (not during hover-open) */}
                {!isVisuallyOpen && isDesktop && enableActualFloating && (
                    <div
                        className="ui-sidebar__floating-detector"
                        onMouseEnter={(e) => {
                            handleMouseEnter();
                            if (isMiniMode) {
                                setSidebarExpanded(true);
                            }
                        }}
                        onMouseLeave={(e) => {
                            handleMouseLeave();
                            if (isMiniMode) {
                                setSidebarExpanded(false);
                            }
                        }}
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

                {/* Overlay mode backdrop */}
                {showFloatingBackdrop && (
                    <div
                        className="ui-sidebar__backdrop"
                        onClick={handleBackdropClick}
                        aria-hidden="true"
                        data-testid="ui-sidebar-backdrop"
                    />
                )}

                {effectiveMode === 'overlay' && isOpen ? (
                <FocusTrap
                    active={true}
                    focusTrapOptions={{
                        escapeDeactivates: true,
                        clickOutsideDeactivates: true,
                        allowOutsideClick: true,
                        fallbackFocus: () => sidebarRef.current as HTMLElement,
                    }}
                >
                <aside
                    ref={sidebarRef}
                    tabIndex={-1}
                    className={sidebarClasses}
                    style={customStyles}
                    aria-label={ariaLabel}
                    data-testid={testId || defaultTestId}
                    role="dialog"
                    aria-modal="true"
                    onKeyDown={handleEscapeKey}
                    onFocus={(isMiniMode ? () => setSidebarExpanded(true) : undefined)}
                    onBlur={(isMiniMode ? (event) => {
                        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                            setSidebarExpanded(false);
                        }
                    } : undefined)}
                    onMouseEnter={(resolvedCollapsed && enableActualFloating && isDesktop) ? () => {
                        handleMouseEnter();
                        if (isMiniMode) setSidebarExpanded(true);
                    } : undefined}
                    onMouseLeave={(resolvedCollapsed && enableActualFloating && isDesktop) ? () => {
                        handleMouseLeave();
                        if (isMiniMode) setSidebarExpanded(false);
                    } : undefined}
                    onClick={handleSidebarClick}
                >
                    <div className="ui-sidebar__content">
                        {closeButton}
                        <div className="ui-sidebar__body">
                            {renderModeContent(children)}
                        </div>
                    </div>
                </aside>
                </FocusTrap>
                ) : (
                <aside
                    className={sidebarClasses}
                    style={customStyles}
                    aria-label={ariaLabel}
                    data-testid={testId || defaultTestId}
                    onKeyDown={handleEscapeKey}
                    onFocus={(isMiniMode ? () => setSidebarExpanded(true) : undefined)}
                    onBlur={(isMiniMode ? (event) => {
                        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                            setSidebarExpanded(false);
                        }
                    } : undefined)}
                    onMouseEnter={(resolvedCollapsed && enableActualFloating && isDesktop) ? () => {
                        handleMouseEnter();
                        if (isMiniMode) setSidebarExpanded(true);
                    } : undefined}
                    onMouseLeave={(resolvedCollapsed && enableActualFloating && isDesktop) ? () => {
                        handleMouseLeave();
                        if (isMiniMode) setSidebarExpanded(false);
                    } : undefined}
                    onClick={handleSidebarClick}
                >
                    <div className="ui-sidebar__content">
                        {closeButton}
                        <div className="ui-sidebar__body">
                            {renderModeContent(children)}
                        </div>
                    </div>
                </aside>
                )}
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
                    data-testid="ui-sidebar-backdrop"
                />
            )}

            {/* Drawer - FocusTrap with active prop to avoid conditional hooks */}
            <FocusTrap
                active={isOpen}
                focusTrapOptions={{
                    escapeDeactivates: true,
                    clickOutsideDeactivates: true,
                    allowOutsideClick: true,
                    fallbackFocus: () => sidebarRef.current as HTMLElement,
                }}
            >
                <aside
                    ref={sidebarRef}
                    tabIndex={-1}
                    className={sidebarClasses}
                    style={customStyles}
                    aria-label={ariaLabel}
                    data-testid={testId || defaultTestId}
                    role="dialog"
                    aria-modal="true"
                    onKeyDown={handleEscapeKey}
                    onFocus={(isMiniMode ? () => setSidebarExpanded(true) : undefined)}
                    onBlur={(isMiniMode ? (event) => {
                        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                            setSidebarExpanded(false);
                        }
                    } : undefined)}
                >
                    <div className="ui-sidebar__content">
                        {closeButton}
                        <div className="ui-sidebar__body">
                            {renderModeContent(children)}
                        </div>
                    </div>
                </aside>
            </FocusTrap>
        </>
    );
}
