import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { LabelPage } from '../../../pages/LabelPage';

// ── Reused generic Then steps for this feature ──────────────────────────────
// "the element {string} should be visible"                                  → link.steps.ts
// "the element {string} should have the CSS class {string}"                 → link.steps.ts
// "the element {string} should have text {string}"                          → link.steps.ts
// "the element {string} should have attribute {string} with value {string}" → link.steps.ts

type LabelWorld = PlaywrightWorld & { labelPage: LabelPage };

Given('I navigate to the Label demo page', async function (this: LabelWorld) {
  this.labelPage = new LabelPage(this.page);
  await this.labelPage.goto();
});

Then('the required indicator of the label {string} should be visible', async function (this: LabelWorld, testId: string) {
  await expect(this.labelPage.requiredIndicator(testId)).toBeVisible();
});

Then('the required indicator of the label {string} should have attribute {string} with value {string}', async function (this: LabelWorld, testId: string, attr: string, value: string) {
  await expect(this.labelPage.requiredIndicator(testId)).toHaveAttribute(attr, value);
});

Then('the label {string} should render no required indicator', async function (this: LabelWorld, testId: string) {
  expect(await this.labelPage.requiredIndicatorCount(testId)).toBe(0);
});

Then('the label {string} should render in a different colour than the label {string}', async function (this: LabelWorld, testId: string, referenceTestId: string) {
  const [color, referenceColor] = [
    await this.labelPage.computedColor(testId),
    await this.labelPage.computedColor(referenceTestId),
  ];
  expect(color).not.toBe(referenceColor);
});
