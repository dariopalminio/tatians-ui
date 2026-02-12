import { test, expect } from '@playwright/test';

test.describe('Button Component', () => {
  test('should render with primary variant', async ({ page }) => {
    await page.goto('/');
    
    const button = page.getByTestId('ui-button-primary');
    await expect(button).toBeVisible();
    await expect(button).toHaveClass(/ui-button--primary/);
  });

});
