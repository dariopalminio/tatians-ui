import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';

Given('I navigate to the Tooltip demo page', async function (this: PlaywrightWorld) {
  await this.page.goto('/tooltip');
  await this.page.waitForSelector('.ui-tooltip', { timeout: 5000 });
});

Then('the heading matching {string} should be visible', async function (this: PlaywrightWorld, text: string) {
  await expect(this.page.getByRole('heading', { name: new RegExp(text, 'i') })).toBeVisible();
});

When('I hover over the first tooltip trigger', async function (this: PlaywrightWorld) {
  const firstTrigger = this.page.locator('.ui-tooltip').first();
  await firstTrigger.hover();
});

Then('the first tooltip should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByRole('tooltip').first()).toBeVisible({ timeout: 2000 });
});

Then('the first tooltip should not be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByRole('tooltip').first()).not.toBeVisible({ timeout: 2000 });
});

When('I move the mouse away from the trigger', async function (this: PlaywrightWorld) {
  await this.page.mouse.move(0, 0);
});

Then('the first tooltip should have the CSS class {string}', async function (this: PlaywrightWorld, cssClass: string) {
  await expect(this.page.getByRole('tooltip').first()).toHaveClass(new RegExp(cssClass));
});

Then('a tooltip content element with testId ending in {string} should be visible', async function (this: PlaywrightWorld, suffix: string) {
  const content = this.page.locator(`[data-testid$='${suffix}']`).first();
  await expect(content).toBeVisible({ timeout: 2000 });
});

When('I hover over the trigger in the disabled section', async function (this: PlaywrightWorld) {
  const disabledSection = this.page.getByText('Disabled').last();
  await disabledSection.scrollIntoViewIfNeeded();

  const disabledWrapper = this.page
    .locator('section')
    .filter({ hasText: 'Disabled' })
    .locator('.ui-tooltip')
    .first();

  if (await disabledWrapper.isVisible()) {
    await disabledWrapper.hover();
    await this.page.waitForTimeout(300);
  }
});

Then('no tooltip should be visible', async function (this: PlaywrightWorld) {
  const tooltips = this.page.getByRole('tooltip');
  await expect(tooltips).toHaveCount(0);
});

Then('the first tooltip should have attribute {string} with value {string}', async function (this: PlaywrightWorld, attr: string, value: string) {
  await expect(this.page.getByRole('tooltip').first()).toHaveAttribute(attr, value);
});

Then('the first tooltip should have a non-empty id attribute', async function (this: PlaywrightWorld) {
  const tooltip = this.page.getByRole('tooltip').first();
  const id = await tooltip.getAttribute('id');
  expect(id).toBeTruthy();
});
