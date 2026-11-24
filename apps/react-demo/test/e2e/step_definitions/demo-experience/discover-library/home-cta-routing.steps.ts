import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { HomePage } from '../../../pages/HomePage';

type CtaWorld = PlaywrightWorld & { homePage: HomePage };

Given('I navigate to the Home page with open window tracking', async function (this: CtaWorld) {
  this.homePage = new HomePage(this.page);
  await this.homePage.gotoTrackingWindowOpen('/');
});

When('I click the CTA button {string}', async function (this: CtaWorld, testId: string) {
  await this.homePage.clickCta(testId);
});

Then('a new window should have been opened with a GitHub URL containing {string}', async function (this: CtaWorld, urlPart: string) {
  const openCalls = await this.homePage.getWindowOpenCalls();
  expect(openCalls.length).toBeGreaterThan(0);
  expect(openCalls[0][0]).toMatch(new RegExp(urlPart, 'i'));
});

Then('the window should have been opened with target {string}', async function (this: CtaWorld, target: string) {
  const openCalls = await this.homePage.getWindowOpenCalls();
  expect(openCalls[0][1]).toBe(target);
});

Then('the window should have been opened with {string} features', async function (this: CtaWorld, feature: string) {
  const openCalls = await this.homePage.getWindowOpenCalls();
  expect(openCalls[0][2]).toContain(feature);
});
