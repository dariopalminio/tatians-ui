import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

Given('I navigate to the Skeleton demo page', async function (this: PlaywrightWorld) {
  await gotoWithRetry(this.page, '/skeleton');
});

Then('the skeleton {string} should be visible', async function (this: PlaywrightWorld, testId: string) {
  await expect(this.page.getByTestId(testId)).toBeVisible();
});

Then('the skeleton {string} should have attribute {string} with value {string}', async function (this: PlaywrightWorld, testId: string, attr: string, value: string) {
  await expect(this.page.getByTestId(testId)).toHaveAttribute(attr, value);
});

Then('the skeleton {string} should have the CSS class {string}', async function (this: PlaywrightWorld, testId: string, cssClass: string) {
  await expect(this.page.getByTestId(testId)).toHaveClass(new RegExp(cssClass));
});

Then('the skeleton {string} should not have the CSS class {string}', async function (this: PlaywrightWorld, testId: string, cssClass: string) {
  await expect(this.page.getByTestId(testId)).not.toHaveClass(new RegExp(cssClass));
});

Then('the skeleton {string} should contain text {string}', async function (this: PlaywrightWorld, testId: string, text: string) {
  await expect(this.page.getByTestId(testId).getByText(text)).toBeVisible();
});

When('I click the toggle button {string}', async function (this: PlaywrightWorld, testId: string) {
  await this.page.getByTestId(testId).click();
});

When('I wait {int} milliseconds', async function (this: PlaywrightWorld, ms: number) {
  await this.page.waitForTimeout(ms);
});

Then('at least one skeleton element with data-loaded attribute should be visible', async function (this: PlaywrightWorld) {
  const skeletons = this.page.locator('[data-loaded]');
  const count = await skeletons.count();
  expect(count).toBeGreaterThan(0);
});

Then('at least one loaded skeleton element should be visible', async function (this: PlaywrightWorld) {
  const loaded = this.page.locator("[data-loaded='true']");
  await expect(loaded.first()).toBeVisible();
});
