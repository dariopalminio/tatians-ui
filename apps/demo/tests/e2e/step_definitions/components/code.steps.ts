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
  const sidebarToggle = this.page.getByTestId('sidebar-toggle-btn');
  if (await sidebarToggle.isVisible()) {
    await sidebarToggle.click();
  }
});

When('I click the sidebar menu item {string}', async function (this: PlaywrightWorld, testId: string) {
  await this.page.getByTestId(testId).click();
});
