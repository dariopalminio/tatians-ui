import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { MenuPage } from '../../../pages/MenuPage';

type MenuWorld = PlaywrightWorld & { menuPage: MenuPage };

function menuPage(world: MenuWorld): MenuPage {
  // The menu lives in the layout shell, so the scenario's navigation Given belongs
  // to another feature; instantiate lazily on first use.
  if (!world.menuPage) world.menuPage = new MenuPage(world.page);
  return world.menuPage;
}

When('I ensure the menu is visible', async function (this: MenuWorld) {
  await menuPage(this).ensureVisible();
});

Then('the sidebar menu should be visible', async function (this: MenuWorld) {
  await expect(menuPage(this).menu).toBeVisible();
});

Then('the layout menu item should be visible', async function (this: MenuWorld) {
  await expect(menuPage(this).itemByKey('layout')).toBeVisible();
});

When('I click the actions menu toggle', async function (this: MenuWorld) {
  await menuPage(this).toggleGroup('actions');
});

Then('the button menu item should be visible', async function (this: MenuWorld) {
  await expect(menuPage(this).itemByKey('button')).toBeVisible();
});

Then('the element with testId {string} should be visible', async function (this: MenuWorld, testId: string) {
  await expect(menuPage(this).item(testId)).toBeVisible();
});
