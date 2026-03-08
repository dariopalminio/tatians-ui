import { test, expect } from '@playwright/test';

test.describe('Home Footer', () => {
  test('renders brand, link columns, social links, and copyright', async ({ page }) => {
    await page.goto('/home');
    const footer = page.getByTestId('main-footer');

    await expect(footer.getByRole('img', { name: 'Tatians Logo' })).toBeVisible();
    await expect(footer.getByText('The enterprise-grade UI library for modern web applications.')).toBeVisible();

    await expect(footer.getByRole('heading', { name: 'Product' })).toBeVisible();
    await expect(footer.getByRole('heading', { name: 'Community' })).toBeVisible();
    await expect(footer.getByRole('heading', { name: 'Legal' })).toBeVisible();

    await expect(footer.getByRole('link', { name: 'GitHub' }).first()).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Twitter' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Discord' }).first()).toBeVisible();

    await expect(footer.getByText(/© \d{4} Tatians UI\. All rights reserved\./)).toBeVisible();
  });
});
