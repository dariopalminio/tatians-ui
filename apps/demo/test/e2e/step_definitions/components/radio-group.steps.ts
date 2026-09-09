import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../support/world';
import { DemoPage } from '../../pages/DemoPage';
import { RadioGroupPage } from '../../pages/RadioGroupPage';

type RadioGroupWorld = PlaywrightWorld & { radioGroupPage: RadioGroupPage };

Given('I navigate to the RadioGroup demo page', async function (this: RadioGroupWorld) {
  this.radioGroupPage = new RadioGroupPage(this.page);
  await this.radioGroupPage.goto();
});

Then('the radio group playground should be visible', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.playgroundGroup).toBeVisible();
});

Then('the monthly option should be visible', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.monthlyOption).toBeVisible();
});

Then('the annual option should be visible', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.annualOption).toBeVisible();
});

Then('the lifetime option should be visible', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.lifetimeOption).toBeVisible();
});

When('I select the annual radio option', async function (this: RadioGroupWorld) {
  await this.radioGroupPage.getRadioInput(this.radioGroupPage.annualOption).click();
});

Then('the annual radio option should be checked', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.getRadioInput(this.radioGroupPage.annualOption)).toBeChecked();
});

Then('the monthly radio option should not be checked', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.getRadioInput(this.radioGroupPage.monthlyOption)).not.toBeChecked();
});

// Generic text assertion, shared with the select feature
Then('the text {string} should be visible', async function (this: PlaywrightWorld, text: string) {
  await expect(new DemoPage(this.page).textContent(text)).toBeVisible();
});

Then('the vertical radio group should be visible', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.verticalGroup).toBeVisible();
});

Then('the vertical radio group should have at least one radio input', async function (this: RadioGroupWorld) {
  await expect(
    this.radioGroupPage.verticalGroup.locator('input[type="radio"]').first()
  ).toBeVisible();
});

Then('the horizontal radio group should be visible', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.horizontalGroup).toBeVisible();
});

Then('the horizontal radio group should have at least one radio input', async function (this: RadioGroupWorld) {
  await expect(
    this.radioGroupPage.horizontalGroup.locator('input[type="radio"]').first()
  ).toBeVisible();
});

Then('the disabled radio group should be visible', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.disabledGroup).toBeVisible();
});

Then('the first radio in the disabled group should be disabled', async function (this: RadioGroupWorld) {
  const firstRadio = this.radioGroupPage.disabledGroup.locator('input[type="radio"]').first();
  await expect(firstRadio).toBeDisabled();
});

Then('the readonly radio group should be visible', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.readonlyGroup).toBeVisible();
});

Then('at least one radio in the readonly group should be checked', async function (this: RadioGroupWorld) {
  const radios = this.radioGroupPage.readonlyGroup.locator('input[type="radio"]');
  const count = await radios.count();
  let hasChecked = false;
  for (let i = 0; i < count; i++) {
    if (await radios.nth(i).isChecked()) {
      hasChecked = true;
      break;
    }
  }
  expect(hasChecked).toBe(true);
});

Then('the invalid radio group should be visible', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.invalidGroup).toBeVisible();
});

Then('the render-prop radio group should be visible', async function (this: RadioGroupWorld) {
  await expect(this.radioGroupPage.renderPropGroup).toBeVisible();
});

Then('the render-prop group should have at least one radio input', async function (this: RadioGroupWorld) {
  await expect(
    this.radioGroupPage.renderPropGroup.locator('input[type="radio"]').first()
  ).toBeVisible();
});

Then('the radio group demo section should have no accessibility violations', async function (this: RadioGroupWorld) {
  const results = await new AxeBuilder({ page: this.radioGroupPage.page })
    .include('[data-testid="radio-group-demo"]')
    .disableRules(['color-contrast'])
    .analyze();
  expect(results.violations).toEqual([]);
});
