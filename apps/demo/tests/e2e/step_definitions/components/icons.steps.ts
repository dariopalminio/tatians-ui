import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../support/world';
import { IconsPage } from '../../pages/IconsPage';

type IconsWorld = PlaywrightWorld & { iconsPage: IconsPage };

Given('I navigate to the Icons demo page', async function (this: IconsWorld) {
  this.iconsPage = new IconsPage(this.page);
  await this.iconsPage.gotoIcons();
});

Then('the icon library grid should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.iconLibraryGrid).toBeVisible();
});

Then('the menubar standalone section should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menubarStandaloneSection).toBeVisible();
});

Then('the outline icon should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.iconOutline).toBeVisible();
});

Then('the filled icon should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.iconFilled).toBeVisible();
});

Then('the 16px MenuBarIcon should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menuBarIcon16).toBeVisible();
});

Then('the 24px MenuBarIcon should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menuBarIcon24).toBeVisible();
});

Then('the 32px MenuBarIcon should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menuBarIcon32).toBeVisible();
});

Then('the 48px MenuBarIcon should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menuBarIcon48).toBeVisible();
});

Then('the black MenuBarIcon should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menuBarIconBlack).toBeVisible();
});

Then('the blue MenuBarIcon should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menuBarIconBlue).toBeVisible();
});

Then('the red MenuBarIcon should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menuBarIconRed).toBeVisible();
});

Then('the green MenuBarIcon should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menuBarIconGreen).toBeVisible();
});

Then('the yellow MenuBarIcon should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menuBarIconYellow).toBeVisible();
});

Then('the primary MenuBarIcon button should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menuBarButtonPrimary).toBeVisible();
});

Then('the secondary MenuBarIcon button should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menubarBtnSecondary).toBeVisible();
});

Then('the danger MenuBarIcon button should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menubarBtnDanger).toBeVisible();
});

Then('the success MenuBarIcon button should be visible', async function (this: IconsWorld) {
  await expect(this.iconsPage.menubarBtnSuccess).toBeVisible();
});

Then('the disabled MenuBarIcon button should be disabled', async function (this: IconsWorld) {
  await expect(this.iconsPage.menuBarButtonDisabled).toBeDisabled();
});

Then('the disabled MenuBarIcon button should have attribute {string} with value {string}', async function (this: IconsWorld, attr: string, value: string) {
  await expect(this.iconsPage.menuBarButtonDisabled).toHaveAttribute(attr, value);
});

Then('the menubar icon button demo section should have no accessibility violations', async function (this: IconsWorld) {
  const results = await new AxeBuilder({ page: this.iconsPage.page })
    .include('[data-testid="menubar-icon-button-demo"]')
    .disableRules(['color-contrast'])
    .analyze();
  expect(results.violations).toEqual([]);
});
