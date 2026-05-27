import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';

Then('the components section should contain the heading {string}', async function (this: PlaywrightWorld, heading: string) {
  const section = this.page.locator('#components');
  await expect(section.getByRole('heading', { name: heading })).toBeVisible();
});

Then('the showcase should have a visible primary button', async function (this: PlaywrightWorld) {
  const section = this.page.locator('#components');
  await expect(section.getByRole('button', { name: 'Primary' })).toBeVisible();
});

Then('the showcase should have a card image preview', async function (this: PlaywrightWorld) {
  const section = this.page.locator('#components');
  await expect(section.getByAltText('Preview of a product dashboard card')).toBeVisible();
});

Then('the showcase should show the alert text {string}', async function (this: PlaywrightWorld, text: string) {
  const section = this.page.locator('#components');
  await expect(section.getByText(text)).toBeVisible();
});
