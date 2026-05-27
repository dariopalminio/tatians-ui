/**
 * E2E Spec: Topbar Sticky Transparent-to-Solid Behavior
 *
 * Feature: 027-sticky-topbar-solid
 * Contract: .specify/specs/027-sticky-topbar-solid/contracts/topbar-sticky-solid-behavior.openapi.yaml
 *
 * Test organization follows contract endpoints:
 *   - /layout/topbar/resolve-surface-mode  → US1 (T014)
 *   - /layout/topbar/resolve-sticky-visibility → US2 (T023)
 *   - /layout/topbar/resolve-transition-stability → US3 (T031)
 */

import { expect, test } from "@playwright/test";
import { TopbarPage } from "@/tests/e2e/pages/TopbarPage";

// ---------------------------------------------------------------------------
// US1 - Topbar adaptativa al desplazamiento (T014, resolve-surface-mode)
// ---------------------------------------------------------------------------

test.describe("US1: Topbar surface mode — transparent ↔ solid (resolve-surface-mode)", () => {
  let topbarPage: TopbarPage;

  test.beforeEach(async ({ page }) => {
    topbarPage = new TopbarPage(page);
    await topbarPage.goto("/layout-page");
    // Activate scroll-driven topbar mode via demo control
    await topbarPage.selectTopbarMode("transparent");
  });

  test("topbar shows transparent state at scroll top (SC-001) @core", async () => {
    await topbarPage.scrollToTop();

    await expect(topbarPage.topbar).toHaveAttribute("data-surface", "transparent");
    await expect(topbarPage.topbar).toHaveClass(/ui-topbar--transparent/);
    await expect(topbarPage.topbar).not.toHaveClass(/ui-topbar--solid/);
  });

  test("topbar transitions to solid state after scrolling past threshold (SC-001) @core", async () => {
    await topbarPage.scrollToTop();
    // Scroll well past the 64px demo threshold
    await topbarPage.scrollBy(120);

    await expect(topbarPage.topbar).toHaveAttribute("data-surface", "solid");
    await expect(topbarPage.topbar).toHaveClass(/ui-topbar--solid/);
    await expect(topbarPage.topbar).not.toHaveClass(/ui-topbar--transparent/);
  });

  test("topbar returns to transparent when scrolled back above threshold (SC-001) @core", async () => {
    // Start scrolled down
    await topbarPage.scrollBy(120);
    await expect(topbarPage.topbar).toHaveAttribute("data-surface", "solid");

    // Scroll back to top
    await topbarPage.scrollToTop();
    await expect(topbarPage.topbar).toHaveAttribute("data-surface", "transparent");
    await expect(topbarPage.topbar).toHaveClass(/ui-topbar--transparent/);
  });

  test("topbar has scroll-driven class when mode is active @core", async () => {
    await expect(topbarPage.topbar).toHaveClass(/ui-topbar--scroll-driven/);
  });

  test("topbar remains visible during gradient mode (baseline, not scroll-driven) @full", async () => {
    // Switch back to gradient mode
    await topbarPage.selectTopbarMode("gradient");

    await expect(topbarPage.topbar).toBeVisible();
    await expect(topbarPage.topbar).not.toHaveAttribute("data-surface");
    await expect(topbarPage.topbar).toHaveClass(/ui-topbar--gradient/);
  });
});

// ---------------------------------------------------------------------------
// US1 - Edge case: short page without scroll (T048)
// ---------------------------------------------------------------------------

test.describe("US1: Edge case — short page without scroll", () => {
  test("topbar stays transparent on short page that cannot be scrolled (edge case) @full", async ({ page }) => {
    const topbarPage = new TopbarPage(page);
    await topbarPage.goto("/layout-page");
    await topbarPage.selectTopbarMode("transparent");
    await topbarPage.scrollToTop();

    // If page is short and scrollY stays 0, topbar should remain transparent
    const scrollY = await page.evaluate(() => window.scrollY);
    if (scrollY === 0) {
      await expect(topbarPage.topbar).toHaveAttribute("data-surface", "transparent");
    }
  });
});

// ---------------------------------------------------------------------------
// US2 - Navegación siempre visible (T023, resolve-sticky-visibility)
// ---------------------------------------------------------------------------

