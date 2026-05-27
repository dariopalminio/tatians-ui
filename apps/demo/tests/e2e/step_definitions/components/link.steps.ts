import { Given, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

Given('I navigate to the Link demo page', async function (this: PlaywrightWorld) {
  await gotoWithRetry(this.page, '/link');
});

Then('the element {string} should be visible', async function (this: PlaywrightWorld, testId: string) {
  await expect(this.page.getByTestId(testId)).toBeVisible();
});

Then('the element {string} should render as a {string} element', async function (this: PlaywrightWorld, testId: string, tagName: string) {
  const el = this.page.getByTestId(testId);
  const actual = await el.evaluate((node) => node.tagName.toLowerCase());
  expect(actual).toBe(tagName);
});

Then('the element {string} should have the CSS class {string}', async function (this: PlaywrightWorld, testId: string, cssClass: string) {
  await expect(this.page.getByTestId(testId)).toHaveClass(new RegExp(cssClass));
});

Then('the element {string} should have text {string}', async function (this: PlaywrightWorld, testId: string, text: string) {
  await expect(this.page.getByTestId(testId)).toHaveText(text);
});

Then('the element {string} should have attribute {string} with value {string}', async function (this: PlaywrightWorld, testId: string, attr: string, value: string) {
  await expect(this.page.getByTestId(testId)).toHaveAttribute(attr, value);
});

Then('the element {string} should not have attribute {string} with value {string}', async function (this: PlaywrightWorld, testId: string, attr: string, _value: string) {
  await expect(this.page.getByTestId(testId)).not.toHaveAttribute(attr);
});

Then('the element {string} should not have the {string} attribute', async function (this: PlaywrightWorld, testId: string, attr: string) {
  await expect(this.page.getByTestId(testId)).not.toHaveAttribute(attr);
});

Then('all link color variants should be visible with correct classes', async function (this: PlaywrightWorld, dataTable: DataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    const el = this.page.getByTestId(`demo-color-${row['color']}`);
    await expect(el).toBeVisible();
    await expect(el).toHaveClass(new RegExp(row['class']));
  }
});

Then('all link size variants should be visible with correct classes', async function (this: PlaywrightWorld, dataTable: DataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    const el = this.page.getByTestId(`demo-size-${row['size']}`);
    await expect(el).toBeVisible();
    await expect(el).toHaveClass(new RegExp(row['class']));
  }
});

Then('all link underline variants should be visible with correct classes', async function (this: PlaywrightWorld, dataTable: DataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    const el = this.page.getByTestId(`demo-underline-${row['mode']}`);
    await expect(el).toBeVisible();
    await expect(el).toHaveClass(new RegExp(row['class']));
  }
});
