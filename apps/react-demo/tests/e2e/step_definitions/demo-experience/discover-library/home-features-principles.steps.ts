import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { HomePage } from '../../../pages/HomePage';

type HomeWorld = PlaywrightWorld & { homePage: HomePage };

Then('the features section should be visible', async function (this: HomeWorld) {
  await expect(this.homePage.section('features')).toBeVisible();
});

Then('the features section should contain the heading {string}', async function (this: HomeWorld, heading: string) {
  await expect(this.homePage.sectionHeading('features', heading)).toBeVisible();
});

Then('the principles section should contain the heading {string}', async function (this: HomeWorld, heading: string) {
  await expect(this.homePage.sectionHeading('principles', heading)).toBeVisible();
});
