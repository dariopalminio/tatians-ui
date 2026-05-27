import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

type IconWorld = PlaywrightWorld & { compactSidebarWidth?: number };

Given('I navigate to the Layout demo page in icon mode', async function (this: PlaywrightWorld) {
  await this.page.setViewportSize({ width: 1280, height: 900 });
  await gotoWithRetry(this.page, '/layout-page');
  await this.page.getByTestId('demo-layout').waitFor({ state: 'visible', timeout: 10000 });
  await this.page.locator('#mode-select').selectOption('icon');
  await expect(this.page.getByText(/Requested: icon/)).toBeVisible();
});

Then('the layout menu item {string} should have href {string}', async function (this: PlaywrightWorld, key: string, href: string) {
  await expect(this.page.getByTestId(`ui-menu-item-${key}`)).toHaveAttribute('href', href);
});

Then('the layout menu item {string} should have title {string}', async function (this: PlaywrightWorld, key: string, title: string) {
  await expect(this.page.getByTestId(`ui-menu-item-${key}`)).toHaveAttribute('title', title);
});

When('I click the components toggle menu', async function (this: PlaywrightWorld) {
  await this.page.getByTestId('ui-menu-toggle-components').click();
});

Then('the disabled roadmap menu item should have aria-disabled {string}', async function (this: PlaywrightWorld, value: string) {
  await expect(this.page.getByTestId('ui-menu-item-disabled-roadmap-entry')).toHaveAttribute('aria-disabled', value);
});

Then('clicking the disabled roadmap item should not change the URL', async function (this: PlaywrightWorld) {
  const beforeUrl = this.page.url();
  await this.page.getByTestId('ui-menu-item-disabled-roadmap-entry').dispatchEvent('click');
  await expect(this.page).toHaveURL(beforeUrl);
});

Then('the sidebar open button should appear exactly once', async function (this: PlaywrightWorld) {
  const openButtons = this.page.locator('button[aria-label="Open sidebar"]:visible');
  await expect(openButtons).toHaveCount(1);
});

Then('the sidebar floating detector should be hidden', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('sidebar-floating-detector')).toBeHidden();
});

Then('the layout menu item label should be hidden', async function (this: PlaywrightWorld) {
  const label = this.page.locator('[data-testid="ui-menu-item-layout"] .ui-menu__label');
  await expect(label).toBeHidden();
});

When('I hover over the sidebar rail', async function (this: PlaywrightWorld) {
  await this.page.getByTestId('main-left-sidebar').hover();
});

Then('the layout menu item label should be visible', async function (this: PlaywrightWorld) {
  const label = this.page.locator('[data-testid="ui-menu-item-layout"] .ui-menu__label');
  await expect(label).toBeVisible();
});

When('I move the mouse away from the sidebar', async function (this: PlaywrightWorld) {
  await this.page.mouse.move(1200, 20);
});

When('I record the sidebar compact width', async function (this: IconWorld) {
  const box = await this.page.getByTestId('main-left-sidebar').boundingBox();
  this.compactSidebarWidth = box?.width ?? 0;
});

Then('the sidebar width should be greater than the compact width', async function (this: IconWorld) {
  const box = await this.page.getByTestId('main-left-sidebar').boundingBox();
  const currentWidth = box?.width ?? 0;
  expect(currentWidth).toBeGreaterThan(this.compactSidebarWidth ?? 0);
});

Then('the sidebar icon open button should be visible', async function (this: PlaywrightWorld) {
  const topbar = this.page.getByTestId('main-topbar');
  await expect(topbar.getByRole('button', { name: 'Open sidebar' })).toBeVisible();
});

When('I click the sidebar icon open button', async function (this: PlaywrightWorld) {
  const topbar = this.page.getByTestId('main-topbar');
  await topbar.getByRole('button', { name: 'Open sidebar' }).click({ force: true });
});

When('I press the Enter key on the sidebar close button', async function (this: PlaywrightWorld) {
  const topbar = this.page.getByTestId('main-topbar');
  const closeBtn = topbar.getByRole('button', { name: 'Close sidebar' });
  await closeBtn.focus();
  await this.page.keyboard.press('Enter');
});
