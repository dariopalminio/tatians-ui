import { test, expect } from "@playwright/test";
import { LayoutPage } from "../../pages/LayoutPage";

test.describe("Sidebar Floating Mode - Feature 008", () => {
  let layout: LayoutPage;

  test.beforeEach(async ({ page }) => {
    layout = new LayoutPage(page);
    await layout.goto();
    await layout.waitForLayoutReady();

    // Ensure desktop viewport for floating mode
    await layout.setViewportSize(1920, 1080);
    // Wait for breakpoint detection + transition guard (300ms) to settle
    await page.waitForTimeout(500);
  });

  // ---------------------------------------------------------------------------
  // Floating Mode Control
  // ---------------------------------------------------------------------------

  test.describe("Floating Mode Control", () => {
    test("floating mode checkbox is visible and checked by default", async () => {
      await expect(layout.floatingModeCheckbox).toBeVisible();
      await expect(layout.floatingModeCheckbox).toBeEnabled();
      expect(await layout.floatingModeCheckbox.isChecked()).toBe(true);
    });

    test("toggling floating mode checkbox changes state", async ({ page }) => {
      await layout.toggleFloatingMode();
      await page.waitForTimeout(100);
      expect(await layout.floatingModeCheckbox.isChecked()).toBe(false);

      await layout.toggleFloatingMode();
      await page.waitForTimeout(100);
      expect(await layout.floatingModeCheckbox.isChecked()).toBe(true);
    });
  });

  // ---------------------------------------------------------------------------
  // Hover to Expand
  // ---------------------------------------------------------------------------

  test.describe("Hover to Expand", () => {
    test("hovering 'Open sidebar' button activates floating mode", async ({ page }) => {
      // Sidebar starts collapsed
      expect(await layout.isSidebarCollapsed()).toBe(true);

      // "Open sidebar" button should be visible in topbar when collapsed
      await expect(layout.sidebarOpenButton).toBeVisible();

      // Hover the button (triggers handleMouseEnter → floating mode)
      await layout.hoverFloatingDetector();

      // Sidebar should become floating
      expect(await layout.isSidebarFloating()).toBe(true);
      await expect(layout.sidebar).toBeVisible();

      // Floating indicator should appear in topbar
      await expect(layout.floatingIndicator).toBeVisible({ timeout: 3000 });
    });

    test("leaving hover collapses sidebar back", async ({ page }) => {
      // Hover to activate floating
      await layout.hoverFloatingDetector();
      expect(await layout.isSidebarFloating()).toBe(true);

      // Move mouse away to content
      await layout.unhoverSidebar();
      // Wait for hoverCloseDelay (300ms) + buffer
      await page.waitForTimeout(600);

      // Should no longer be floating
      expect(await layout.isSidebarFloating()).toBe(false);
      await expect(layout.floatingIndicator).not.toBeVisible();
    });

    test("hovering when floating mode disabled does not expand", async ({ page }) => {
      // Disable floating mode via checkbox
      await layout.toggleFloatingMode();
      await page.waitForTimeout(200);

      // "Open sidebar" button should still be visible (it always shows when collapsed)
      await expect(layout.sidebarOpenButton).toBeVisible();

      // Hover the button
      await layout.sidebarOpenButton.hover();
      await page.waitForTimeout(400);

      // Sidebar should NOT become floating
      expect(await layout.isSidebarFloating()).toBe(false);
    });
  });

  // ---------------------------------------------------------------------------
  // Visual Feedback
  // ---------------------------------------------------------------------------

  test.describe("Visual Feedback", () => {
    test("floating indicator appears in topbar when floating is active", async ({ page }) => {
      await layout.hoverFloatingDetector();

      await expect(layout.floatingIndicator).toBeVisible({ timeout: 3000 });
    });

    test("floating status row is shown in state display", async () => {
      await expect(layout.floatingStatusText).toBeVisible();
    });
  });

  // ---------------------------------------------------------------------------
  // Floating vs Regular Toggle
  // ---------------------------------------------------------------------------

  test.describe("Floating vs Regular Toggle", () => {
    test("clicking 'Open sidebar' permanently expands (not floating)", async () => {
      await layout.openSidebar();

      expect(await layout.isSidebarCollapsed()).toBe(false);
      expect(await layout.isSidebarFloating()).toBe(false);
      await expect(layout.floatingIndicator).not.toBeVisible();
    });

    test("hovering an already-expanded sidebar does not trigger floating", async ({ page }) => {
      await layout.openSidebar();

      await layout.hoverSidebar();
      await page.waitForTimeout(400);

      expect(await layout.isSidebarFloating()).toBe(false);
      await expect(layout.floatingIndicator).not.toBeVisible();
    });
  });

  // ---------------------------------------------------------------------------
  // Responsive
  // ---------------------------------------------------------------------------

  test.describe("Floating Mode on Different Screen Sizes", () => {
    test("'Open sidebar' button visible on desktop when collapsed", async () => {
      await layout.setViewportSize(1920, 1080);
      await expect(layout.sidebarOpenButton).toBeVisible();
    });

    test("mobile uses drawer mode instead of floating", async ({ page }) => {
      await layout.setViewportSize(375, 667);
      await page.waitForTimeout(500);

      // "Open sidebar" button should NOT appear on mobile
      await expect(layout.sidebarOpenButton).not.toBeVisible();

      // Hamburger menu should appear instead
      await expect(layout.sidebarMobileToggle).toBeVisible();
    });
  });
});