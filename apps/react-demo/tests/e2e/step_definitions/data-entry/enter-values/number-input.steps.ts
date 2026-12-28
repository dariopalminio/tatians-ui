import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { DemoPage } from '../../../pages/DemoPage';
import { NumberInputPage } from '../../../pages/NumberInputPage';

// ── Reused generic steps for this feature ───────────────────────────────────
// "the element {string} should have attribute {string} with value {string}" → link.steps.ts
// "I navigate to the Home page"                                             → card.steps.ts
// "I open the sidebar if collapsed"                                         → code.steps.ts
// "I click the sidebar menu item {string}"                                  → code.steps.ts
// "the page heading {string} at level {int} should be visible"              → code.steps.ts

type NumberInputWorld = PlaywrightWorld & { numberInputPage: NumberInputPage };

Given('I navigate to the NumberInput demo page', async function (this: NumberInputWorld) {
  this.numberInputPage = new NumberInputPage(this.page);
  await this.numberInputPage.goto();
});

// Page-agnostic: also used by toast.feature.
Given('the user prefers reduced motion', async function (this: PlaywrightWorld) {
  await new DemoPage(this.page).preferReducedMotion();
});

// ── Actions ─────────────────────────────────────────────────────────────────

When('I increase the quantity {string} {int} time(s)', async function (this: NumberInputWorld, testId: string, times: number) {
  await this.numberInputPage.increase(testId, times);
});

When('I decrease the quantity {string} {int} time(s)', async function (this: NumberInputWorld, testId: string, times: number) {
  await this.numberInputPage.decrease(testId, times);
});

When('I type {string} into the quantity {string} and leave the field', async function (this: NumberInputWorld, text: string, testId: string) {
  await this.numberInputPage.typeAndLeave(testId, text);
});

When('I press {string} in the quantity {string}', async function (this: NumberInputWorld, key: string, testId: string) {
  await this.numberInputPage.pressKey(testId, key);
});

When('I scroll the mouse wheel up over the focused quantity {string}', async function (this: NumberInputWorld, testId: string) {
  await this.numberInputPage.wheelUp(testId);
});

// ── Assertions ──────────────────────────────────────────────────────────────

Then('the quantity {string} should show {string}', async function (this: NumberInputWorld, testId: string, value: string) {
  await expect(this.numberInputPage.field(testId)).toHaveValue(value);
});

Then('the last change emitted by {string} should be {string}', async function (this: NumberInputWorld, testId: string, value: string) {
  await expect(this.numberInputPage.lastChange(testId)).toHaveText(value);
});

Then('the increase button of {string} should be disabled', async function (this: NumberInputWorld, testId: string) {
  await expect(this.numberInputPage.incrementButton(testId)).toBeDisabled();
});

Then('the error message of {string} should be {string}', async function (this: NumberInputWorld, testId: string, message: string) {
  const helperText = await this.numberInputPage.helperText(testId);
  await expect(helperText).toBeVisible();
  await expect(helperText).toHaveText(message);
  await expect(this.numberInputPage.field(testId)).toHaveAttribute('aria-invalid', 'true');
});

Then('the quantity {string} should be as tall as the input {string}', async function (this: NumberInputWorld, testId: string, inputTestId: string) {
  const [quantityHeight, inputHeight] = [
    await this.numberInputPage.controlHeight(testId),
    await this.numberInputPage.inputHeight(inputTestId),
  ];
  expect(quantityHeight).toBeGreaterThan(0);
  expect(quantityHeight).toBe(inputHeight);
});

Then('the quantity {string} should have no transitions', async function (this: NumberInputWorld, testId: string) {
  expect(await this.numberInputPage.transitionDurations(testId)).toEqual(['0s', '0s']);
});
