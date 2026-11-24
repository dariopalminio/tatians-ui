import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { DemoPage } from '../../../pages/DemoPage';
import { SelectPage } from '../../../pages/SelectPage';

type SelectWorld = PlaywrightWorld & { selectPage: SelectPage };

Given('I navigate to the Select demo page', async function (this: SelectWorld) {
  this.selectPage = new SelectPage(this.page);
  await this.selectPage.goto();
});

// ── Simple select ───────────────────────────────────────────────────────────

When('I click the simple select trigger', async function (this: SelectWorld) {
  await this.selectPage.openSelect('simple');
});

Then('the first listbox should be visible', async function (this: SelectWorld) {
  await expect(this.selectPage.firstListbox).toBeVisible();
});

Then('no listbox should be visible', async function (this: SelectWorld) {
  await expect(this.selectPage.listboxes).not.toBeVisible();
});

When('I click the option {string}', async function (this: SelectWorld, name: string) {
  await this.selectPage.chooseOption(name);
});

Then('the simple select trigger should have text {string}', async function (this: SelectWorld, text: string) {
  await expect(this.selectPage.trigger('simple')).toHaveText(text);
});

// ── Multiple select ─────────────────────────────────────────────────────────

When('I click the multiple select trigger', async function (this: SelectWorld) {
  await this.selectPage.openSelect('multiple');
});

When('I click the listbox option {string}', async function (this: SelectWorld, name: string) {
  await this.selectPage.chooseListboxOption(name);
});

Then('the listbox should still be visible', async function (this: SelectWorld) {
  await expect(this.selectPage.listboxes).toBeVisible();
});

Then('the multiple select trigger should contain {string}', async function (this: SelectWorld, text: string) {
  await expect(this.selectPage.trigger('multiple')).toContainText(text);
});

// ── Sections select ─────────────────────────────────────────────────────────

When('I click the sections select trigger', async function (this: SelectWorld) {
  await this.selectPage.openSelect('sections');
});

Then('the section heading {string} should be visible', async function (this: SelectWorld, name: string) {
  await expect(this.selectPage.sectionHeading(name)).toBeVisible();
});

Then('the sections select trigger should have text {string}', async function (this: SelectWorld, text: string) {
  await expect(this.selectPage.trigger('sections')).toHaveText(text);
});

// ── Dynamic select ──────────────────────────────────────────────────────────

When('I click the dynamic select trigger', async function (this: SelectWorld) {
  await this.selectPage.openSelect('dynamic');
});

Then('the dynamic listbox should have {int} options', async function (this: SelectWorld, count: number) {
  await expect(this.selectPage.dynamicListboxOptions).toHaveCount(count);
});

When('I close the dynamic listbox with Escape', async function (this: SelectWorld) {
  await this.selectPage.closeDynamicListboxWithEscape();
});

// ── Controlled select ───────────────────────────────────────────────────────

When('I click the {string} button', async function (this: SelectWorld, name: string) {
  await this.selectPage.clickButton(name);
});

When('I click the control button {string}', async function (this: SelectWorld, name: string) {
  await this.selectPage.clickButton(name, true);
});

Then('the controlled select trigger should have text {string}', async function (this: SelectWorld, text: string) {
  await expect(this.selectPage.trigger('controlled')).toHaveText(text);
});

When('I click the external open toggle', async function (this: SelectWorld) {
  await this.selectPage.clickExternalOpenToggle();
});

Then('the controlled-open listbox should be visible', async function (this: SelectWorld) {
  await expect(this.selectPage.controlledOpenListbox).toBeVisible();
});

Then('the controlled-open listbox should not be visible', async function (this: SelectWorld) {
  await expect(this.selectPage.controlledOpenListbox).not.toBeVisible();
});

// ── Accessibility & keyboard ────────────────────────────────────────────────

Then('the simple select trigger should have attribute {string} with value {string}', async function (this: SelectWorld, attr: string, value: string) {
  await expect(this.selectPage.trigger('simple')).toHaveAttribute(attr, value);
});

Then('at least one option with role {string} should be visible', async function (this: SelectWorld, role: string) {
  await expect(this.selectPage.byRole(role as 'option').first()).toBeVisible();
});

When('I focus the simple select trigger', async function (this: SelectWorld) {
  await this.selectPage.focusTrigger('simple');
});

// Page-agnostic keyboard steps: also used by the tooltip, sidebar-interactions
// and sidebar-overlay-mode features, so they must not assume the Select page.

When('I press the ArrowDown key', async function (this: SelectWorld) {
  await new DemoPage(this.page).pressKey('ArrowDown');
});

When('I press the Escape key', async function (this: SelectWorld) {
  await new DemoPage(this.page).pressKey('Escape');
});

Then('the first listbox should not be visible', async function (this: SelectWorld) {
  await expect(this.selectPage.listboxes).not.toBeVisible();
});
