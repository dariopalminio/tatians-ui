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

    test("leaving hover collapses sidebar back", async () => {
      // Hover to activate floating
      await layout.hoverFloatingDetector();
      expect(await layout.isSidebarFloating()).toBe(true);

      // Move mouse away to content
      await layout.unhoverSidebar();

      // Poll until floating mode deactivates (hoverCloseDelay ~300ms)
      await expect(async () => {
        expect(await layout.isSidebarFloating()).toBe(false);
      }).toPass({ timeout: 3000 });
      await expect(layout.floatingIndicator).not.toBeVisible();
    });

    test("floating backdrop is visible when floating is active", async () => {
      await layout.hoverFloatingDetector();
      expect(await layout.isSidebarFloating()).toBe(true);

      await expect(layout.floatingBackdrop).toBeVisible();
    });

    test("clicking backdrop closes floating sidebar", async () => {
      await layout.hoverFloatingDetector();
      expect(await layout.isSidebarFloating()).toBe(true);

      await layout.floatingBackdrop.click({ force: true });

      await expect(async () => {
        expect(await layout.isSidebarFloating()).toBe(false);
      }).toPass({ timeout: 3000 });
    });

    test("Escape key exits floating mode (converts to persistent expansion)", async ({ page }) => {
      await layout.hoverFloatingDetector();
      expect(await layout.isSidebarFloating()).toBe(true);

      // Focus a nav link inside the sidebar so onKeyDown bubbles to <aside>
      await layout.layoutNavLink.focus();
      await page.keyboard.press("Escape");

      // Escape in floating hover mode converts to persistent expansion
      await expect(async () => {
        expect(await layout.isSidebarFloating()).toBe(false);
      }).toPass({ timeout: 3000 });
      // Sidebar should now be persistently expanded (not collapsed)
      expect(await layout.isSidebarCollapsed()).toBe(false);
    });

    test("nav link click auto-closes floating sidebar", async ({ page }) => {
      await layout.hoverFloatingDetector();
      expect(await layout.isSidebarFloating()).toBe(true);

      await layout.themeNavLink.click();
      // Move mouse away so hover doesn't re-trigger floating
      await page.mouse.move(900, 400);

      await expect(async () => {
        expect(await layout.isSidebarCollapsed()).toBe(true);
      }).toPass({ timeout: 3000 });
    });

    test("floating sidebar maintains aria-label accessibility", async () => {
      await layout.hoverFloatingDetector();
      expect(await layout.isSidebarFloating()).toBe(true);

      await expect(layout.sidebar).toHaveAttribute("aria-label", "Demo navigation");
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

  // ---------------------------------------------------------------------------
  // Feature 009: Open Type Float
  // ---------------------------------------------------------------------------

  test.describe("Open Type: Float - Feature 009", () => {
    test("enabling float open type and clicking Open sidebar shows floating-pinned", async ({ page }) => {
      // Enable "Open as Float" checkbox
      await layout.openTypeCheckbox.click();
      await page.waitForTimeout(200);

      // Click "Open sidebar" button — should open as floating-pinned
      await layout.sidebarOpenButton.click();
      await page.waitForTimeout(400);

      // Sidebar should have floating-pinned class
      const classList = await layout.sidebar.getAttribute("class") ?? "";
      expect(classList).toContain("ui-sidebar--floating-pinned");

      // Pinned indicator should appear in topbar
      await expect(layout.floatingPinnedIndicator).toBeVisible();
    });

    test("float open type: backdrop shows pinned variant", async ({ page }) => {
      await layout.openTypeCheckbox.click();
      await page.waitForTimeout(200);

      await layout.sidebarOpenButton.click();
      await page.waitForTimeout(400);

      // Backdrop should be visible with pinned variant
      const backdrop = page.locator('.ui-sidebar__floating-backdrop--pinned');
      await expect(backdrop).toBeVisible();
    });
  });
});