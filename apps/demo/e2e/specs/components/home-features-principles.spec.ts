import { test, expect } from '@playwright/test';

test.describe('Home Features and Principles', () => {
  test('renders features and principles content in English', async ({ page }) => {
    await page.goto('/home');

    const featuresSection = page.locator('#features');
    await expect(featuresSection.getByRole('heading', { name: 'Built for the Modern Web' })).toBeVisible();
    await expect(featuresSection.getByRole('heading', { name: 'Type Safety' })).toBeVisible();
    await expect(featuresSection.getByRole('heading', { name: 'Performance' })).toBeVisible();
    await expect(featuresSection.getByRole('heading', { name: 'Customization' })).toBeVisible();

    const principlesSection = page.locator('#principles');
    await expect(principlesSection.getByRole('heading', { name: 'Core Principles' })).toBeVisible();
    await expect(principlesSection.getByText('Accessibility First')).toBeVisible();
    await expect(principlesSection.getByText('AI Friendly')).toBeVisible();
  });
});
