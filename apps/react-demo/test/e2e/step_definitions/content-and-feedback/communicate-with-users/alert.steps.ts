import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../../support/world';
import { AlertPage } from '../../../pages/AlertPage';

type AlertWorld = PlaywrightWorld & { alertPage: AlertPage };

Given('I navigate to the Alert demo page', async function (this: AlertWorld) {
  this.alertPage = new AlertPage(this.page);
  await this.alertPage.goto();
});

Then('all 6 alert color variants should be visible', async function (this: AlertWorld, dataTable: DataTable) {
  for (const row of dataTable.hashes()) {
    await expect(this.alertPage.colorVariant(row['color'])).toBeVisible();
  }
});

Then('all alert visual variants should be visible', async function (this: AlertWorld, dataTable: DataTable) {
  for (const row of dataTable.hashes()) {
    await expect(this.alertPage.visualVariant(row['variant'])).toBeVisible();
  }
});

Then('all alert border radius options should be visible', async function (this: AlertWorld, dataTable: DataTable) {
  for (const row of dataTable.hashes()) {
    await expect(this.alertPage.radiusVariant(row['radius'])).toBeVisible();
  }
});

Then('the controlled alert {string} should be visible', async function (this: AlertWorld, id: string) {
  await expect(this.alertPage.alert(id)).toBeVisible();
});

Then('the controlled alert {string} should be hidden', async function (this: AlertWorld, id: string) {
  await expect(this.alertPage.alert(id)).toBeHidden();
});

When('I close the controlled alert {string}', async function (this: AlertWorld, id: string) {
  await this.alertPage.closeAlert(id);
});

When('I restore the controlled alert {string}', async function (this: AlertWorld, id: string) {
  await this.alertPage.restoreAlert(id);
});

Then('the alert {string} should be visible', async function (this: AlertWorld, id: string) {
  await expect(this.alertPage.alert(id)).toBeVisible();
});

Then('the alert {string} should have no close button', async function (this: AlertWorld, id: string) {
  await expect(this.alertPage.getCloseButton(this.alertPage.alert(id))).toBeHidden();
});

Then('the alert page should have no accessibility violations', async function (this: AlertWorld) {
  const results = await new AxeBuilder({ page: this.page })
    .disableRules(['color-contrast'])
    .analyze();
  expect(results.violations).toEqual([]);
});
