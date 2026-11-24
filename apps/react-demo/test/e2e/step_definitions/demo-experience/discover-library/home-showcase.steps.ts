import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { HomePage } from '../../../pages/HomePage';

type HomeWorld = PlaywrightWorld & { homePage: HomePage };

Then('the components section should contain the heading {string}', async function (this: HomeWorld, heading: string) {
  await expect(this.homePage.sectionHeading('components', heading)).toBeVisible();
});

Then('the showcase should have a visible primary button', async function (this: HomeWorld) {
  await expect(
    this.homePage.section('components').getByRole('button', { name: 'Primary' }),
  ).toBeVisible();
});

Then('the showcase should have a card image preview', async function (this: HomeWorld) {
  await expect(
    this.homePage.sectionImage('components', 'Preview of a product dashboard card'),
  ).toBeVisible();
});

Then('the showcase should show the alert text {string}', async function (this: HomeWorld, text: string) {
  await expect(this.homePage.sectionText('components', text)).toBeVisible();
});
