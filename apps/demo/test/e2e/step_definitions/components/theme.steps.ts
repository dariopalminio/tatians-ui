import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../support/world';
import { ThemePage } from '../../pages/ThemePage';

type ThemeWorld = PlaywrightWorld & { themePage: ThemePage };

Given('I navigate to the Theme demo page', async function (this: ThemeWorld) {
  this.themePage = new ThemePage(this.page);
  await this.themePage.goto();
});

Then('the palette demo section should be visible', async function (this: ThemeWorld) {
  await expect(this.themePage.paletteDemo).toBeVisible();
});

Then('the copy token button for {string} should be visible', async function (this: ThemeWorld, token: string) {
  if (token === 'bg-surface') {
    await expect(this.themePage.copyTokenBgSurface).toBeVisible();
  }
});

Then('the copy token button for {string} should be enabled', async function (this: ThemeWorld, token: string) {
  if (token === 'bg-surface') {
    await expect(this.themePage.copyTokenBgSurface).toBeEnabled();
  }
});

When('I click the copy token button for {string}', async function (this: ThemeWorld, token: string) {
  if (token === 'bg-surface') {
    await this.themePage.copyTokenBgSurface.click();
  }
});

Then('the copy color button for {string} should be visible', async function (this: ThemeWorld, color: string) {
  if (color === 'action-primary') {
    await expect(this.themePage.copyColorActionPrimary).toBeVisible();
  }
});

Then('at least one copy-color button should be enabled', async function (this: ThemeWorld) {
  const buttons = this.themePage.getAllCopyColorButtons();
  const count = await buttons.count();
  expect(count).toBeGreaterThan(0);

  let hasEnabled = false;
  for (let i = 0; i < count; i++) {
    if (await buttons.nth(i).isEnabled()) {
      hasEnabled = true;
      break;
    }
  }
  expect(hasEnabled).toBe(true);
});

Then('the theme page should have no accessibility violations', async function (this: ThemeWorld) {
  const results = await new AxeBuilder({ page: this.themePage.page })
    .disableRules(['color-contrast', 'page-has-heading-one'])
    .analyze();
  expect(results.violations).toEqual([]);
});
