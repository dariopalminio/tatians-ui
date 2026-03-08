import { test, expect } from '@playwright/test';

test.describe('Home CTA Routing', () => {
  test('routes Get Started Now to internal button page', async ({ page }) => {
    await page.goto('/home');

    await page.locator('[data-testid="landing-cta-get-started-now"]').click();
    await expect(page).toHaveURL(/\/button$/);
  });

  test('opens external documentation for Read Documentation', async ({ page }) => {
    await page.goto('/home');

    const [popup] = await Promise.all([
      page.waitForEvent('popup'),
      page.locator('[data-testid="landing-cta-read-documentation"]').click(),
    ]);

    await popup.waitForLoadState('domcontentloaded');
    await expect(popup).toHaveURL(/github\.com\/tatians-org\/tatians-ui/i);
  });
});
