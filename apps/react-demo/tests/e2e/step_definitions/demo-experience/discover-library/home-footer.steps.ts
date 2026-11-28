import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { HomePage } from '../../../pages/HomePage';

type HomeWorld = PlaywrightWorld & { homePage: HomePage };

Then('the main footer should be visible', async function (this: HomeWorld) {
  await expect(this.homePage.footer).toBeVisible();
});

Then('the footer should show the {string}', async function (this: HomeWorld, altText: string) {
  await expect(this.homePage.footerImage(altText)).toBeVisible();
});

Then('the footer should have the section heading {string}', async function (this: HomeWorld, heading: string) {
  await expect(this.homePage.footerHeading(heading)).toBeVisible();
});

Then('the footer should have a link named {string}', async function (this: HomeWorld, name: string) {
  await expect(this.homePage.footerLink(name).first()).toBeVisible();
});
