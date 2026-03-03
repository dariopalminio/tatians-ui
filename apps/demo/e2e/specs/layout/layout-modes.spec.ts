import { expect, test } from '@playwright/test';

test.describe('Layout modes', () => {
  test('changes between supported modes and keeps base layout structure', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByTestId('main-topbar')).toBeVisible();
    await expect(page.getByTestId('main-content')).toBeVisible();
    await expect(page.getByTestId('main-footer')).toBeVisible();

    const modeSelect = page.locator('#mode-select');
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
