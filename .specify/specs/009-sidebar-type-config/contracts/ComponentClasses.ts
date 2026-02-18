/**
 * CSS Class Contracts: 009-sidebar-type-config
 *
 * Documents the CSS classes relevant to this feature.
 * No NEW CSS classes are needed — the feature reuses existing floating mode classes.
 */

// ─── Existing Classes (REUSED, not created) ──────────────────

/**
 * CSS classes that are REUSED by this feature for floating pinned mode.
 * These already exist from spec 008-sidebar-hybrid-mode.
 *
 * When openType is 'float' and sidebar is opened by click:
 * - The sidebar gets `.ui-sidebar--floating` class (same as hover floating)
 * - The backdrop `.ui-sidebar__floating-backdrop` is shown (same as hover floating)
 * - Visual appearance is IDENTICAL to hover floating mode
 *
 * No new CSS classes are needed:
 * - `.ui-sidebar--floating` → position: fixed, z-index, box-shadow
 * - `.ui-sidebar__floating-backdrop` → transparent full-screen overlay
 * - `.ui-sidebar--collapsed` → base collapsed state (width: 0, translateX: -100%)
 */

// ─── Possible New Data Attributes ────────────────────────────

/**
 * Optional: data attribute to distinguish hover-float vs click-float in CSS/tests.
 * This is NOT required for visual rendering (both look identical),
 * but may be useful for testing or future CSS differentiation.
 *
 * Example:
 *   <aside data-float-source="hover" class="ui-sidebar ui-sidebar--floating">
 *   <aside data-float-source="click" class="ui-sidebar ui-sidebar--floating">
 *
 * Decision: Implement only if tests need to distinguish the source.
 * The visual appearance MUST remain identical in both cases.
 */
export type SidebarFloatSource = 'hover' | 'click';
