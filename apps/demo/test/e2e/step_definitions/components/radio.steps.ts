import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../support/world';
import { RadioPage } from '../../pages/RadioPage';

type RadioWorld = PlaywrightWorld & { radioPage: RadioPage };

Given('I navigate to the Radio demo page', async function (this: RadioWorld) {
  this.radioPage = new RadioPage(this.page);
  await this.radioPage.goto();
});

Then('the radio heading should be visible', async function (this: RadioWorld) {
  await expect(this.radioPage.heading).toBeVisible();
});

Then('the monthly radio should be visible', async function (this: RadioWorld) {
  await expect(this.radioPage.monthlyRadioRoot).toBeVisible();
});

Then('the annual radio should be visible', async function (this: RadioWorld) {
  await expect(this.radioPage.annualRadioRoot).toBeVisible();
});

Then('the lifetime radio should be visible', async function (this: RadioWorld) {
  await expect(this.radioPage.lifetimeRadioRoot).toBeVisible();
});

Then('the monthly radio should be checked', async function (this: RadioWorld) {
  await expect(this.radioPage.monthlyRadio).toBeChecked();
});

Then('the annual radio should not be checked', async function (this: RadioWorld) {
  await expect(this.radioPage.annualRadio).not.toBeChecked();
});

Then('the annual radio should be checked', async function (this: RadioWorld) {
  await expect(this.radioPage.annualRadio).toBeChecked();
});

Then('the monthly radio should not be checked', async function (this: RadioWorld) {
  await expect(this.radioPage.monthlyRadio).not.toBeChecked();
});

Then('the lifetime radio should not be checked', async function (this: RadioWorld) {
  await expect(this.radioPage.lifetimeRadio).not.toBeChecked();
});

Then('the selected value should show {string}', async function (this: RadioWorld, value: string) {
  await expect(this.radioPage.selectedValue).toHaveText(value);
});

When('I select the {string} plan', async function (this: RadioWorld, plan: string) {
  await this.radioPage.selectPlan(plan as 'monthly' | 'annual' | 'lifetime');
});

When('I enable disabled state from playground controls', async function (this: RadioWorld) {
  await this.radioPage.setDisabled(true);
});

Then('the monthly radio should be disabled', async function (this: RadioWorld) {
  await expect(this.radioPage.monthlyRadio).toBeDisabled();
});

Then('the annual radio should be disabled', async function (this: RadioWorld) {
  await expect(this.radioPage.annualRadio).toBeDisabled();
});

Then('the lifetime radio should be disabled', async function (this: RadioWorld) {
  await expect(this.radioPage.lifetimeRadio).toBeDisabled();
});

Then('the monthly radio root should have attribute {string} with value {string}', async function (this: RadioWorld, attr: string, value: string) {
  await expect(this.radioPage.monthlyRadioRoot).toHaveAttribute(attr, value);
});

Then('the annual radio root should have attribute {string} with value {string}', async function (this: RadioWorld, attr: string, value: string) {
  await expect(this.radioPage.annualRadioRoot).toHaveAttribute(attr, value);
});

When('I enable readonly state from playground controls', async function (this: RadioWorld) {
  await this.radioPage.setReadOnly(true);
});

When('I click the annual radio root', async function (this: RadioWorld) {
  await this.radioPage.annualRadioRoot.click();
});

Then('the radio page should have no accessibility violations', async function (this: RadioWorld) {
  const results = await new AxeBuilder({ page: this.radioPage.page })
    .include("[data-testid='radio-page']")
    .analyze();
  expect(results.violations).toEqual([]);
});
