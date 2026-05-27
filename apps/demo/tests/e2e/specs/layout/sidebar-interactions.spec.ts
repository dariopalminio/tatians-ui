import { expect, test } from '@playwright/test';
import { LayoutPage } from '@/tests/e2e/pages/LayoutPage';

test.describe('Sidebar interactions', () => {
  let layoutPage: LayoutPage;

  test.beforeEach(async ({ page }) => {
    layoutPage = new LayoutPage(page);
  });

  test('closes overlay mode with Escape key @core', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await layoutPage.goto('/layout-page');

    const modeSelect = layoutPage.modeSelect;
    await modeSelect.selectOption('overlay');
    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-overlay/);
    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-closed/);
    await expect(page.getByText('Requested: overlay')).toBeVisible();
    await expect(page.getByText('Effective: overlay')).toBeVisible();

    await expect(layoutPage.sidebarOpenButton).toBeVisible();
    await expect(layoutPage.sidebarOpenButton).toBeEnabled();
    await layoutPage.sidebarOpenButton.dispatchEvent('click');
    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-open/);
    await page.keyboard.press('Escape');

    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-closed/);
  });
});
