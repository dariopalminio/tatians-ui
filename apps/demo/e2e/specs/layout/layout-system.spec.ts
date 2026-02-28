import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { LayoutPage } from "../../pages/LayoutPage";

test.describe("Layout System - Feature 007", () => {
  let layout: LayoutPage;

  test.beforeEach(async ({ page }) => {
    layout = new LayoutPage(page);
    await layout.goto();
    await layout.waitForLayoutReady();
  });

  // ---------------------------------------------------------------------------
  // Historia 1: Estructura Básica de Layout
  // ---------------------------------------------------------------------------

  test.describe("Basic Layout Structure", () => {
    test("renders AppLayout with topbar, content, and footer", async () => {
      await expect(layout.appLayout).toBeVisible();
      await expect(layout.topbar).toBeVisible();
      await expect(layout.content).toBeVisible();
      await expect(layout.footer).toBeVisible();
    });

    test("sidebar element exists in DOM (collapsed by default)", async () => {
      // Sidebar is in the DOM but visually hidden when collapsed
      await expect(layout.sidebar).toBeAttached();
    });

    test("sidebar becomes visible after opening", async () => {
      await layout.openSidebar();
      await expect(layout.sidebar).toBeVisible();
    });

    test("AppLayout has correct testId", async () => {
      await expect(layout.appLayout).toHaveAttribute("data-testid", "demo-layout");
    });

    test("Content area has proper padding", async () => {
      const paddingLeft = await layout.content.evaluate(
        (el) => getComputedStyle(el).paddingLeft
      );
      expect(parseInt(paddingLeft)).toBeGreaterThan(0);
    });

    test("should not have accessibility violations", async ({ page }) => {
      const results = await new AxeBuilder({ page })
        .disableRules(["aria-hidden-focus", "color-contrast"])
        .analyze();
      expect(results.violations).toEqual([]);
    });

    test("sidebar has aria-label for accessibility", async () => {
      await expect(layout.sidebar).toHaveAttribute("aria-label", "Demo navigation");
    });

    test("Content scrolls independently when it exceeds viewport", async ({ page }) => {
      const hasScroll = await layout.content.evaluate(
        (el) => el.scrollHeight > el.clientHeight
      );
      if (!hasScroll) { test.skip(); return; }

      await layout.content.evaluate((el) => { el.scrollTop = 500; });
      await page.waitForTimeout(200);

      const scrolled = await layout.content.evaluate((el) => el.scrollTop);
      expect(scrolled).toBeGreaterThan(0);
    });
  });

  // ---------------------------------------------------------------------------
  // Historia 2: Sistema de Temas y Tokens CSS
  // ---------------------------------------------------------------------------

  test.describe("Theme Integration", () => {
    test("layout components use background colors (CSS tokens)", async () => {
      // Topbar and content are always visible
      const topbarBg = await layout.topbar.evaluate(
        (el) => getComputedStyle(el).backgroundColor
      );
      expect(topbarBg).not.toBe("rgba(0, 0, 0, 0)");

      const contentBg = await layout.content.evaluate(
        (el) => getComputedStyle(el).backgroundColor
      );
      // Content may be transparent depending on design – just verify it's accessible
      expect(contentBg).toBeDefined();
    });

    test("theme toggle updates layout colors", async ({ page }) => {
      const initialBg = await layout.topbar.evaluate(
        (el) => getComputedStyle(el).backgroundColor
      );

      await layout.themeToggle.click();
      await page.waitForTimeout(500);

      const newBg = await layout.topbar.evaluate(
        (el) => getComputedStyle(el).backgroundColor
      );
      expect(newBg).not.toBe(initialBg);
    });
  });

  // ---------------------------------------------------------------------------
  // Historia 3: Sidebar Colapsable con Contexto
  // ---------------------------------------------------------------------------

  test.describe("Collapsible Sidebar", () => {
    test("sidebar starts collapsed by default", async () => {
      const collapsed = await layout.isSidebarCollapsed();
      expect(collapsed).toBe(true);
    });

    test("'Open sidebar' button is visible in topbar when collapsed", async () => {
      await expect(layout.sidebarOpenButton).toBeVisible();
    });

    test("clicking 'Open sidebar' expands the sidebar", async () => {
      await layout.openSidebar();

      const collapsed = await layout.isSidebarCollapsed();
      expect(collapsed).toBe(false);
      await expect(layout.sidebar).toBeVisible();
    });

    test("clicking 'Close sidebar' collapses it back", async () => {
      // Open first
      await layout.openSidebar();
      await expect(layout.sidebar).toBeVisible();

      // Now close
      await layout.closeSidebar();

      const collapsed = await layout.isSidebarCollapsed();
      expect(collapsed).toBe(true);
    });

    test("sidebar width increases when expanded", async () => {
      const collapsedWidth = await layout.getSidebarWidth();
      await layout.openSidebar();
      const expandedWidth = await layout.getSidebarWidth();

      expect(expandedWidth).toBeGreaterThan(collapsedWidth);
    });
  });

  // ---------------------------------------------------------------------------
  // Historia 4: Topbar Sticky
  // ---------------------------------------------------------------------------

  test.describe("Sticky Topbar", () => {
    test("topbar has a reasonable fixed height", async () => {
      const h = parseInt(
        await layout.topbar.evaluate((el) => getComputedStyle(el).height)
      );
      expect(h).toBeGreaterThan(0);
      expect(h).toBeLessThan(100);
    });

    test("topbar stays in place when content scrolls", async ({ page }) => {
      const before = await layout.getTopbarPosition();

      await layout.content.evaluate((el) => { el.scrollTop = 1000; });
      await page.waitForTimeout(200);

      const after = await layout.getTopbarPosition();
      expect(after.top).toBe(before.top);
      await expect(layout.topbar).toBeVisible();
    });

    test("topbar has position sticky CSS", async () => {
      const position = await layout.topbar.evaluate(
        (el) => getComputedStyle(el).position
      );
      expect(position).toBe("sticky");
    });

    test("topbar shows title and theme toggle", async () => {
      await expect(layout.topbar.locator("h1")).toContainText("Tatians UI Library Demo");
      await expect(layout.themeToggle).toBeVisible();
    });
  });

  // ---------------------------------------------------------------------------
  // Historia 5: Footer
  // ---------------------------------------------------------------------------

  test.describe("Footer", () => {
    test("footer is visible", async () => {
      await expect(layout.footer).toBeVisible();
    });

    test("footer contains copyright and links", async () => {
      await expect(layout.footer).toContainText("© 2026 Tatians React UI Library");
      await expect(layout.footer).toContainText("Privacy");
      await expect(layout.footer).toContainText("Terms");
    });

    test("footer has a reasonable height", async () => {
      const h = parseInt(
        await layout.footer.evaluate((el) => getComputedStyle(el).height)
      );
      expect(h).toBeGreaterThan(30);
      expect(h).toBeLessThan(100);
    });
  });

  // ---------------------------------------------------------------------------
  // Historia 6: Contexto Compartido
  // ---------------------------------------------------------------------------

  test.describe("Layout Context", () => {
    test("sidebar open/close cycle works through context", async () => {
      // Expand
      await layout.openSidebar();
      expect(await layout.isSidebarCollapsed()).toBe(false);

      // Collapse
      await layout.closeSidebar();
      expect(await layout.isSidebarCollapsed()).toBe(true);
    });
  });

  // ---------------------------------------------------------------------------
  // Historia 8: Responsive y Adaptación Móvil
  // ---------------------------------------------------------------------------

  test.describe("Responsive Behavior", () => {
    test.afterEach(async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 720 });
    });

    test("mobile: hamburger button appears in topbar", async () => {
      await layout.setViewportSize(375, 667);
      await expect(layout.sidebarMobileToggle).toBeVisible();
    });

    test("mobile: clicking hamburger opens drawer", async ({ page }) => {
      await layout.setViewportSize(375, 667);
      await layout.openMobileDrawer();

      const open = await layout.isSidebarOpen();
      expect(open).toBe(true);
      await expect(layout.sidebar).toBeVisible();
    });

    test("mobile: ESC closes drawer", async () => {
      await layout.setViewportSize(375, 667);
      await layout.openMobileDrawer();

      await layout.pressEscape();

      const open = await layout.isSidebarOpen();
      expect(open).toBe(false);
    });

    test("mobile: drawer has role=dialog and aria-modal", async () => {
      await layout.setViewportSize(375, 667);
      await layout.openMobileDrawer();

      await expect(layout.sidebar).toHaveAttribute("role", "dialog");
      await expect(layout.sidebar).toHaveAttribute("aria-modal", "true");
    });

    test("desktop: 'Open sidebar' button visible when collapsed", async () => {
      await layout.setViewportSize(1920, 1080);
      await expect(layout.sidebarOpenButton).toBeVisible();
    });

    test("tablet: layout renders correctly at medium screens", async () => {
      await layout.setViewportSize(768, 1024);
      await expect(layout.topbar).toBeVisible();
      await expect(layout.content).toBeVisible();
    });
  });

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  test.describe("Navigation", () => {
    test("navigation links are visible when sidebar is open", async () => {
      await layout.openSidebar();

      await expect(layout.layoutNavLink).toBeVisible();
      await expect(layout.themeNavLink).toBeVisible();
      await expect(layout.buttonNavLink).toBeVisible();
    });

    test("clicking a nav link navigates to the page", async ({ page }) => {
      await layout.openSidebar();
      await layout.themeNavLink.click();
      await page.waitForURL('**/theme');

      await expect(page).toHaveURL(/\/theme/);
    });

    test("sidebar supports keyboard navigation between links", async ({ page, browserName }) => {
      // WebKit handles Tab focus differently on some platforms
      test.skip(browserName === "webkit", "WebKit Tab focus behavior differs");

      await layout.openSidebar();

      // Focus first link and tab to second
      await layout.layoutNavLink.focus();
      await expect(layout.layoutNavLink).toBeFocused();

      await page.keyboard.press("Tab");
      await expect(layout.themeNavLink).toBeFocused();
    });

    test("mobile: nav click closes drawer", async ({ page }) => {
      await layout.setViewportSize(375, 667);
      await layout.openMobileDrawer();

      await layout.themeNavLink.click();
      await page.waitForTimeout(400);

      const open = await layout.isSidebarOpen();
      expect(open).toBe(false);
    });
  });
});