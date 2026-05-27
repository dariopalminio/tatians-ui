import { expect, test } from '@playwright/test';
import { LayoutPage } from '@/tests/e2e/pages/LayoutPage';

test.describe('Sidebar icon mode', () => {
  let layoutPage: LayoutPage;

  test.beforeEach(async ({ page }) => {
    layoutPage = new LayoutPage(page);
    await page.setViewportSize({ width: 1280, height: 900 });
    await layoutPage.goto('/layout-page');
    await layoutPage.selectMode('icon');
    await expect(layoutPage.requestedModeBadge).toContainText('Requested: icon');
  });

  test('Given icon mode on desktop, when browsing compact navigation, then active state, tooltip and disabled behavior are preserved @core', async ({ page }) => {
    await expect(layoutPage.effectiveModeBadge).toContainText('Effective: icon');

    const layoutItem = layoutPage.menuItemByKey('layout');
    await expect(page).toHaveURL(/\/layout-page$/);
    await expect(layoutItem).toHaveAttribute('href', '/layout-page');
    await expect(layoutItem).toHaveAttribute('title', 'Layout');

    const componentsToggle = page.getByTestId('ui-menu-toggle-components');
    await componentsToggle.click();

    const disabledItem = layoutPage.menuItemByKey('disabled-roadmap-entry');
    await expect(disabledItem).toHaveAttribute('aria-disabled', 'true');

    const beforeUrl = page.url();
    await disabledItem.dispatchEvent('click');
    await expect(page).toHaveURL(beforeUrl);
  });

  test('Given icon mode on desktop, when sidebar is compact, then open trigger is visible exactly once @core', async ({ page }) => {
    await expect(layoutPage.sidebarOpenButton).toBeVisible();
    await expect(layoutPage.sidebarIconOpenButton).toBeVisible();
    await expect(layoutPage.sidebarFloatingDetector).toBeHidden();

    // The visible actionable open control must exist only once.
    const openButtons = page.locator('button[aria-label="Open sidebar"]:visible');
    await expect(openButtons).toHaveCount(1);

    await expect(layoutPage.leftSidebar).toBeVisible();
    const compactSidebarBox = await layoutPage.leftSidebar.boundingBox();
    expect(compactSidebarBox?.width ?? 0).toBeGreaterThan(48);

    await layoutPage.hoverSidebarRail();
    await expect(openButtons).toHaveCount(1);
  });

  test('Given icon mode on desktop, when sidebar toggles between compact and expanded, then menu text hides and reappears accordingly @core', async ({ page }) => {
    const layoutItemLabel = page.locator('[data-testid="ui-menu-item-layout"] .ui-menu__label');

    await expect(layoutItemLabel).toBeHidden();

    await layoutPage.hoverSidebarRail();
    await expect(layoutItemLabel).toBeVisible();

    await page.mouse.move(1200, 20);
    await expect(layoutItemLabel).toBeHidden();
  });

  test('Given icon mode on desktop, when hovering and pinning the rail, then expansion is stable and persistent toggles work @full', async ({ page }) => {
    const sidebar = layoutPage.leftSidebar;

    await expect(layoutPage.sidebarIconOpenButton).toBeVisible();
    await expect(layoutPage.sidebarCloseButton).toBeHidden();

    const compactWidth = (await sidebar.boundingBox())?.width ?? 0;

    await layoutPage.hoverSidebarRail();
    const hoverWidth = (await sidebar.boundingBox())?.width ?? 0;
    expect(hoverWidth).toBeGreaterThan(compactWidth);
    await expect(layoutPage.sidebarCloseButton).toBeHidden();

    await page.mouse.move(1200, 20);
    await expect(layoutPage.sidebarCloseButton).toBeHidden();

    await expect(layoutPage.sidebarIconOpenButton).toBeVisible();
    await layoutPage.sidebarIconOpenButton.click({ force: true });
    await expect(layoutPage.sidebarCloseButton).toBeVisible();

    await expect(layoutPage.sidebarCloseButton).toBeVisible();
    await layoutPage.sidebarCloseButton.focus();
    await page.keyboard.press('Enter');
    await expect(sidebar).toHaveClass(/ui-sidebar--icon/);
    await expect(layoutPage.sidebarIconOpenButton).toBeVisible();
  });

  test('Given icon mode, when switching viewport sizes, then effective mode remaps and desktop expansion pushes layout consistently @full', async ({ page }) => {
    const topbarBefore = await layoutPage.topbar.boundingBox();
    const contentBefore = await layoutPage.mainContent.boundingBox();
    const footerBefore = await layoutPage.footer.boundingBox();

    await layoutPage.hoverSidebarRail();

    const topbarAfter = await layoutPage.topbar.boundingBox();
    const contentAfter = await layoutPage.mainContent.boundingBox();
    const footerAfter = await layoutPage.footer.boundingBox();

    // Topbar is full-width (above the sidebar/content row) — its x stays fixed at 0.
    expect(topbarAfter?.x ?? 0).toBe(topbarBefore?.x ?? 0);
    // Content and footer shift right when sidebar expands.
    expect((contentAfter?.x ?? 0)).toBeGreaterThan(contentBefore?.x ?? 0);
    expect((footerAfter?.x ?? 0)).toBeGreaterThan(footerBefore?.x ?? 0);

    await page.setViewportSize({ width: 900, height: 900 });
    await page.waitForTimeout(100);
    await expect(layoutPage.effectiveModeBadge).toContainText('Effective: overlay');

  });
});
