import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { SkeletonPage } from '../../../pages/SkeletonPage';

type SkeletonWorld = PlaywrightWorld & { skeletonPage: SkeletonPage };

Given('I navigate to the Skeleton demo page', async function (this: SkeletonWorld) {
  this.skeletonPage = new SkeletonPage(this.page);
  await this.skeletonPage.goto();
});

Then('the skeleton {string} should be visible', async function (this: SkeletonWorld, testId: string) {
  await expect(this.skeletonPage.skeleton(testId)).toBeVisible();
});

Then('the skeleton {string} should have attribute {string} with value {string}', async function (this: SkeletonWorld, testId: string, attr: string, value: string) {
  await expect(this.skeletonPage.skeleton(testId)).toHaveAttribute(attr, value);
});

Then('the skeleton {string} should have the CSS class {string}', async function (this: SkeletonWorld, testId: string, cssClass: string) {
  await expect(this.skeletonPage.skeleton(testId)).toHaveClass(new RegExp(cssClass));
});

Then('the skeleton {string} should not have the CSS class {string}', async function (this: SkeletonWorld, testId: string, cssClass: string) {
  await expect(this.skeletonPage.skeleton(testId)).not.toHaveClass(new RegExp(cssClass));
});

Then('the skeleton {string} should contain text {string}', async function (this: SkeletonWorld, testId: string, text: string) {
  await expect(this.skeletonPage.skeletonText(testId, text)).toBeVisible();
});

When('I click the toggle button {string}', async function (this: SkeletonWorld, testId: string) {
  await this.skeletonPage.clickToggle(testId);
});

When('I wait {int} milliseconds', async function (this: SkeletonWorld, ms: number) {
  await this.skeletonPage.waitFor(ms);
});

Then('at least one skeleton element with data-loaded attribute should be visible', async function (this: SkeletonWorld) {
  expect(await this.skeletonPage.countElementsWithLoadedState()).toBeGreaterThan(0);
});

Then('at least one loaded skeleton element should be visible', async function (this: SkeletonWorld) {
  await expect(this.skeletonPage.loadedElements.first()).toBeVisible();
});
