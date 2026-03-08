import { test, expect } from '@playwright/test';

test.describe('Home Hero', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/home');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('renders hero value proposition and CTA labels', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText('The UI Foundation');
    await expect(page.getByText('Tatians is a bimodal, accessible, and customizable React UI library')).toBeVisible();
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
    await expect(page.getByRole('heading', { name: 'Crafted Components' })).toBeVisible();
  });
});
