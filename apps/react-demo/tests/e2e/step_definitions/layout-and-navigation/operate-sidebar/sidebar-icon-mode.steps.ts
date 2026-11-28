import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LayoutWorld, layoutPage } from '../../../utils/layout-helpers';

type IconWorld = LayoutWorld & { compactSidebarWidth?: number };

Given('I navigate to the Layout demo page in icon mode', async function (this: IconWorld) {
  await layoutPage(this).gotoInMode('icon');
});

Then('the layout menu item {string} should have href {string}', async function (this: IconWorld, key: string, href: string) {
  await expect(layoutPage(this).menuItemByKey(key)).toHaveAttribute('href', href);
});

Then('the layout menu item {string} should have title {string}', async function (this: IconWorld, key: string, title: string) {
  await expect(layoutPage(this).menuItemByKey(key)).toHaveAttribute('title', title);
});

When('I click the utilities toggle menu', async function (this: IconWorld) {
  await layoutPage(this).clickMenuToggle('utilities');
});

Then('the disabled roadmap menu item should have aria-disabled {string}', async function (this: IconWorld, value: string) {
  await expect(layoutPage(this).menuItemByKey('disabled-roadmap-entry')).toHaveAttribute('aria-disabled', value);
});

Then('clicking the disabled roadmap item should not change the URL', async function (this: IconWorld) {
  const beforeUrl = layoutPage(this).currentUrl();
  await layoutPage(this).dispatchClickOnMenuItem('disabled-roadmap-entry');
  await expect(this.page).toHaveURL(beforeUrl);
});

Then('the sidebar open button should appear exactly once', async function (this: IconWorld) {
  await expect(layoutPage(this).visibleOpenSidebarButtons).toHaveCount(1);
});

Then('the sidebar floating detector should be hidden', async function (this: IconWorld) {
  await expect(layoutPage(this).sidebarFloatingDetector).toBeHidden();
});

Then('the layout menu item label should be hidden', async function (this: IconWorld) {
  await expect(layoutPage(this).menuItemLabel('layout')).toBeHidden();
});

When('I hover over the sidebar rail', async function (this: IconWorld) {
  await layoutPage(this).hoverSidebarRail();
});

Then('the layout menu item label should be visible', async function (this: IconWorld) {
  await expect(layoutPage(this).menuItemLabel('layout')).toBeVisible();
});

When('I move the mouse away from the sidebar', async function (this: IconWorld) {
  await layoutPage(this).moveMouseAwayFromSidebar();
});

When('I record the sidebar compact width', async function (this: IconWorld) {
  const box = await layoutPage(this).sidebarBoundingBox();
  this.compactSidebarWidth = box?.width ?? 0;
});

Then('the sidebar width should be greater than the compact width', async function (this: IconWorld) {
  const box = await layoutPage(this).sidebarBoundingBox();
  const currentWidth = box?.width ?? 0;
  expect(currentWidth).toBeGreaterThan(this.compactSidebarWidth ?? 0);
});

Then('the sidebar icon open button should be visible', async function (this: IconWorld) {
  await expect(layoutPage(this).sidebarIconOpenButton).toBeVisible();
});

When('I click the sidebar icon open button', async function (this: IconWorld) {
  await layoutPage(this).clickSidebarOpenButton();
});

When('I press the Enter key on the sidebar close button', async function (this: IconWorld) {
  await layoutPage(this).pressKeyOnSidebarCloseButton('Enter');
});
