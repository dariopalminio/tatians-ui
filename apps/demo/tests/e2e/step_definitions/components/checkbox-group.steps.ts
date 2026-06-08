import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../support/world';
import { CheckboxGroupPage } from '../../pages/CheckboxGroupPage';

type CheckboxGroupWorld = PlaywrightWorld & { checkboxGroupPage: CheckboxGroupPage };

Given('I navigate to the CheckboxGroup demo page', async function (this: CheckboxGroupWorld) {
  this.checkboxGroupPage = new CheckboxGroupPage(this.page);
  await this.checkboxGroupPage.goto();
});

Then('the cities checkbox group should be visible', async function (this: CheckboxGroupWorld) {
  await expect(this.checkboxGroupPage.citiesGroup).toBeVisible();
});

Then('the cities checkbox group should have {int} checkboxes', async function (this: CheckboxGroupWorld, count: number) {
  await expect(
    this.checkboxGroupPage.citiesGroup.locator('input[type="checkbox"]')
  ).toHaveCount(count);
});

Then('the London checkbox should not be checked', async function (this: CheckboxGroupWorld) {
  const input = this.checkboxGroupPage.getCityCheckboxInput(this.checkboxGroupPage.cityLondon);
  await expect(input).not.toBeChecked();
});

When('I click the London checkbox', async function (this: CheckboxGroupWorld) {
  await this.checkboxGroupPage.cityLondon.click();
});

Then('the London checkbox should be checked', async function (this: CheckboxGroupWorld) {
  const input = this.checkboxGroupPage.getCityCheckboxInput(this.checkboxGroupPage.cityLondon);
  await expect(input).toBeChecked();
});

Then('the vertical checkbox group should be visible', async function (this: CheckboxGroupWorld) {
  await expect(this.checkboxGroupPage.verticalGroup).toBeVisible();
});

Then('the horizontal checkbox group should be visible', async function (this: CheckboxGroupWorld) {
  await expect(this.checkboxGroupPage.horizontalGroup).toBeVisible();
});

Then('all 6 checkbox group color variants should be visible', async function (this: CheckboxGroupWorld, dataTable: DataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    await expect(this.checkboxGroupPage.getColorGroup(row['color'])).toBeVisible();
  }
});

Then('the disabled checkbox group should be visible', async function (this: CheckboxGroupWorld) {
  await expect(this.checkboxGroupPage.disabledGroup).toBeVisible();
});

Then('the disabled checkbox group should have attribute {string} with value {string}', async function (this: CheckboxGroupWorld, attr: string, value: string) {
  await expect(this.checkboxGroupPage.disabledGroup).toHaveAttribute(attr, value);
});

Then('the first checkbox in the disabled group should not change state on click', async function (this: CheckboxGroupWorld) {
  const firstCheckbox = this.checkboxGroupPage.getDisabledGroupCheckboxes().first();
  const wasChecked = await firstCheckbox.isChecked();
  await firstCheckbox.click({ force: true });
  await expect(firstCheckbox).toHaveJSProperty('checked', wasChecked);
});

Then('the validation checkbox group should be visible', async function (this: CheckboxGroupWorld) {
  await expect(this.checkboxGroupPage.validationGroup).toBeVisible();
});

Then('the error message {string} should be visible', async function (this: CheckboxGroupWorld, message: string) {
  await expect(this.checkboxGroupPage.page.getByText(message)).toBeVisible();
});

Then('the checkbox group cities section should have no accessibility violations', async function (this: CheckboxGroupWorld) {
  const results = await new AxeBuilder({ page: this.checkboxGroupPage.page })
    .include('[data-testid="checkbox-group-demo-cities"]')
    .disableRules(['color-contrast'])
    .analyze();
  expect(results.violations).toEqual([]);
});
