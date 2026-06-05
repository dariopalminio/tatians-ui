import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

Given('I navigate to the Code demo page', async function (this: PlaywrightWorld) {
  await gotoWithRetry(this.page, '/code');
});

Then('the page heading {string} at level {int} should be visible', async function (this: PlaywrightWorld, name: string, level: number) {
  await expect(this.page.getByRole('heading', { name, level })).toBeVisible();
});

Then('the code element {string} should be visible', async function (this: PlaywrightWorld, testId: string) {
  await expect(this.page.getByTestId(testId)).toBeVisible();
});

Then('the code element {string} should have text {string}', async function (this: PlaywrightWorld, testId: string, text: string) {
  await expect(this.page.getByTestId(testId)).toHaveText(text);
});

Then('the code element {string} should render as a {string} element', async function (this: PlaywrightWorld, testId: string, tagName: string) {
  const el = this.page.getByTestId(testId);
  const actual = await el.evaluate((node) => node.tagName.toLowerCase());
  expect(actual).toBe(tagName);
});

Then('the code element {string} should have the CSS class {string}', async function (this: PlaywrightWorld, testId: string, cssClass: string) {
  await expect(this.page.getByTestId(testId)).toHaveClass(new RegExp(cssClass));
});

Then('the code element {string} should contain text {string}', async function (this: PlaywrightWorld, testId: string, text: string) {
  await expect(this.page.getByTestId(testId)).toContainText(text);
});

Then('the code element {string} should have attribute {string} with value {string}', async function (this: PlaywrightWorld, testId: string, attr: string, value: string) {
  await expect(this.page.getByTestId(testId)).toHaveAttribute(attr, value);
});

Then('all code radius variants should be visible with correct attributes', async function (this: PlaywrightWorld, dataTable: DataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    const el = this.page.getByTestId(`demo-radius-${row['radius']}`);
    await expect(el).toBeVisible();
    await expect(el).toHaveAttribute('data-radius', row['radius']);
    await expect(el).toHaveClass(new RegExp(row['class']));
  }
});

When('I open the sidebar if collapsed', async function (this: PlaywrightWorld) {
  // sidebar-toggle-btn is always rendered by the Topbar when a sidebar is present (Topbar.tsx:209).
  // It is visible when sidebarOpen=false and changes aria-label to "Close sidebar" when open.
  const sidebarToggle = this.page.getByTestId('sidebar-toggle-btn');
  if (await sidebarToggle.isVisible()) {
    await sidebarToggle.click();
    // Wait until the menu loses the collapsed class (items at depth>0 become available in DOM)
    await this.page
      .locator('[data-testid="ui-menu"]:not(.ui-menu--collapsed)')
      .waitFor({ state: 'attached', timeout: 3000 });
  }
});

When('I click the sidebar menu item {string}', async function (this: PlaywrightWorld, testId: string) {
  const item = this.page.getByTestId(testId);

  // If the item is inside a collapsed submenu, find and expand its parent toggle first.
  // Strategy: snapshot all collapsed toggle testIds, then for each derive the submenu key
  // and look for the item inside that submenu's ul (items are in DOM even when hidden).
  if (!await item.isVisible()) {
    const collapsedToggleIds: string[] = await this.page
      .locator('[aria-expanded="false"][data-testid^="ui-menu-toggle-"]')
      .evaluateAll((els) =>
        els.map((el) => el.getAttribute('data-testid') ?? '').filter(Boolean),
      );

    for (const toggleId of collapsedToggleIds) {
      const submenuKey = toggleId.replace('ui-menu-toggle-', '');
      const submenuId = `ui-menu-submenu-${submenuKey}`;
      const itemInsideSubmenu = await this.page
        .locator(`#${submenuId} [data-testid="${testId}"]`)
        .count();

      if (itemInsideSubmenu > 0) {
        await this.page.getByTestId(toggleId).click();
        await item.waitFor({ state: 'visible', timeout: 3000 });
        break;
      }
    }
  }

  await item.click();
});
