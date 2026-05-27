import { expect, test } from '@playwright/test';
import { LayoutPage } from '@/tests/e2e/pages/LayoutPage';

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

  test('sidebar opens on button click and displays backdrop @smoke', async ({ page }) => {
    // The topbar toggle is the unified open/close button
    const toggleButton = page.getByTestId('sidebar-toggle-btn');

    // Wait for button to be visible
    await expect(toggleButton).toBeVisible({ timeout: 5000 });

    // Click to open
    await toggleButton.click();

    // Wait a bit for transition
    await page.waitForTimeout(500);

    // Verify sidebar opened — toggle now shows "Close sidebar"
    await expect(toggleButton).toHaveAttribute('aria-label', 'Close sidebar');

    // Verify backdrop exists
    const backdrop = page.getByTestId('ui-sidebar-backdrop');
    await expect(backdrop).toBeVisible({ timeout: 3000 });

    // Verify layout has open class
    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-open/, { timeout: 3000 });
  });

  test('sidebar closes with close button @core', async ({ page }) => {
    const toggleButton = page.getByTestId('sidebar-toggle-btn');

    // Open sidebar first
    await expect(toggleButton).toBeVisible({ timeout: 5000 });
    await toggleButton.click();
    await page.waitForTimeout(500);

    // Verify it's open
    await expect(toggleButton).toHaveAttribute('aria-label', 'Close sidebar');

    // Click close button (same toggle)
    await toggleButton.click();
    await page.waitForTimeout(500);

    // Verify sidebar closed — toggle now shows "Open sidebar"
    await expect(toggleButton).toHaveAttribute('aria-label', 'Open sidebar');

    // Verify layout has closed class
    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-closed/, { timeout: 3000 });
  });

  test('sidebar closes with Escape key @core', async ({ page }) => {
    const toggleButton = page.getByTestId('sidebar-toggle-btn');

    // Open sidebar first
    await expect(toggleButton).toBeVisible({ timeout: 5000 });
    await toggleButton.click();
    await page.waitForTimeout(500);

    // Verify it's open
    await expect(toggleButton).toHaveAttribute('aria-label', 'Close sidebar');

    // Press Escape
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);

    // Verify sidebar closed
    await expect(toggleButton).toHaveAttribute('aria-label', 'Open sidebar');
    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-closed/, { timeout: 3000 });
  });

  test('sidebar closes on backdrop click @core', async ({ page }) => {
    const toggleButton = page.getByTestId('sidebar-toggle-btn');

    // Open sidebar first
    await expect(toggleButton).toBeVisible({ timeout: 5000 });
    await toggleButton.click();
    await page.waitForTimeout(500);

    // Verify it's open with backdrop
    const backdrop = page.getByTestId('ui-sidebar-backdrop');
    await expect(backdrop).toBeVisible({ timeout: 5000 });

    // Click backdrop
    await backdrop.click();
    await page.waitForTimeout(500);

    // Verify sidebar closed
    await expect(toggleButton).toHaveAttribute('aria-label', 'Open sidebar');
    await expect(layoutPage.layout).toHaveClass(/ui-app-layout--sidebar-closed/, { timeout: 3000 });
  });
});

