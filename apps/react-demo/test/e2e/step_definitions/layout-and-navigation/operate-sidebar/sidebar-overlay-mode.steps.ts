import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LayoutWorld, layoutPage } from '../../../utils/layout-helpers';

Given('I navigate to the Layout demo page in overlay mode', async function (this: LayoutWorld) {
  await layoutPage(this).gotoInMode('overlay');
});

When('I click the sidebar toggle button', async function (this: LayoutWorld) {
  await layoutPage(this).clickSidebarToggle();
});

Then('the sidebar toggle button aria-label should be {string}', async function (this: LayoutWorld, ariaLabel: string) {
  await expect(layoutPage(this).sidebarMobileToggle).toHaveAttribute('aria-label', ariaLabel);
});

Then('the sidebar backdrop should be visible', async function (this: LayoutWorld) {
  await expect(layoutPage(this).backdrop).toBeVisible({ timeout: 3000 });
});

When('I click the sidebar backdrop', async function (this: LayoutWorld) {
  await layoutPage(this).clickBackdrop();
});
