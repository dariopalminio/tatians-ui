import { test, expect } from '@playwright/test';
import { gotoWithRetry } from '../../utils/navigation';

test.describe('Home Showcase', () => {
  test('renders components section with representative content @core', async ({ page }) => {
    await gotoWithRetry(page, '/');

    const section = page.locator('#components');
    await expect(section).toBeVisible();

    await expect(section.getByRole('heading', { name: 'Crafted Components' })).toBeVisible();

    await expect(section.getByRole('button', { name: 'Primary' })).toBeVisible();

    await expect(section.getByAltText('Preview of a product dashboard card')).toBeVisible();

    await expect(section.getByText('Changes saved successfully')).toBeVisible();
  });
});
