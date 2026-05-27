import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';

Then('the main footer should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('main-footer')).toBeVisible();
});

Then('the footer should show the {string}', async function (this: PlaywrightWorld, altText: string) {
  const footer = this.page.getByTestId('main-footer');
  await expect(footer.getByRole('img', { name: altText })).toBeVisible();
});

Then('the footer should have the section heading {string}', async function (this: PlaywrightWorld, heading: string) {
  const footer = this.page.getByTestId('main-footer');
  await expect(footer.getByRole('heading', { name: heading })).toBeVisible();
});

Then('the footer should have a link named {string}', async function (this: PlaywrightWorld, name: string) {
  const footer = this.page.getByTestId('main-footer');
  await expect(footer.getByRole('link', { name }).first()).toBeVisible();
});
