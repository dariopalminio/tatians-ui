import { Given, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { ButtonPage } from '../../pages/ButtonPage';

// ── Extended World type for this feature ──────────────────────────────────
// ButtonWorld adds a buttonPage property to the shared PlaywrightWorld context.
type ButtonWorld = PlaywrightWorld & { buttonPage: ButtonPage };

// ── Given ─────────────────────────────────────────────────────────────────

Given('I navigate to the Button demo page', async function (this: ButtonWorld) {
  this.buttonPage = new ButtonPage(this.page);
  await this.buttonPage.goto();
});

// ── Then ──────────────────────────────────────────────────────────────────

Then('the primary button should be visible', async function (this: ButtonWorld) {
  await expect(this.buttonPage.primaryButton).toBeVisible();
});

Then('the primary button should have the CSS class {string}', async function (this: ButtonWorld, cssClass: string) {
  await expect(this.buttonPage.primaryButton).toHaveClass(new RegExp(cssClass));
});

Then('the primary button should render as a {string} element', async function (this: ButtonWorld, tagName: string) {
  const actual = await this.buttonPage.primaryButton.evaluate((el) => el.tagName);
  expect(actual).toBe(tagName);
});

Then('the following button variants should be visible', async function (this: ButtonWorld, dataTable: DataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    const button = this.buttonPage.getButtonByVariant(row['variant']);
    await expect(button).toBeVisible();
    await expect(button).toHaveClass(new RegExp(`ui-button--${row['variant']}`));
  }
});

Then('the disabled button should be visible', async function (this: ButtonWorld) {
  await expect(this.buttonPage.disabledButton).toBeVisible();
});

Then('the disabled button should be disabled', async function (this: ButtonWorld) {
  await expect(this.buttonPage.disabledButton).toBeDisabled();
});

Then('the disabled button should have the CSS class {string}', async function (this: ButtonWorld, cssClass: string) {
  await expect(this.buttonPage.disabledButton).toHaveClass(new RegExp(cssClass));
});

Then('the disabled button should have attribute {string} with value {string}', async function (this: ButtonWorld, attr: string, value: string) {
  await expect(this.buttonPage.disabledButton).toHaveAttribute(attr, value);
});
