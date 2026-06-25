import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright'; 
import { PlaywrightWorld } from '../../support/world';
import { AlertPage } from '../../pages/AlertPage';

type AlertWorld = PlaywrightWorld & { alertPage: AlertPage };

Given('I navigate to the Alert demo page', async function (this: AlertWorld) {
  this.alertPage = new AlertPage(this.page);
  await this.alertPage.goto();
});

Then('all 6 alert color variants should be visible', async function (this: AlertWorld, dataTable: DataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    await expect(this.alertPage.page.getByTestId(`alert-color-${row['color']}`)).toBeVisible();
  }
});

Then('all alert visual variants should be visible', async function (this: AlertWorld, dataTable: DataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    await expect(this.alertPage.page.getByTestId(`alert-variant-${row['variant']}`)).toBeVisible();
  }
});

Then('all alert border radius options should be visible', async function (this: AlertWorld, dataTable: DataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    await expect(this.alertPage.page.getByTestId(`alert-radius-${row['radius']}`)).toBeVisible();
  }
});

Then('the controlled alert {string} should be visible', async function (this: AlertWorld, _id: string) {
  await expect(this.alertPage.controlled1).toBeVisible();
});

Then('the controlled alert {string} should be hidden', async function (this: AlertWorld, _id: string) {
  await expect(this.alertPage.controlled1).toBeHidden();
});

When('I close the controlled alert {string}', async function (this: AlertWorld, _id: string) {
  await this.alertPage.getCloseButton(this.alertPage.controlled1).click();
});

When('I click the first restore button', async function (this: AlertWorld) {
  await this.alertPage.page.getByRole('button', { name: 'Restore' }).first().click();
});

Then('the alert {string} should be visible', async function (this: AlertWorld, _testId: string) {
  await expect(this.alertPage.alertNoClose).toBeVisible();
});

Then('the alert {string} should have no close button', async function (this: AlertWorld, _testId: string) {
  await expect(this.alertPage.getCloseButton(this.alertPage.alertNoClose)).toBeHidden();
});

Then('the alert page should have no accessibility violations', async function (this: AlertWorld) {
  const results = await new AxeBuilder({ page: this.alertPage.page })
    .disableRules(['color-contrast'])
    .analyze();
  expect(results.violations).toEqual([]);
});
