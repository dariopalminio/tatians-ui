import { test, expect } from '@playwright/test';
import { gotoWithRetry } from '../../utils/navigation';

test.describe('Home Features and Principles', () => {
  test('renders features and principles sections @full', async ({ page }) => {
    await gotoWithRetry(page, '/');

    const featuresSection = page.locator('#features');
    await expect(featuresSection).toBeVisible();
    await expect(featuresSection.getByRole('heading', { name: 'Built for the Modern Web' })).toBeVisible();

    const principlesSection = page.locator('#principles');
    await expect(principlesSection).toBeVisible();
    await expect(principlesSection.getByRole('heading', { name: 'Core Principles' })).toBeVisible();
    await expect(principlesSection.getByText('Accessibility First')).toBeVisible();
  });
});
