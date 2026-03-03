import { expect, test } from '@playwright/test';

test.describe('Sidebar interactions', () => {
  test('closes overlay mode with Escape key', async ({ page }) => {
    await page.goto('/');

    const modeSelect = page.locator('#mode-select');
    await modeSelect.selectOption('overlay');

    await page.getByRole('button', { name: '☰ Open Sidebar' }).click();
    await expect(page.getByTestId('demo-layout')).toHaveClass(/ui-app-layout--sidebar-open/);
    await page.keyboard.press('Escape');

    await expect(page.getByTestId('demo-layout')).toHaveClass(/ui-app-layout--sidebar-closed/);
  });
});
