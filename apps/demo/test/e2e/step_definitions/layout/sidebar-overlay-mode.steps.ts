import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

Given('I navigate to the Layout demo page in overlay mode', async function (this: PlaywrightWorld) {
  await this.page.setViewportSize({ width: 1280, height: 900 });
  await gotoWithRetry(this.page, '/layout-page');
  await this.page.getByTestId('demo-layout').waitFor({ state: 'visible', timeout: 10000 });
  const select = this.page.locator('#mode-select');
  const selectVisible = await select.isVisible().catch(() => false);
  if (selectVisible) {
    await select.selectOption('overlay');
    await this.page.waitForTimeout(500);
  }
});

When('I click the sidebar toggle button', async function (this: PlaywrightWorld) {
  const toggle = this.page.getByTestId('sidebar-toggle-btn');
  await expect(toggle).toBeVisible({ timeout: 5000 });
  await toggle.click();
  await this.page.waitForTimeout(500);
});

Then('the sidebar toggle button aria-label should be {string}', async function (this: PlaywrightWorld, ariaLabel: string) {
  await expect(this.page.getByTestId('sidebar-toggle-btn')).toHaveAttribute('aria-label', ariaLabel);
});

Then('the sidebar backdrop should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('ui-sidebar-backdrop')).toBeVisible({ timeout: 3000 });
});

When('I click the sidebar backdrop', async function (this: PlaywrightWorld) {
  await this.page.getByTestId('ui-sidebar-backdrop').click();
  await this.page.waitForTimeout(500);
});
