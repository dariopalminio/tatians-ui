import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { DemoPage } from '../../../pages/DemoPage';
import { HomePage } from '../../../pages/HomePage';

type HomeWorld = PlaywrightWorld & { homePage: HomePage };

Given('the hero section is visible', async function (this: HomeWorld) {
  await this.homePage.section('hero').waitFor({ state: 'visible' });
});

Then('the main heading at level {int} should be visible', async function (this: HomeWorld, level: number) {
  await expect(new DemoPage(this.page).headingByLevel(level)).toBeVisible();
});

Then('the URL should match {string}', async function (this: HomeWorld, pattern: string) {
  await expect(this.page).toHaveURL(new RegExp(pattern.replace(/\//g, '\\/').replace('#', '\\#')));
});
