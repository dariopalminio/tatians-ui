import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { DemoPage } from '../../../pages/DemoPage';
import { TooltipPage } from '../../../pages/TooltipPage';

type TooltipWorld = PlaywrightWorld & { tooltipPage: TooltipPage };

Given('I navigate to the Tooltip demo page', async function (this: TooltipWorld) {
  this.tooltipPage = new TooltipPage(this.page);
  await this.tooltipPage.goto();
});

Then('the heading matching {string} should be visible', async function (this: TooltipWorld, text: string) {
  await expect(new DemoPage(this.page).headingMatching(text)).toBeVisible();
});

When('I hover over the first tooltip trigger', async function (this: TooltipWorld) {
  await this.tooltipPage.hoverFirstTrigger();
});

Then('the first tooltip should be visible', async function (this: TooltipWorld) {
  await expect(this.tooltipPage.firstTooltip).toBeVisible({ timeout: 2000 });
});

Then('the first tooltip should not be visible', async function (this: TooltipWorld) {
  await expect(this.tooltipPage.firstTooltip).not.toBeVisible({ timeout: 2000 });
});

When('I move the mouse away from the trigger', async function (this: TooltipWorld) {
  await this.tooltipPage.moveMouseAway();
});

Then('the first tooltip should have the CSS class {string}', async function (this: TooltipWorld, cssClass: string) {
  await expect(this.tooltipPage.firstTooltip).toHaveClass(new RegExp(cssClass));
});

Then('a tooltip content element with testId ending in {string} should be visible', async function (this: TooltipWorld, suffix: string) {
  await expect(this.tooltipPage.contentByTestIdSuffix(suffix)).toBeVisible({ timeout: 2000 });
});

When('I hover over the trigger in the disabled section', async function (this: TooltipWorld) {
  await this.tooltipPage.hoverDisabledTrigger();
});

Then('no tooltip should be visible', async function (this: TooltipWorld) {
  await expect(this.tooltipPage.tooltips).toHaveCount(0);
});

Then('the first tooltip should have attribute {string} with value {string}', async function (this: TooltipWorld, attr: string, value: string) {
  await expect(this.tooltipPage.firstTooltip).toHaveAttribute(attr, value);
});

Then('the first tooltip should have a non-empty id attribute', async function (this: TooltipWorld) {
  expect(await this.tooltipPage.tooltipId()).toBeTruthy();
});
