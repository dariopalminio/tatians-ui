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
