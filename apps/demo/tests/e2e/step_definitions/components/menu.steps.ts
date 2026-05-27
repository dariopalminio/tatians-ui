import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';

async function forcePushMode(page: PlaywrightWorld['page']) {
  const modeSelect = page.locator('#mode-select');
  if ((await modeSelect.count()) === 0) return;
  await modeSelect.selectOption('push');
  await expect(modeSelect).toHaveValue('push');
}

When('I ensure the menu is visible', async function (this: PlaywrightWorld) {
  const menu = this.page.getByTestId('ui-menu');
  await forcePushMode(this.page);
  if (await menu.isVisible()) return;
  const sidebarToggle = this.page.getByTestId('sidebar-toggle-btn');
  if (await sidebarToggle.isVisible()) {
    await sidebarToggle.click();
  }
  await expect(menu).toBeVisible();
});

Then('the sidebar menu should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('ui-menu')).toBeVisible();
});

Then('the layout menu item should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('ui-menu-item-layout')).toBeVisible();
});

When('I click the components menu toggle', async function (this: PlaywrightWorld) {
  await this.page.getByTestId('ui-menu-toggle-components').click();
});

Then('the button menu item should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('ui-menu-item-button')).toBeVisible();
});

Then('the element with testId {string} should be visible', async function (this: PlaywrightWorld, testId: string) {
  await expect(this.page.getByTestId(testId)).toBeVisible();
});
