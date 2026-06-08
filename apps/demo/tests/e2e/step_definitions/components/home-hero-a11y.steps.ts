import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../support/world';

Then('the main topbar should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('main-topbar')).toBeVisible();
});

Then('the main landmark should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByRole('main')).toBeVisible();
});

Then('the skip link should be visible', async function (this: PlaywrightWorld) {
  await expect(this.page.getByRole('link', { name: 'Skip to main content' })).toBeVisible();
});

When('I press Tab', async function (this: PlaywrightWorld) {
  await this.page.keyboard.press('Tab');
});

Then('the active element should not be the body', async function (this: PlaywrightWorld) {
  const activeTag = await this.page.evaluate(() => document.activeElement?.tagName ?? '');
  expect(activeTag).not.toBe('BODY');
});

Then('the hero section should have no critical accessibility violations', async function (this: PlaywrightWorld) {
  const results = await new AxeBuilder({ page: this.page })
    .include('#hero')
    .disableRules(['color-contrast'])
    .analyze();
  expect(results.violations).toEqual([]);
});
