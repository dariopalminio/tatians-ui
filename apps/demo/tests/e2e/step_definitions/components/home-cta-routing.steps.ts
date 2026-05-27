import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

type CtaWorld = PlaywrightWorld;

Given('I navigate to the Home page with open window tracking', async function (this: CtaWorld) {
  await this.page.addInitScript(() => {
    const calls: Array<[string, string, string]> = [];
    (window as Window & { __openCalls?: Array<[string, string, string]> }).__openCalls = calls;
    window.open = ((url?: string | URL, target?: string, features?: string) => {
      calls.push([String(url ?? ''), String(target ?? ''), String(features ?? '')]);
      return null;
    }) as typeof window.open;
  });
  await gotoWithRetry(this.page, '/');
});

When('I click the CTA button {string}', async function (this: CtaWorld, testId: string) {
  await this.page.locator(`[data-testid="${testId}"]`).click();
});

Then('a new window should have been opened with a GitHub URL containing {string}', async function (this: CtaWorld, urlPart: string) {
  const openCalls = await this.page.evaluate(() => {
    return (window as Window & { __openCalls?: Array<[string, string, string]> }).__openCalls ?? [];
  });
  expect(openCalls.length).toBeGreaterThan(0);
  expect(openCalls[0][0]).toMatch(new RegExp(urlPart, 'i'));
});

Then('the window should have been opened with target {string}', async function (this: CtaWorld, target: string) {
  const openCalls = await this.page.evaluate(() => {
    return (window as Window & { __openCalls?: Array<[string, string, string]> }).__openCalls ?? [];
  });
  expect(openCalls[0][1]).toBe(target);
});

Then('the window should have been opened with {string} features', async function (this: CtaWorld, feature: string) {
  const openCalls = await this.page.evaluate(() => {
    return (window as Window & { __openCalls?: Array<[string, string, string]> }).__openCalls ?? [];
  });
  expect(openCalls[0][2]).toContain(feature);
});
