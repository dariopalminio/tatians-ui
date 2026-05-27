import { test, expect } from '@playwright/test';
import { gotoWithRetry } from '../../utils/navigation';

test.describe('Home CTA Routing', () => {
  test('routes Get Started Now to internal button page @smoke', async ({ page }) => {
    await gotoWithRetry(page, '/');

    await page.locator('[data-testid="landing-cta-get-started-now"]').click();
    await expect(page).toHaveURL(/\/button$/);
  });

  test('opens external documentation for Read Documentation @core', async ({ page }) => {
    await page.addInitScript(() => {
      const calls: Array<[string, string, string]> = [];
      (window as Window & { __openCalls?: Array<[string, string, string]> }).__openCalls = calls;

      window.open = ((url?: string | URL, target?: string, features?: string) => {
        calls.push([String(url ?? ''), String(target ?? ''), String(features ?? '')]);
        return null;
      }) as typeof window.open;
    });

    await gotoWithRetry(page, '/');

    await page.locator('[data-testid="landing-cta-read-documentation"]').click();

    const openCalls = await page.evaluate(() => {
      return (window as Window & { __openCalls?: Array<[string, string, string]> }).__openCalls ?? [];
    });

    expect(openCalls.length).toBeGreaterThan(0);
    expect(openCalls[0][0]).toMatch(/github\.com\/tatians-org\/tatians-ui/i);
    expect(openCalls[0][1]).toBe('_blank');
    expect(openCalls[0][2]).toContain('noopener');
  });
});
