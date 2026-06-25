import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../support/world';
import { DividerPage } from '../../pages/DividerPage';

type DividerWorld = PlaywrightWorld & { dividerPage: DividerPage };

Given('I navigate to the Divider demo page', async function (this: DividerWorld) {
  this.dividerPage = new DividerPage(this.page);
  await this.dividerPage.goto();
});

Then('the horizontal divider should be visible', async function (this: DividerWorld) {
  await expect(this.dividerPage.horizontalDivider).toBeVisible();
});

Then('the horizontal divider should have the CSS class {string}', async function (this: DividerWorld, cssClass: string) {
  await expect(this.dividerPage.horizontalDivider).toHaveClass(new RegExp(cssClass));
});

Then('the vertical divider should be visible', async function (this: DividerWorld) {
  await expect(this.dividerPage.verticalDivider).toBeVisible();
});

Then('the {string} divider should be visible', async function (this: DividerWorld, testId: string) {
  const el = testId === 'divider-demo-as-hr' ? this.dividerPage.dividerAsHr : this.dividerPage.dividerAsDiv;
  await expect(el).toBeVisible();
});

Then('the {string} divider should render as a {string} element', async function (this: DividerWorld, testId: string, tagName: string) {
  const el = testId === 'divider-demo-as-hr' ? this.dividerPage.dividerAsHr : this.dividerPage.dividerAsDiv;
  const actual = await el.evaluate((node) => node.tagName);
  expect(actual).toBe(tagName);
});

Then('the divider page should have no accessibility violations', async function (this: DividerWorld) {
  const results = await new AxeBuilder({ page: this.dividerPage.page })
    .disableRules(['color-contrast'])
    .analyze();
  expect(results.violations).toEqual([]);
});
