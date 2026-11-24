import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../../support/world';
import { DemoPage } from '../../../pages/DemoPage';
import { HomePage } from '../../../pages/HomePage';

type HomeWorld = PlaywrightWorld & { homePage: HomePage };

Then('the main topbar should be visible', async function (this: HomeWorld) {
  await expect(this.homePage.topbar).toBeVisible();
});

Then('the main landmark should be visible', async function (this: HomeWorld) {
  await expect(this.homePage.mainLandmark).toBeVisible();
});

Then('the skip link should be visible', async function (this: HomeWorld) {
  await expect(this.homePage.skipLink).toBeVisible();
});

When('I press Tab', async function (this: HomeWorld) {
  await new DemoPage(this.page).pressKey('Tab');
});

Then('the active element should not be the body', async function (this: HomeWorld) {
  const activeTag = await new DemoPage(this.page).activeElementTag();
  expect(activeTag).not.toBe('BODY');
});

Then('the hero section should have no critical accessibility violations', async function (this: HomeWorld) {
  const results = await new AxeBuilder({ page: this.page })
    .include('#hero')
    .disableRules(['color-contrast'])
    .analyze();
  expect(results.violations).toEqual([]);
});
