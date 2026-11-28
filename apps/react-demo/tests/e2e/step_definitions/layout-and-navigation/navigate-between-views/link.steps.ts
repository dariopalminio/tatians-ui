import { Given, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { DemoPage } from '../../../pages/DemoPage';
import { LinkPage } from '../../../pages/LinkPage';

type LinkWorld = PlaywrightWorld & { linkPage: LinkPage };

Given('I navigate to the Link demo page', async function (this: LinkWorld) {
  this.linkPage = new LinkPage(this.page);
  await this.linkPage.goto();
});

// ── Generic element assertions, shared with the home-hero feature ───────────

Then('the element {string} should be visible', async function (this: LinkWorld, testId: string) {
  await expect(new DemoPage(this.page).element(testId)).toBeVisible();
});

Then('the element {string} should render as a {string} element', async function (this: LinkWorld, testId: string, tagName: string) {
  expect(await new DemoPage(this.page).tagNameOf(testId)).toBe(tagName);
});

Then('the element {string} should have the CSS class {string}', async function (this: LinkWorld, testId: string, cssClass: string) {
  await expect(new DemoPage(this.page).element(testId)).toHaveClass(new RegExp(cssClass));
});

Then('the element {string} should have text {string}', async function (this: LinkWorld, testId: string, text: string) {
  await expect(new DemoPage(this.page).element(testId)).toHaveText(text);
});

Then('the element {string} should have attribute {string} with value {string}', async function (this: LinkWorld, testId: string, attr: string, value: string) {
  await expect(new DemoPage(this.page).element(testId)).toHaveAttribute(attr, value);
});

Then('the element {string} should not have attribute {string} with value {string}', async function (this: LinkWorld, testId: string, attr: string, _value: string) {
  await expect(new DemoPage(this.page).element(testId)).not.toHaveAttribute(attr);
});

Then('the element {string} should not have the {string} attribute', async function (this: LinkWorld, testId: string, attr: string) {
  await expect(new DemoPage(this.page).element(testId)).not.toHaveAttribute(attr);
});

// ── Link variant matrices ───────────────────────────────────────────────────

Then('all link color variants should be visible with correct classes', async function (this: LinkWorld, dataTable: DataTable) {
  for (const row of dataTable.hashes()) {
    const el = this.linkPage.colorVariant(row['color']);
    await expect(el).toBeVisible();
    await expect(el).toHaveClass(new RegExp(row['class']));
  }
});

Then('all link size variants should be visible with correct classes', async function (this: LinkWorld, dataTable: DataTable) {
  for (const row of dataTable.hashes()) {
    const el = this.linkPage.sizeVariant(row['size']);
    await expect(el).toBeVisible();
    await expect(el).toHaveClass(new RegExp(row['class']));
  }
});

Then('all link underline variants should be visible with correct classes', async function (this: LinkWorld, dataTable: DataTable) {
  for (const row of dataTable.hashes()) {
    const el = this.linkPage.underlineVariant(row['mode']);
    await expect(el).toBeVisible();
    await expect(el).toHaveClass(new RegExp(row['class']));
  }
});
