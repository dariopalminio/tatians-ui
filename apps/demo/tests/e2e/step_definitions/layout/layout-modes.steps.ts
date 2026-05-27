import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

Given('I navigate to the Layout demo page', async function (this: PlaywrightWorld) {
  await gotoWithRetry(this.page, '/layout-page');
  await this.page.getByTestId('demo-layout').waitFor({ state: 'visible', timeout: 10000 });
});

// ---------------------------------------------------------------------------
// Viewport
// ---------------------------------------------------------------------------

Given('I set the viewport to {int} by {int}', async function (this: PlaywrightWorld, width: number, height: number) {
  await this.page.setViewportSize({ width, height });
});

// ---------------------------------------------------------------------------
// Layout mode selection
// ---------------------------------------------------------------------------

When('I select the layout mode {string}', async function (this: PlaywrightWorld, mode: string) {
  await this.page.locator('#mode-select').selectOption(mode);
  await this.page.waitForTimeout(300);
});

// ---------------------------------------------------------------------------
// Sidebar open/close via topbar
// ---------------------------------------------------------------------------

When('I open the sidebar via the topbar button', async function (this: PlaywrightWorld) {
  const topbar = this.page.getByTestId('main-topbar');
  const openBtn = topbar.getByRole('button', { name: 'Open sidebar' });
  await expect(openBtn).toBeVisible();
  await expect(openBtn).toBeEnabled();
  await openBtn.dispatchEvent('click');
});

When('I ensure the push sidebar is closed', async function (this: PlaywrightWorld) {
  const layout = this.page.getByTestId('demo-layout');
  const isOpen = await layout.evaluate((node) => node.classList.contains('ui-app-layout--sidebar-open'));
  if (isOpen) {
    await this.page.getByTestId('sidebar-toggle-btn').click();
    await this.page.waitForTimeout(300);
  }
  await expect(layout).toHaveClass(/ui-app-layout--sidebar-closed/);
});

// ---------------------------------------------------------------------------
// Layout structure assertions
// ---------------------------------------------------------------------------

Then('the topbar should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('main-topbar')).toBeVisible();
});

Then('the main content area should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('main-content')).toBeVisible();
});

Then('the footer should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('main-footer')).toBeVisible();
});

Then('the layout element should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('demo-layout')).toBeVisible();
});

// ---------------------------------------------------------------------------
// Mode badge assertions
// ---------------------------------------------------------------------------

Then('the requested mode should show {string}', async function (this: PlaywrightWorld, mode: string) {
  await expect(this.page.getByText(new RegExp(`Requested: ${mode}`))).toBeVisible();
});

Then('the effective mode should show {string}', async function (this: PlaywrightWorld, mode: string) {
  await expect(this.page.getByText(new RegExp(`Effective: ${mode}`))).toBeVisible();
});

// ---------------------------------------------------------------------------
// Layout CSS class assertions
// ---------------------------------------------------------------------------

Then('the layout should have CSS class {string}', async function (this: PlaywrightWorld, cssClass: string) {
  await expect(this.page.getByTestId('demo-layout')).toHaveClass(new RegExp(cssClass));
});

// ---------------------------------------------------------------------------
// Sidebar element assertions
// ---------------------------------------------------------------------------

Then('the left sidebar should not be attached to the DOM', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('main-left-sidebar')).not.toBeAttached();
});

Then('the left sidebar should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('main-left-sidebar')).toBeVisible();
});

Then('the sidebar should have CSS class {string}', async function (this: PlaywrightWorld, cssClass: string) {
  await expect(this.page.getByTestId('main-left-sidebar')).toHaveClass(new RegExp(cssClass));
});

Then('the sidebar open button should not be visible', async function (this: PlaywrightWorld) {
  const topbar = this.page.getByTestId('main-topbar');
  await expect(topbar.getByRole('button', { name: 'Open sidebar' })).not.toBeVisible();
});

Then('the sidebar open button should be visible', async function (this: PlaywrightWorld) {
  const topbar = this.page.getByTestId('main-topbar');
  await expect(topbar.getByRole('button', { name: 'Open sidebar' })).toBeVisible();
});

Then('the sidebar open button count should be 0', async function (this: PlaywrightWorld) {
  const topbar = this.page.getByTestId('main-topbar');
  await expect(topbar.getByRole('button', { name: 'Open sidebar' })).toHaveCount(0);
});

Then('the sidebar close button should be visible', async function (this: PlaywrightWorld) {
  const topbar = this.page.getByTestId('main-topbar');
  await expect(topbar.getByRole('button', { name: 'Close sidebar' })).toBeVisible();
});

Then('the sidebar close button should be hidden', async function (this: PlaywrightWorld) {
  const topbar = this.page.getByTestId('main-topbar');
  await expect(topbar.getByRole('button', { name: 'Close sidebar' })).toBeHidden();
});

// ---------------------------------------------------------------------------
// None-mode specific assertions
// ---------------------------------------------------------------------------

Then('the main content should fill most of the viewport width', async function (this: PlaywrightWorld) {
  const contentBox = await this.page.getByTestId('main-content').boundingBox();
  const viewport = this.page.viewportSize();
  if (contentBox && viewport) {
    expect(contentBox.width).toBeGreaterThan(viewport.width * 0.95);
  }
});

Then('there should be no overlay residuals on the page', async function (this: PlaywrightWorld) {
  const overlays = this.page.locator('[data-testid*="overlay"]');
  await expect(overlays).toHaveCount(0);
});

Then('there should be no sidebar navigation elements', async function (this: PlaywrightWorld) {
  const navElements = this.page.locator('[role="navigation"][aria-label*="idebar"]');
  await expect(navElements).toHaveCount(0);
});
