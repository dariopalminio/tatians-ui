import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { IconsPage } from '../../pages/IconsPage';

type IconButtonsWorld = PlaywrightWorld & { iconsPage: IconsPage };

Given('I navigate to the Icon Buttons demo page', async function (this: IconButtonsWorld) {
  this.iconsPage = new IconsPage(this.page);
  await this.iconsPage.goto();
});

When('I navigate to the Icons page', async function (this: IconButtonsWorld) {
  await this.iconsPage.gotoIcons();
});

Then('the icon-only button should be visible', async function (this: IconButtonsWorld) {
  await expect(this.iconsPage.iconOnlyButton).toBeVisible();
});

When('I focus the icon-only button', async function (this: IconButtonsWorld) {
  await this.iconsPage.iconOnlyButton.focus();
});

Then('the icon-only button should be focused', async function (this: IconButtonsWorld) {
  await expect(this.iconsPage.iconOnlyButton).toBeFocused();
});

Then('the icon-only button should be activatable via Enter key', async function (this: IconButtonsWorld) {
  await this.iconsPage.iconOnlyButton.evaluate((el) => {
    el.setAttribute('data-click-count', '0');
    el.addEventListener('click', () => {
      el.setAttribute('data-click-count', String(Number(el.getAttribute('data-click-count') || 0) + 1));
    });
  });
  await this.page.keyboard.press('Enter');
  await this.page.waitForTimeout(100);
  const clickCount = await this.iconsPage.iconOnlyButton.getAttribute('data-click-count');
  expect(Number(clickCount)).toBeGreaterThan(0);
});

Then('the icon-only button should be activatable via Space key', async function (this: IconButtonsWorld) {
  const countBefore = Number(await this.iconsPage.iconOnlyButton.getAttribute('data-click-count') ?? '0');
  await this.page.keyboard.press('Space');
  await this.page.waitForTimeout(100);
  const clickCount = await this.iconsPage.iconOnlyButton.getAttribute('data-click-count');
  expect(Number(clickCount)).toBeGreaterThan(countBefore);
});

Then('the icon-only button should have the CSS class {string}', async function (this: IconButtonsWorld, cssClass: string) {
  await expect(this.iconsPage.iconOnlyButton).toHaveClass(new RegExp(cssClass));
});

Then('the icon-only button should have a minimum width of {int} pixels', async function (this: IconButtonsWorld, minWidth: number) {
  const boundingBox = await this.iconsPage.iconOnlyButton.boundingBox();
  expect(boundingBox).not.toBeNull();
  if (boundingBox) {
    expect(boundingBox.width).toBeGreaterThanOrEqual(minWidth);
  }
});

Then('the icon-only button should have a minimum height of {int} pixels', async function (this: IconButtonsWorld, minHeight: number) {
  const boundingBox = await this.iconsPage.iconOnlyButton.boundingBox();
  expect(boundingBox).not.toBeNull();
  if (boundingBox) {
    expect(boundingBox.height).toBeGreaterThanOrEqual(minHeight);
  }
});

Then('the button group toolbar should be visible', async function (this: IconButtonsWorld) {
  await expect(this.iconsPage.buttonGroupToolbar).toBeVisible();
});

Then('the button group toolbar should have more than {int} button', async function (this: IconButtonsWorld, count: number) {
  const buttonCount = await this.iconsPage.buttonGroupToolbar.locator('button').count();
  expect(buttonCount).toBeGreaterThan(count);
});

When('I focus the first button in the toolbar', async function (this: IconButtonsWorld) {
  await this.iconsPage.buttonGroupToolbar.locator('button').first().focus();
});

Then('the first button in the toolbar should be focused', async function (this: IconButtonsWorld) {
  await expect(this.iconsPage.buttonGroupToolbar.locator('button').first()).toBeFocused();
});

Then('the disabled button group button should be visible', async function (this: IconButtonsWorld) {
  await expect(this.iconsPage.buttonGroupDisabled).toBeVisible();
});

Then('the disabled button group button should be disabled', async function (this: IconButtonsWorld) {
  await expect(this.iconsPage.buttonGroupDisabled).toBeDisabled();
});

Then('the disabled button group button should have the CSS class {string}', async function (this: IconButtonsWorld, cssClass: string) {
  await expect(this.iconsPage.buttonGroupDisabled).toHaveClass(new RegExp(cssClass));
});

Then('the icon-only button should have an accessible name', async function (this: IconButtonsWorld) {
  const ariaLabel = await this.iconsPage.iconOnlyButton.getAttribute('aria-label');
  const ariaLabelledBy = await this.iconsPage.iconOnlyButton.getAttribute('aria-labelledby');
  const hasAccessibleName = ariaLabel !== null || ariaLabelledBy !== null;
  expect(hasAccessibleName).toBe(true);
  if (ariaLabel) {
    expect(ariaLabel.length).toBeGreaterThan(0);
  }
});

Then('the primary MenuBarIcon button should contain a visible SVG icon', async function (this: IconButtonsWorld) {
  const svg = this.iconsPage.menuBarButtonPrimary.locator('svg');
  await expect(svg).toBeVisible();
});

Then('the SVG icon should have the CSS class {string}', async function (this: IconButtonsWorld, cssClass: string) {
  const svg = this.iconsPage.menuBarButtonPrimary.locator('svg');
  await expect(svg).toHaveClass(new RegExp(cssClass));
});

Then('the primary MenuBarIcon button should be clickable', async function (this: IconButtonsWorld) {
  await this.iconsPage.menuBarButtonPrimary.evaluate((el) => {
    el.addEventListener('click', () => {
      el.setAttribute('data-was-clicked', 'true');
    });
  });
  await this.iconsPage.menuBarButtonPrimary.click();
  await this.page.waitForTimeout(50);
  const wasClicked = await this.iconsPage.menuBarButtonPrimary.getAttribute('data-was-clicked');
  expect(wasClicked).toBe('true');
});

Then('the button group toolbar should have the CSS class {string}', async function (this: IconButtonsWorld, cssClass: string) {
  await expect(this.iconsPage.buttonGroupToolbar).toHaveClass(new RegExp(cssClass));
});

Then('all buttons in the toolbar should have icon-only styling', async function (this: IconButtonsWorld) {
  const buttons = this.iconsPage.buttonGroupToolbar.locator('button');
  const count = await buttons.count();
  for (let i = 0; i < count; i++) {
    await expect(buttons.nth(i)).toHaveClass(/ui-button--icon-only/);
  }
});

Then('all buttons in the toolbar should contain visible SVG icons', async function (this: IconButtonsWorld) {
  const buttons = this.iconsPage.buttonGroupToolbar.locator('button');
  const count = await buttons.count();
  for (let i = 0; i < count; i++) {
    await expect(buttons.nth(i).locator('svg')).toBeVisible();
  }
});

Then('all buttons in the toolbar should meet 44x44px touch target requirement', async function (this: IconButtonsWorld) {
  const buttons = this.iconsPage.buttonGroupToolbar.locator('button');
  const count = await buttons.count();
  for (let i = 0; i < count; i++) {
    const box = await buttons.nth(i).boundingBox();
    if (box) {
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
  }
});

Then('the disabled MenuBarIcon button should not be in the tab order', async function (this: IconButtonsWorld) {
  const isTabbable = await this.iconsPage.menuBarButtonDisabled.evaluate((el) => {
    return el.tabIndex >= 0 && !el.hasAttribute('disabled');
  });
  expect(isTabbable).toBe(false);
});
