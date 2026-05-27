import { expect, test } from '@playwright/test';
import { LayoutPage } from '@/tests/e2e/pages/LayoutPage';

test.describe('Layout modes', () => {
  let layoutPage: LayoutPage;

  test.beforeEach(async ({ page }) => {
    layoutPage = new LayoutPage(page);
  });

  test('changes between supported modes and keeps base layout structure @smoke', async ({ page }) => {
    await layoutPage.goto('/layout-page');

    await expect(layoutPage.topbar).toBeVisible();
    await expect(layoutPage.mainContent).toBeVisible();
    await expect(layoutPage.footer).toBeVisible();

    const modeSelect = layoutPage.modeSelect;
    await modeSelect.selectOption('push');
    await expect(page.getByText('Requested: push')).toBeVisible();
    await expect(page.getByText('Effective: push')).toBeVisible();

    await modeSelect.selectOption('overlay');
    await expect(page.getByText('Requested: overlay')).toBeVisible();
    await expect(page.getByText('Effective: overlay')).toBeVisible();

    await modeSelect.selectOption('icon');
    await expect(page.getByText('Requested: icon')).toBeVisible();
    await expect(page.getByText('Effective: icon')).toBeVisible();

    await modeSelect.selectOption('none');
    await expect(page.getByText('Requested: none')).toBeVisible();
    await expect(page.getByText('Effective: none')).toBeVisible();
  });
});
