import { test, expect } from '@playwright/test';
import { gotoWithRetry } from '../../utils/navigation';

test.describe('Home Hero', () => {
  test.beforeEach(async ({ page }) => {
    await gotoWithRetry(page, '/home');
    await expect(page.locator('#hero')).toBeVisible();
  });

  test('renders hero section with title and CTA actions', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('[data-testid="landing-hero-get-started"]')).toBeVisible();
    await expect(page.locator('[data-testid="landing-hero-view-components"]')).toBeVisible();
  });

  test('navigates to internal route with Get Started', async ({ page }) => {
    await page.locator('[data-testid="landing-hero-get-started"]').click();
    await expect(page).toHaveURL(/\/button$/);
  });

  test('navigates to components section with View Components', async ({ page }) => {
    await page.locator('[data-testid="landing-hero-view-components"]').click();
    await expect(page).toHaveURL(/\/home#components$/);
    await expect(page.locator('#components')).toBeVisible();
  });
});
