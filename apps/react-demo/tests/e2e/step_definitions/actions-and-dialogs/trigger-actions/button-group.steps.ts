import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../../support/world';
import { ButtonGroupPage } from '../../../pages/ButtonGroupPage';

type ButtonGroupWorld = PlaywrightWorld & { buttonGroupPage: ButtonGroupPage };

// ── Given ─────────────────────────────────────────────────────────────────

Given('I navigate to the ButtonGroup demo page', async function (this: ButtonGroupWorld) {
  this.buttonGroupPage = new ButtonGroupPage(this.page);
  await this.buttonGroupPage.goto();
});

// ── When ──────────────────────────────────────────────────────────────────

When('the user clicks the {string} button in the text group', async function (this: ButtonGroupWorld, label: string) {
  const map = {
    Save: this.buttonGroupPage.saveButton,
    Cancel: this.buttonGroupPage.cancelButton,
    Delete: this.buttonGroupPage.deleteButton,
  } as const;
  await map[label as keyof typeof map].click();
});

// ── Then ──────────────────────────────────────────────────────────────────

Then('the text button group container should be visible', async function (this: ButtonGroupWorld) {
  await expect(this.buttonGroupPage.textGroupContainer).toBeVisible();
});

Then('the {string} button in the text group should be visible', async function (this: ButtonGroupWorld, label: string) {
  const map = {
    Save: this.buttonGroupPage.saveButton,
    Cancel: this.buttonGroupPage.cancelButton,
    Delete: this.buttonGroupPage.deleteButton,
  } as const;
  await expect(map[label as keyof typeof map]).toBeVisible();
});

Then('the icon toolbar group should be visible', async function (this: ButtonGroupWorld) {
  await expect(this.buttonGroupPage.toolbarGroup).toBeVisible();
});

Then('the {string} toolbar button should be visible', async function (this: ButtonGroupWorld, name: string) {
  const map = {
    bold: this.buttonGroupPage.boldButton,
    italic: this.buttonGroupPage.italicButton,
    underline: this.buttonGroupPage.underlineButton,
  } as const;
  await expect(map[name as keyof typeof map]).toBeVisible();
});

Then('the {string} alignment button should be visible', async function (this: ButtonGroupWorld, direction: string) {
  const map = {
    left: this.buttonGroupPage.alignLeft,
    center: this.buttonGroupPage.alignCenter,
    right: this.buttonGroupPage.alignRight,
  } as const;
  await expect(map[direction as keyof typeof map]).toBeVisible();
});

Then('the disabled button group container should be visible', async function (this: ButtonGroupWorld) {
  await expect(this.buttonGroupPage.disabledGroupContainer).toBeVisible();
});

Then('the disabled bold button should be disabled', async function (this: ButtonGroupWorld) {
  await expect(this.buttonGroupPage.disabledBoldButton).toBeDisabled();
});

Then('the disabled bold button should have attribute {string} with value {string}', async function (this: ButtonGroupWorld, attr: string, value: string) {
  await expect(this.buttonGroupPage.disabledBoldButton).toHaveAttribute(attr, value);
});

Then('the {string} grouped button should be visible', async function (this: ButtonGroupWorld, size: string) {
  const map = {
    small: this.buttonGroupPage.smallButton,
    medium: this.buttonGroupPage.mediumButton,
    large: this.buttonGroupPage.largeButton,
  } as const;
  await expect(map[size as keyof typeof map]).toBeVisible();
});

Then('the {string} color grouped button should be visible', async function (this: ButtonGroupWorld, color: string) {
  const map = {
    primary: this.buttonGroupPage.colorPrimaryButton,
    secondary: this.buttonGroupPage.colorSecondaryButton,
    danger: this.buttonGroupPage.colorDangerButton,
  } as const;
  await expect(map[color as keyof typeof map]).toBeVisible();
});

Then('the {string} color grouped button should have the CSS class {string}', async function (this: ButtonGroupWorld, color: string, cssClass: string) {
  const map = {
    primary: this.buttonGroupPage.colorPrimaryButton,
    secondary: this.buttonGroupPage.colorSecondaryButton,
    danger: this.buttonGroupPage.colorDangerButton,
  } as const;
  await expect(map[color as keyof typeof map]).toHaveClass(new RegExp(cssClass));
});

Then('the button group text section should have no accessibility violations', async function (this: ButtonGroupWorld) {
  const results = await new AxeBuilder({ page: this.page })
    .include('[data-testid="button-group-text-demo"]')
    .disableRules(['color-contrast'])
    .analyze();
  expect(results.violations).toEqual([]);
});
