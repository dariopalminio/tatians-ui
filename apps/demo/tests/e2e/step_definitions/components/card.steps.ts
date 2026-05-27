import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

Given('I navigate to the Home page', async function (this: PlaywrightWorld) {
  await gotoWithRetry(this.page, '/home');
});

Then('the components section should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.locator('#components')).toBeVisible();
});

Then('the card image preview should be visible', async function (this: PlaywrightWorld) {
  const section = this.page.locator('#components');
  await expect(section.getByAltText('Preview of a product dashboard card')).toBeVisible();
});

Then('the first card in the components section should have the CSS class {string}', async function (this: PlaywrightWorld, cssClass: string) {
  const section = this.page.locator('#components');
  const card = section.locator(`.${cssClass}`).first();
  await expect(card).toBeVisible();
});

Then('the components section should contain the text {string}', async function (this: PlaywrightWorld, text: string) {
  const section = this.page.locator('#components');
  await expect(section.getByText(text)).toBeVisible();
});

Then('the components section should contain a link matching {string}', async function (this: PlaywrightWorld, text: string) {
  const section = this.page.locator('#components');
  await expect(section.getByText(new RegExp(text))).toBeVisible();
});

Then('the principles section should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.locator('#principles')).toBeVisible();
});

Then('the principles section should have at least one card with the CSS class {string}', async function (this: PlaywrightWorld, cssClass: string) {
  const section = this.page.locator('#principles');
  const cards = section.locator(`.${cssClass}`);
  expect(await cards.count()).toBeGreaterThan(0);
});

Then('the principles section should contain the text {string}', async function (this: PlaywrightWorld, text: string) {
  const section = this.page.locator('#principles');
  await expect(section.getByText(text)).toBeVisible();
});

Then('the AI section should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.locator('#ai')).toBeVisible();
});

Then('the first card in the AI section should have the CSS class {string}', async function (this: PlaywrightWorld, cssClass: string) {
  const section = this.page.locator('#ai');
  const card = section.locator(`.${cssClass}`).first();
  await expect(card).toBeVisible();
});

Then('the AI section should contain the text {string}', async function (this: PlaywrightWorld, text: string) {
  const section = this.page.locator('#ai');
  await expect(section.getByText(text)).toBeVisible();
});
