import { test, expect } from '@playwright/test';
import { gotoWithRetry } from '../../utils/navigation';

test.describe('Home Footer', () => {
  test('renders footer section and main groups @core', async ({ page }) => {
    await gotoWithRetry(page, '/');
    const footer = page.getByTestId('main-footer');

    await expect(footer).toBeVisible();

    await expect(footer.getByRole('img', { name: 'Tatians Logo' })).toBeVisible();

    await expect(footer.getByRole('heading', { name: 'Product' })).toBeVisible();
    await expect(footer.getByRole('heading', { name: 'Community' })).toBeVisible();
    await expect(footer.getByRole('heading', { name: 'Legal' })).toBeVisible();

    await expect(footer.getByRole('link', { name: 'GitHub' }).first()).toBeVisible();
  });
});
