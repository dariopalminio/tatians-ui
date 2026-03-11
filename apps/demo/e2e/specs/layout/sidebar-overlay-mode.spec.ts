import { expect, test } from '@playwright/test';
import { LayoutPage } from '@/e2e/pages/LayoutPage';

/**
 * E2E Tests for Feature 019: Sidebar Overlay Mode UX Improvements
 * 
 * Validates that sidebar opens correctly in overlay mode
 */

test.describe('Sidebar Overlay Mode - Basic Functionality', () => {
  let layoutPage: LayoutPage;

  test.beforeEach(async ({ page }) => {
    layoutPage = new LayoutPage(page);
    await page.setViewportSize({ width: 1280, height: 900 });
    await layoutPage.goto('/layout-page');
    
    // Wait for layout to be ready
    await layoutPage.layout.waitFor({ state: 'visible', timeout: 10000 });
    
    // Select overlay mode if dropdown exists
    const select = page.locator('#mode-select');
    const selectVisible = await select.isVisible().catch(() => false);
    if (selectVisible) {
      await select.selectOption('overlay');
      await page.waitForTimeout(500);
    }
  });

  test('sidebar opens on button click and displays backdrop', async ({ page }) => {
    // Find and click the open button
    const openButton = page.getByRole('button', { name: /open sidebar/i }).first();
    
    // Wait for button to be visible
    await expect(openButton).toBeVisible({ timeout: 5000 });
    
    // Click to open
    await openButton.click();
    
    // Wait a bit for transition
    await page.waitForTimeout(500);
    
    // Verify sidebar opened - check for the close button which appears when open
    const closeButton = page.getByTestId('sidebar-close-btn');
    await expect(closeButton).toBeVisible({ timeout: 5000 });
    
    // Verify backdrop exists
    const backdrop = page.getByTestId('ui-sidebar-backdrop');
    await expect(backdrop).toBeVisible({ timeout: 3000 });
    
    // Verify layout has open class
    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-open/, { timeout: 3000 });
  });

  test('sidebar closes with close button', async ({ page }) => {
    // Open sidebar first
    const openButton = page.getByRole('button', { name: /open sidebar/i }).first();
    await expect(openButton).toBeVisible({ timeout: 5000 });
    await openButton.click();
    await page.waitForTimeout(500);
    
    // Verify it's open
    const closeButton = page.getByTestId('sidebar-close-btn');
    await expect(closeButton).toBeVisible({ timeout: 5000 });
    
    // Click close button
    await closeButton.click();
    await page.waitForTimeout(500);
    
    // Verify sidebar closed - open button should be visible again
    await expect(openButton).toBeVisible({ timeout: 5000 });
    
    // Verify layout has closed class
    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-closed/, { timeout: 3000 });
  });

  test('sidebar closes with Escape key', async ({ page }) => {
    // Open sidebar first
    const openButton = page.getByRole('button', { name: /open sidebar/i }).first();
    await expect(openButton).toBeVisible({ timeout: 5000 });
    await openButton.click();
    await page.waitForTimeout(500);
    
    // Verify it's open
    const closeButton = page.getByTestId('sidebar-close-btn');
    await expect(closeButton).toBeVisible({ timeout: 5000 });
    
    // Press Escape
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
    
    // Verify sidebar closed
    await expect(openButton).toBeVisible({ timeout: 5000 });
    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-closed/, { timeout: 3000 });
  });

  test('sidebar closes on backdrop click', async ({ page }) => {
    // Open sidebar first
    const openButton = page.getByRole('button', { name: /open sidebar/i }).first();
    await expect(openButton).toBeVisible({ timeout: 5000 });
    await openButton.click();
    await page.waitForTimeout(500);
    
    // Verify it's open with backdrop
    const backdrop = page.getByTestId('ui-sidebar-backdrop');
    await expect(backdrop).toBeVisible({ timeout: 5000 });
    
    // Click backdrop
    await backdrop.click();
    await page.waitForTimeout(500);
    
    // Verify sidebar closed
    await expect(openButton).toBeVisible({ timeout: 5000 });
    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-closed/, { timeout: 3000 });
  });
});

