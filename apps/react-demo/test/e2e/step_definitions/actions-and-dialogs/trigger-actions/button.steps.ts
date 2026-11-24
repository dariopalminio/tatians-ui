import { Given, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { ButtonPage } from '../../../pages/ButtonPage';

// ── Extended World type for this feature ──────────────────────────────────
// ButtonWorld adds a buttonPage property to the shared PlaywrightWorld context.
type ButtonWorld = PlaywrightWorld & { buttonPage: ButtonPage };

const COLOR_VARIANTS = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'];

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

Then('the {string} color variant button should be visible', async function (this: ButtonWorld, variant: string) {
  await expect(this.buttonPage.getButtonByVariant(variant)).toBeVisible();
});

Then('the {string} color variant button should have the CSS class {string}', async function (this: ButtonWorld, variant: string, cssClass: string) {
  await expect(this.buttonPage.getButtonByVariant(variant)).toHaveClass(new RegExp(cssClass));
});

Then('the following button variants should be visible', async function (this: ButtonWorld, dataTable: DataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    const button = this.buttonPage.getButtonByVariant(row['variant']);
    await expect(button).toBeVisible();
    await expect(button).toHaveClass(new RegExp(`ui-button--${row['variant']}`));
  }
});

Then('all {int} color variant buttons should have distinct background colors', async function (this: ButtonWorld, count: number) {
  const colors: string[] = [];
  for (const variant of COLOR_VARIANTS) {
    const button = this.buttonPage.getButtonByVariant(variant);
    const bg = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
    colors.push(bg);
  }
  expect(new Set(colors).size).toBe(count);
});

Then('none of the variant background colors should be transparent or white', async function (this: ButtonWorld) {
  for (const variant of COLOR_VARIANTS) {
    const button = this.buttonPage.getButtonByVariant(variant);
    const bg = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(bg).not.toBe('rgba(0, 0, 0, 0)');
    expect(bg).not.toBe('rgb(255, 255, 255)');
  }
});

Then('the {string} size button should be visible', async function (this: ButtonWorld, size: string) {
  const sizeButtons = {
    sm: this.buttonPage.smButton,
    md: this.buttonPage.mdButton,
    lg: this.buttonPage.lgButton,
  } as const;
  await expect(sizeButtons[size as keyof typeof sizeButtons]).toBeVisible();
});

Then('the {string} size button should have the CSS class {string}', async function (this: ButtonWorld, size: string, cssClass: string) {
  const sizeButtons = {
    sm: this.buttonPage.smButton,
    md: this.buttonPage.mdButton,
    lg: this.buttonPage.lgButton,
  } as const;
  await expect(sizeButtons[size as keyof typeof sizeButtons]).toHaveClass(new RegExp(cssClass));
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
