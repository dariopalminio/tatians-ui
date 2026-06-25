import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

Given('I navigate to the Select demo page', async function (this: PlaywrightWorld) {
  await gotoWithRetry(this.page, '/select');
});

When('I click the simple select trigger', async function (this: PlaywrightWorld) {
  const trigger = this.page.getByTestId('demo-select-simple').getByRole('combobox');
  await trigger.click();
});

Then('the first listbox should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByRole('listbox').first()).toBeVisible();
});

Then('no listbox should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByRole('listbox')).not.toBeVisible();
});

When('I click the option {string}', async function (this: PlaywrightWorld, name: string) {
  await this.page.getByRole('option', { name }).click();
});

Then('the simple select trigger should have text {string}', async function (this: PlaywrightWorld, text: string) {
  const trigger = this.page.getByTestId('demo-select-simple').getByRole('combobox');
  await expect(trigger).toHaveText(text);
});

When('I click the multiple select trigger', async function (this: PlaywrightWorld) {
  const trigger = this.page.getByTestId('demo-select-multiple').getByRole('combobox');
  await trigger.click();
});

When('I click the listbox option {string}', async function (this: PlaywrightWorld, name: string) {
  const listbox = this.page.getByRole('listbox');
  await listbox.getByRole('option', { name }).click();
});

Then('the listbox should still be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByRole('listbox')).toBeVisible();
});

Then('the multiple select trigger should contain {string}', async function (this: PlaywrightWorld, text: string) {
  const trigger = this.page.getByTestId('demo-select-multiple').getByRole('combobox');
  await expect(trigger).toContainText(text);
});

When('I click the sections select trigger', async function (this: PlaywrightWorld) {
  const trigger = this.page.getByTestId('demo-select-sections').getByRole('combobox');
  await trigger.click();
});

Then('the section heading {string} should be visible', async function (this: PlaywrightWorld, name: string) {
  await expect(this.page.getByText(name)).toBeVisible();
});

Then('the sections select trigger should have text {string}', async function (this: PlaywrightWorld, text: string) {
  const trigger = this.page.getByTestId('demo-select-sections').getByRole('combobox');
  await expect(trigger).toHaveText(text);
});

When('I click the dynamic select trigger', async function (this: PlaywrightWorld) {
  const trigger = this.page.getByTestId('demo-select-dynamic').getByRole('combobox');
  await trigger.click();
});

Then('the dynamic listbox should have {int} options', async function (this: PlaywrightWorld, count: number) {
  const listbox = this.page.getByTestId('demo-select-dynamic').getByRole('listbox');
  await expect(listbox.getByRole('option')).toHaveCount(count);
});

When('I close the dynamic listbox with Escape', async function (this: PlaywrightWorld) {
  const listbox = this.page.getByTestId('demo-select-dynamic').getByRole('listbox');
  await this.page.keyboard.press('Escape');
  await expect(listbox).not.toBeVisible();
});

When('I click the {string} button', async function (this: PlaywrightWorld, name: string) {
  await this.page.getByRole('button', { name }).click();
});

When('I click the control button {string}', async function (this: PlaywrightWorld, name: string) {
  await this.page.getByRole('button', { name, exact: true }).click();
});

Then('the controlled select trigger should have text {string}', async function (this: PlaywrightWorld, text: string) {
  const trigger = this.page.getByTestId('demo-select-controlled').getByRole('combobox');
  await expect(trigger).toHaveText(text);
});

When('I click the external open toggle', async function (this: PlaywrightWorld) {
  await this.page.getByTestId('demo-external-open-toggle').click();
});

Then('the controlled-open listbox should be visible', async function (this: PlaywrightWorld) {
  const controlledSelect = this.page.getByTestId('demo-select-controlled-open');
  await expect(controlledSelect.getByRole('listbox')).toBeVisible();
});

Then('the controlled-open listbox should not be visible', async function (this: PlaywrightWorld) {
  const controlledSelect = this.page.getByTestId('demo-select-controlled-open');
  await expect(controlledSelect.getByRole('listbox')).not.toBeVisible();
});

Then('the simple select trigger should have attribute {string} with value {string}', async function (this: PlaywrightWorld, attr: string, value: string) {
  const trigger = this.page.getByTestId('demo-select-simple').getByRole('combobox');
  await expect(trigger).toHaveAttribute(attr, value);
});

Then('at least one option with role {string} should be visible', async function (this: PlaywrightWorld, role: string) {
  await expect(this.page.getByRole(role as 'option').first()).toBeVisible();
});

When('I focus the simple select trigger', async function (this: PlaywrightWorld) {
  const trigger = this.page.getByTestId('demo-select-simple').getByRole('combobox');
  await trigger.focus();
});

When('I press the ArrowDown key', async function (this: PlaywrightWorld) {
  await this.page.keyboard.press('ArrowDown');
});

When('I press the Escape key', async function (this: PlaywrightWorld) {
  await this.page.keyboard.press('Escape');
});

Then('the first listbox should not be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByRole('listbox')).not.toBeVisible();
});
