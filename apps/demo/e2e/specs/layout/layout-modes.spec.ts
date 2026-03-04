import { expect, test } from '@playwright/test';
import { LayoutPage } from '@/e2e/pages/LayoutPage';

test.describe('Layout modes', () => {
  let layoutPage: LayoutPage;

  test.beforeEach(async ({ page }) => {
    layoutPage = new LayoutPage(page);
  });

  test('changes between supported modes and keeps base layout structure', async ({ page }) => {
    await layoutPage.goto('/');

    await expect(layoutPage.topbar).toBeVisible();
    await expect(layoutPage.mainContent).toBeVisible();
    await expect(layoutPage.footer).toBeVisible();

    const modeSelect = layoutPage.modeSelect;
    await modeSelect.selectOption('push');
    await expect(page.getByText('Mode: push')).toBeVisible();

    await modeSelect.selectOption('overlay');
    await expect(page.getByText('Mode: overlay')).toBeVisible();

    await modeSelect.selectOption('icon');
    await expect(page.getByText('Mode: icon')).toBeVisible();

    await modeSelect.selectOption('none');
    await expect(page.getByText('Mode: none')).toBeVisible();
  });
});
