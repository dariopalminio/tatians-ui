import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { gotoWithRetry } from '../../utils/navigation';

test.describe('Home Hero Accessibility', () => {
  test('exposes semantic landmarks and visible keyboard focus @core', async ({ page }) => {
    await gotoWithRetry(page, '/');

    await expect(page.getByTestId('main-topbar')).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByTestId('main-footer')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeVisible();

    await page.keyboard.press('Tab');

    const activeTag = await page.evaluate(() => document.activeElement?.tagName ?? '');
    expect(activeTag).not.toBe('BODY');
  });

  test('has no critical accessibility violations in hero section @full', async ({ page }) => {
    await gotoWithRetry(page, '/');

    const results = await new AxeBuilder({ page })
      .include('#hero')
      .disableRules(['color-contrast'])
      .analyze();

    expect(results.violations).toEqual([]);
  });
});
