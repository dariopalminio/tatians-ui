import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

type HomeAiWorld = PlaywrightWorld & { aiRequests: string[] };

Given('I navigate to the Home page tracking AI requests', async function (this: HomeAiWorld) {
  this.aiRequests = [];
  this.page.on('request', (request) => {
    if (/openai|anthropic|\/ai\/|\/generate/i.test(request.url())) {
      this.aiRequests.push(request.url());
    }
  });
  await gotoWithRetry(this.page, '/');
});

Then('the AI section should contain the heading {string}', async function (this: HomeAiWorld, heading: string) {
  const section = this.page.locator('#ai');
  await expect(section.getByRole('heading', { name: heading })).toBeVisible();
});

Then('the AI prompt mock should be visible', async function (this: HomeAiWorld) {
  const section = this.page.locator('#ai');
  await expect(section.getByLabel('Prompt mock')).toBeVisible();
});

Then('the AI generated code mock should be visible', async function (this: HomeAiWorld) {
  const section = this.page.locator('#ai');
  await expect(section.getByLabel('Generated code mock')).toBeVisible();
});

Then('no AI API requests should have been made', async function (this: HomeAiWorld) {
  expect(this.aiRequests ?? []).toEqual([]);
});
