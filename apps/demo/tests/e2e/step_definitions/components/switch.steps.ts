import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { SwitchPage } from '../../pages/SwitchPage';

type SwitchWorld = PlaywrightWorld & { switchPage: SwitchPage };

// ─── Navigation ──────────────────────────────────────────────────────────────

Given('I navigate to the Switch demo page', async function (this: SwitchWorld) {
  this.switchPage = new SwitchPage(this.page);
  await this.switchPage.goto();
});

// ─── Default switch (off state) ──────────────────────────────────────────────

Then('the default switch should be visible', async function (this: SwitchWorld) {
  await expect(this.switchPage.defaultSwitch).toBeVisible();
});

Then('the default switch should have aria-checked {string}', async function (this: SwitchWorld, value: string) {
  await expect(this.switchPage.defaultSwitchControl).toHaveAttribute('aria-checked', value);
});

When('I click the default switch', async function (this: SwitchWorld) {
  await this.switchPage.clickDefaultSwitch();
});

When('I focus and press Space on the default switch', async function (this: SwitchWorld) {
  await this.switchPage.focusAndPressSpace(this.switchPage.defaultSwitchControl);
});

// ─── Disabled off switch ──────────────────────────────────────────────────────

Then('the disabled off switch should be visible', async function (this: SwitchWorld) {
  await expect(this.switchPage.disabledOffSwitch).toBeVisible();
});

Then('the disabled off switch should be disabled', async function (this: SwitchWorld) {
  await expect(this.switchPage.disabledOffControl).toBeDisabled();
});

Then('the disabled off switch should have aria-checked {string}', async function (this: SwitchWorld, value: string) {
  await expect(this.switchPage.disabledOffControl).toHaveAttribute('aria-checked', value);
});

When('I force-click the disabled off switch', async function (this: SwitchWorld) {
  // force:true bypasses Playwright's enabled check; HTML disabled still prevents
  // the onClick handler from firing — state must remain unchanged after this.
  await this.switchPage.disabledOffControl.click({ force: true });
});

// ─── Pre-checked switch (on state) ───────────────────────────────────────────

Then('the checked switch should have aria-checked {string}', async function (this: SwitchWorld, value: string) {
  await expect(this.switchPage.checkedSwitchControl).toHaveAttribute('aria-checked', value);
});

Then('the checked switch label {string} should be visible', async function (this: SwitchWorld, label: string) {
  await expect(this.switchPage.checkedSwitch.getByText(label)).toBeVisible();
});

// ── FEAT-027: size small ──────────────────────────────────────────────────────

Then('the small switch should be visible', async function (this: SwitchWorld) {
  await expect(this.switchPage.smallSwitch).toBeVisible();
});

Then('the small switch root should have BEM class {string}', async function (this: SwitchWorld, bemClass: string) {
  const hasClass = await this.switchPage.switchRootHasClass(this.switchPage.smallSwitch, bemClass);
  expect(hasClass).toBe(true);
});

Then('the small switch root should not have BEM class {string}', async function (this: SwitchWorld, bemClass: string) {
  const hasClass = await this.switchPage.switchRootHasClass(this.switchPage.smallSwitch, bemClass);
  expect(hasClass).toBe(false);
});

// ── FEAT-027: size medium ─────────────────────────────────────────────────────

Then('the medium switch should be visible', async function (this: SwitchWorld) {
  await expect(this.switchPage.mediumSwitch).toBeVisible();
});

Then('the medium switch root should not have BEM class {string}', async function (this: SwitchWorld, bemClass: string) {
  const hasClass = await this.switchPage.switchRootHasClass(this.switchPage.mediumSwitch, bemClass);
  expect(hasClass).toBe(false);
});

// ── FEAT-027: size large ──────────────────────────────────────────────────────

Then('the large switch should be visible', async function (this: SwitchWorld) {
  await expect(this.switchPage.largeSwitch).toBeVisible();
});

Then('the large switch root should have BEM class {string}', async function (this: SwitchWorld, bemClass: string) {
  const hasClass = await this.switchPage.switchRootHasClass(this.switchPage.largeSwitch, bemClass);
  expect(hasClass).toBe(true);
});

Then('the large switch root should not have BEM class {string}', async function (this: SwitchWorld, bemClass: string) {
  const hasClass = await this.switchPage.switchRootHasClass(this.switchPage.largeSwitch, bemClass);
  expect(hasClass).toBe(false);
});

// ── FEAT-027: labelPlacement left ────────────────────────────────────────────

Then('the label-left switch should be visible', async function (this: SwitchWorld) {
  await expect(this.switchPage.labelLeftSwitch).toBeVisible();
});

Then('the label-left switch root should have BEM class {string}', async function (this: SwitchWorld, bemClass: string) {
  const hasClass = await this.switchPage.switchRootHasClass(this.switchPage.labelLeftSwitch, bemClass);
  expect(hasClass).toBe(true);
});

Then('the label-left switch label {string} should be visible', async function (this: SwitchWorld, label: string) {
  await expect(this.switchPage.labelLeftSwitch.getByText(label)).toBeVisible();
});

// ── FEAT-027: aria-label (no visible label) ───────────────────────────────────

Then('the no-label switch control should have aria-label {string}', async function (this: SwitchWorld, ariaLabel: string) {
  await expect(this.switchPage.noLabelSwitchControl).toHaveAttribute('aria-label', ariaLabel);
});

Then('the no-label switch should not contain a visible label element', async function (this: SwitchWorld) {
  const hasNoLabel = await this.switchPage.switchHasNoVisibleLabelElement(this.switchPage.noLabelSwitch);
  expect(hasNoLabel).toBe(true);
});

// ── FEAT-028: controlled switch ──────────────────────────────────────────────

Then('the controlled switch should have aria-checked {string}', async function (this: SwitchWorld, value: string) {
  await expect(this.switchPage.controlledSwitchControl).toHaveAttribute('aria-checked', value);
});

When('I click the controlled switch', async function (this: SwitchWorld) {
  await this.switchPage.controlledSwitchControl.click();
});

Then('the controlled value display should show {string}', async function (this: SwitchWorld, value: string) {
  await expect(this.switchPage.controlledValueDisplay).toHaveText(value);
});

// ── FEAT-028: uncontrolled28 switch ──────────────────────────────────────────

Then('the uncontrolled28 switch should have aria-checked {string}', async function (this: SwitchWorld, value: string) {
  await expect(this.switchPage.uncontrolled28SwitchControl).toHaveAttribute('aria-checked', value);
});

When('I click the uncontrolled28 switch', async function (this: SwitchWorld) {
  await this.switchPage.uncontrolled28SwitchControl.click();
});

// ── FEAT-028: description switch ─────────────────────────────────────────────

Then('the description switch description text should be visible', async function (this: SwitchWorld) {
  await expect(this.switchPage.descriptionElement).toBeVisible();
});

Then('the description switch control should have an aria-describedby attribute', async function (this: SwitchWorld) {
  const ariaDescribedBy = await this.switchPage.descriptionSwitchControl.getAttribute('aria-describedby');
  expect(ariaDescribedBy).toBeTruthy();
});
