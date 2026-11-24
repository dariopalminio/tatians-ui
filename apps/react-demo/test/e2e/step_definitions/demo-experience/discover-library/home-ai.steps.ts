import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { HomePage } from '../../../pages/HomePage';

type HomeAiWorld = PlaywrightWorld & { homePage: HomePage; aiRequests: string[] };

Given('I navigate to the Home page tracking AI requests', async function (this: HomeAiWorld) {
  this.aiRequests = [];
  this.homePage = new HomePage(this.page);
  await this.homePage.gotoTrackingAiRequests(this.aiRequests, '/');
});

Then('the AI section should contain the heading {string}', async function (this: HomeAiWorld, heading: string) {
  await expect(this.homePage.sectionHeading('ai', heading)).toBeVisible();
});

Then('the AI prompt mock should be visible', async function (this: HomeAiWorld) {
  await expect(this.homePage.section('ai').getByLabel('Prompt mock')).toBeVisible();
});

Then('the AI generated code mock should be visible', async function (this: HomeAiWorld) {
  await expect(this.homePage.section('ai').getByLabel('Generated code mock')).toBeVisible();
});

Then('no AI API requests should have been made', async function (this: HomeAiWorld) {
  expect(this.aiRequests ?? []).toEqual([]);
});