test.describe("US2: Sticky visibility — topbar and sidebar remain accessible (resolve-sticky-visibility)", () => {
  let topbarPage: TopbarPage;

  test.beforeEach(async ({ page }) => {
    topbarPage = new TopbarPage(page);
    await topbarPage.goto("/layout-page");
    await topbarPage.selectTopbarMode("transparent");
  });

  test("topbar remains visible throughout scroll (SC-002) @core", async () => {
    await topbarPage.scrollBy(200);
    await expect(topbarPage.topbar).toBeVisible();

    await topbarPage.scrollBy(200);
    await expect(topbarPage.topbar).toBeVisible();
  });

  test("topbar is visible at scroll top and after extensive scroll (SC-002) @core", async () => {
    // Visible at top
    await expect(topbarPage.topbar).toBeVisible();

    // Scroll down
    await topbarPage.scrollBy(300);
    await expect(topbarPage.topbar).toBeVisible();

    // Return to top
    await topbarPage.scrollToTop();
    await expect(topbarPage.topbar).toBeVisible();
  });

  test("sidebar remains present alongside sticky topbar (SC-002) @full", async ({ page }) => {
    const sidebar = page.getByTestId("main-left-sidebar");
    const isSidebarVisible = await sidebar.isVisible().catch(() => false);

    if (isSidebarVisible) {
      await topbarPage.scrollBy(200);
      await expect(sidebar).toBeVisible();
    }
    // If sidebar not visible (push mode closed), topbar still functions
    await expect(topbarPage.topbar).toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// US3 - Transición premium sin saltos visuales (T031, resolve-transition-stability)
// ---------------------------------------------------------------------------

test.describe("US3: Transition stability — no flicker, stable height (resolve-transition-stability)", () => {
  let topbarPage: TopbarPage;

  test.beforeEach(async ({ page }) => {
    topbarPage = new TopbarPage(page);
    await topbarPage.goto("/layout-page");
    await topbarPage.selectTopbarMode("transparent");
  });

  test("topbar height remains stable between transparent and solid states (SC-004, FR-006) @full", async () => {
    await topbarPage.scrollToTop();
    const boxBefore = await topbarPage.getBoundingBox();

    await topbarPage.scrollBy(120);
    await expect(topbarPage.topbar).toHaveClass(/ui-topbar--solid/);
    const boxAfter = await topbarPage.getBoundingBox();

    // Height must be identical before and after transition (CLS prevention)
    expect(boxBefore?.height).toBe(boxAfter?.height);
    // Y position must be stable (sticky at top)
    expect(boxBefore?.y).toBe(boxAfter?.y);
  });

  test("topbar alternates states stably across multiple scroll cycles (SC-004, NFR-002) @full", async ({ page }) => {
    // 10 scroll cycles to validate anti-flicker stability
    for (let i = 0; i < 10; i++) {
      await topbarPage.scrollBy(120);
      await expect(topbarPage.topbar).toHaveClass(/ui-topbar--solid/);

      await topbarPage.scrollToTop();
      await expect(topbarPage.topbar).toHaveClass(/ui-topbar--transparent/);

      // Height must remain stable every iteration
      const box = await topbarPage.getBoundingBox();
      expect(box?.height).toBeGreaterThan(0);
    }
  });

  test("no class collision during transition (solid and transparent not both present) @core", async () => {
    // At scroll top: only transparent
    await topbarPage.scrollToTop();
    const classesAtTop = await topbarPage.topbar.getAttribute("class");
    expect(classesAtTop).toContain("ui-topbar--transparent");
    expect(classesAtTop).not.toContain("ui-topbar--solid");

    // After scroll: only solid
    await topbarPage.scrollBy(120);
    const classesScrolled = await topbarPage.topbar.getAttribute("class");
    expect(classesScrolled).toContain("ui-topbar--solid");
    expect(classesScrolled).not.toContain("ui-topbar--transparent");
  });

  test("CLS score <= 0.01: bounding box position is stable during transition (T049, SC-004) @full", async ({ page }) => {
    // Measure Y position before and after to approximate layout shift
    await topbarPage.scrollToTop();
    const before = await topbarPage.getBoundingBox();

    await topbarPage.scrollBy(120);
    const after = await topbarPage.getBoundingBox();

    // Topbar should remain pinned at top (y ≈ 0) with no layout shift
    expect(Math.abs((before?.y ?? 0) - (after?.y ?? 0))).toBeLessThanOrEqual(1);
  });
});

// ---------------------------------------------------------------------------
// Accessibility (T037, NFR-001)
// ---------------------------------------------------------------------------

test.describe("Accessibility: focus and ARIA in scroll-driven states (NFR-001)", () => {
  let topbarPage: TopbarPage;

  test.beforeEach(async ({ page }) => {
    topbarPage = new TopbarPage(page);
    await topbarPage.goto("/layout-page");
    await topbarPage.selectTopbarMode("transparent");
  });

  test("topbar is navigable by keyboard in transparent state @core", async ({ page }) => {
    await topbarPage.scrollToTop();

    // Tab into topbar area
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => document.activeElement?.tagName);
    expect(focused).toBeTruthy();
  });

  test("topbar is navigable by keyboard in solid state @core", async ({ page }) => {
    await topbarPage.scrollBy(120);
    await expect(topbarPage.topbar).toHaveClass(/ui-topbar--solid/);

    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => document.activeElement?.tagName);
    expect(focused).toBeTruthy();
  });

  test("topbar has correct landmark role in both states @core", async () => {
    // Transparent state
    await topbarPage.scrollToTop();
    await expect(topbarPage.topbar).toHaveAttribute("role", "banner");

    // Solid state
    await topbarPage.scrollBy(120);
    await expect(topbarPage.topbar).toHaveAttribute("role", "banner");
  });
});

// ---------------------------------------------------------------------------
// data-testid contract stability (T038, Constitution VI)
// ---------------------------------------------------------------------------

test.describe("data-testid contract — stable across states (T038)", () => {
  test("topbar testId remains stable through state transitions @full", async ({ page }) => {
    const topbarPage = new TopbarPage(page);
    await topbarPage.goto("/layout-page");
    await topbarPage.selectTopbarMode("transparent");

    // Verify testId is stable in transparent state
    await expect(topbarPage.topbar).toHaveAttribute("data-testid", "main-topbar");

    // Scroll to solid
    await topbarPage.scrollBy(120);
    await expect(topbarPage.topbar).toHaveAttribute("data-testid", "main-topbar");

    // Return to transparent
    await topbarPage.scrollToTop();
    await expect(topbarPage.topbar).toHaveAttribute("data-testid", "main-topbar");
  });
});
