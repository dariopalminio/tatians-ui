import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';

Then('the features section should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.locator('#features')).toBeVisible();
});

Then('the features section should contain the heading {string}', async function (this: PlaywrightWorld, heading: string) {
  const section = this.page.locator('#features');
  await expect(section.getByRole('heading', { name: heading })).toBeVisible();
});

Then('the principles section should contain the heading {string}', async function (this: PlaywrightWorld, heading: string) {
  const section = this.page.locator('#principles');
  await expect(section.getByRole('heading', { name: heading })).toBeVisible();
});
