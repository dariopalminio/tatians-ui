import { test, expect } from '@playwright/test';

test.describe('Home Showcase', () => {
  test('renders crafted components categories and required variants', async ({ page }) => {
    await page.goto('/home');

    await expect(page.getByRole('heading', { name: 'Crafted Components' })).toBeVisible();

    await expect(page.getByRole('button', { name: 'Primary' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Secondary' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Success' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Ghost' })).toBeVisible();

    await expect(page.getByAltText('Preview of a product dashboard card')).toBeVisible();
    await expect(page.getByText('Visit source code on GitHub.')).toBeVisible();

    await expect(page.getByText('Changes saved successfully')).toBeVisible();
    await expect(page.getByText('Low storage warning')).toBeVisible();
  });
});
