import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

Given('the hero section is visible', async function (this: PlaywrightWorld) {
  await expect(this.page.locator('#hero')).toBeVisible();
});

Then('the main heading at level {int} should be visible', async function (this: PlaywrightWorld, level: number) {
  await expect(this.page.getByRole('heading', { level })).toBeVisible();
});

Then('the URL should match {string}', async function (this: PlaywrightWorld, pattern: string) {
  await expect(this.page).toHaveURL(new RegExp(pattern.replace(/\//g, '\\/').replace('#', '\\#')));
});
