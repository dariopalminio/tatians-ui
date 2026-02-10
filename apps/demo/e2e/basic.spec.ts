import { test, expect } from '@playwright/test';

test.describe('Demo App', () => {
  test('should load and render the page', async ({ page }) => {
    await page.goto('http://localhost:5173');
    
    // Check for main heading
    const heading = page.locator('h1');
    await expect(heading).toContainText('Demo App');
  });

  test('should render buttons from UI library', async ({ page }) => {
    await page.goto('http://localhost:5173');
    
    // Check for button elements
    const buttons = page.locator('button');
    const count = await buttons.count();
    expect(count).toBeGreaterThan(0);
  });

  test('buttons should be accessible', async ({ page }) => {
    await page.goto('http://localhost:5173');
    
    const button = page.locator('button').first();
    await expect(button).toBeFocused({ focused: false });
    
    // Tab to focus
    await page.keyboard.press('Tab');
    await expect(button).toBeFocused({ focused: true });
  });
});
