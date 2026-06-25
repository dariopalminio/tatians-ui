import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../support/world';
import { CheckboxPage } from '../../pages/CheckboxPage';

type CheckboxWorld = PlaywrightWorld & { checkboxPage: CheckboxPage };

Given('I navigate to the Checkbox demo page', async function (this: CheckboxWorld) {
  this.checkboxPage = new CheckboxPage(this.page);
  await this.checkboxPage.goto();
});

Then('the interactive checkbox should be visible', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.interactiveCheckbox).toBeVisible();
});

Then('the interactive checkbox should not be checked', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.interactiveCheckbox).not.toBeChecked();
});

Then('the interactive checkbox should be checked', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.interactiveCheckbox).toBeChecked();
});

Then('the interactive checkbox should be enabled', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.interactiveCheckbox).toBeEnabled();
});

When('I click the interactive checkbox', async function (this: CheckboxWorld) {
  await this.checkboxPage.toggleInteractiveCheckbox();
});

When('I press Space on the interactive checkbox', async function (this: CheckboxWorld) {
  await this.checkboxPage.focusAndPressSpace(this.checkboxPage.interactiveCheckbox);
});

Then('the disabled unchecked checkbox should be visible', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.disabledUncheckedCheckbox).toBeVisible();
});

Then('the disabled unchecked checkbox should be disabled', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.disabledUncheckedCheckbox).toBeDisabled();
});

Then('the disabled unchecked checkbox should not be checked', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.disabledUncheckedCheckbox).not.toBeChecked();
});

When('I force-click the disabled unchecked checkbox', async function (this: CheckboxWorld) {
  await this.checkboxPage.disabledUncheckedCheckbox.click({ force: true });
});

Then('the small checkbox should be visible', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.smallCheckbox).toBeVisible();
});

Then('the medium checkbox should be visible', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.mediumCheckbox).toBeVisible();
});

Then('the large checkbox should be visible', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.largeCheckbox).toBeVisible();
});

Then('the primary color checkbox should be visible', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.primaryColorCheckbox).toBeVisible();
});

Then('the primary color checkbox should be enabled', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.primaryColorCheckbox).toBeEnabled();
});

Then('the primary color checkbox should be checked', async function (this: CheckboxWorld) {
  await expect(this.checkboxPage.primaryColorCheckbox).toBeChecked();
});

When('I ensure line-through mode is enabled', async function (this: CheckboxWorld) {
  const isDisableChecked = await this.checkboxPage.disableToggle.isChecked();
  if (isDisableChecked) {
    await this.checkboxPage.disableToggle.click();
  }
  const isLineThroughChecked = await this.checkboxPage.lineThroughToggle.isChecked();
  if (!isLineThroughChecked) {
    await this.checkboxPage.lineThroughToggle.click();
  }
});

Then('the interactive checkbox label should have line-through text decoration', async function (this: CheckboxWorld) {
  const label = this.checkboxPage.page.getByText('Interactive Checkbox');
  await expect(label).toHaveCSS('text-decoration-line', 'line-through');
});

Then('the checkbox page should have no accessibility violations', async function (this: CheckboxWorld) {
  const results = await new AxeBuilder({ page: this.checkboxPage.page })
    .disableRules(['color-contrast'])
    .analyze();
  expect(results.violations).toEqual([]);
});
