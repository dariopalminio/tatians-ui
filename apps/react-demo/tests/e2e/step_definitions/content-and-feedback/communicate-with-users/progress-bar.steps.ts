import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { ProgressBarPage } from '../../../pages/ProgressBarPage';

// ── Reused generic Then steps for this feature ──────────────────────────────
// "the element {string} should be visible"                                  → link.steps.ts
// "the element {string} should have the CSS class {string}"                 → link.steps.ts
// "the element {string} should have attribute {string} with value {string}" → link.steps.ts

type ProgressBarWorld = PlaywrightWorld & { progressBarPage: ProgressBarPage };

/** Tolerance in percentage points when comparing the fill width against the track width */
const FILL_RATIO_TOLERANCE = 3;

Given('I navigate to the ProgressBar demo page', async function (this: ProgressBarWorld) {
  this.progressBarPage = new ProgressBarPage(this.page);
  await this.progressBarPage.goto();
});

When('I increase the interactive progress bar value', async function (this: ProgressBarWorld) {
  await this.progressBarPage.increaseValue();
});

Then('the progress bar {string} should expose the custom property {string} with value {string}', async function (this: ProgressBarWorld, testId: string, property: string, value: string) {
  expect(await this.progressBarPage.customProperty(testId, property)).toBe(value);
});

Then('the output of the progress bar {string} should show {string}', async function (this: ProgressBarWorld, testId: string, text: string) {
  await expect(this.progressBarPage.output(testId)).toHaveText(text);
});

Then('the fill of the progress bar {string} should occupy about {int} percent of its track', async function (this: ProgressBarWorld, testId: string, expected: number) {
  const ratio = await this.progressBarPage.fillRatioPercent(testId);
  expect(ratio).toBeGreaterThanOrEqual(expected - FILL_RATIO_TOLERANCE);
  expect(ratio).toBeLessThanOrEqual(expected + FILL_RATIO_TOLERANCE);
});

Then('the progress bar {string} should show no visible text', async function (this: ProgressBarWorld, testId: string) {
  expect(await this.progressBarPage.visibleText(testId)).toBe('');
});

Then('the fill of the progress bar {string} should animate its width with a CSS transition', async function (this: ProgressBarWorld, testId: string) {
  const transition = await this.progressBarPage.fillTransition(testId);
  expect(transition.property).toMatch(/width|all/);
  expect(transition.duration).not.toBe('0s');
});
