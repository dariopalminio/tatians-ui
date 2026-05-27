import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../support/world';
import { gotoWithRetry } from '../../utils/navigation';

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

Given('I navigate to the Layout page for topbar testing', async function (this: PlaywrightWorld) {
  await gotoWithRetry(this.page, '/layout-page');
  await this.page.getByTestId('demo-layout').waitFor({ state: 'visible', timeout: 10000 });
});

// ---------------------------------------------------------------------------
// Topbar mode selection
// ---------------------------------------------------------------------------

When('I select the topbar mode {string}', async function (this: PlaywrightWorld, mode: string) {
  await this.page.getByTestId('topbar-mode-select').selectOption(mode);
});

// ---------------------------------------------------------------------------
// Scroll helpers
// ---------------------------------------------------------------------------

async function scrollBy(page: import('@playwright/test').Page, px: number) {
  await page.evaluate((amount) => {
    const el = document.querySelector<HTMLElement>('[data-testid="main-scroll-area"]');
    if (el) el.scrollTop += amount;
    else window.scrollBy(0, amount);
  }, px);
  await page.waitForTimeout(350);
}

async function scrollToTop(page: import('@playwright/test').Page) {
  await page.evaluate(() => {
    const el = document.querySelector<HTMLElement>('[data-testid="main-scroll-area"]');
    if (el) el.scrollTop = 0;
    else window.scrollTo(0, 0);
  });
  await page.waitForTimeout(350);
}

When('I scroll down by {int} pixels', async function (this: PlaywrightWorld, px: number) {
  await scrollBy(this.page, px);
});

When('I scroll to the top', async function (this: PlaywrightWorld) {
  await scrollToTop(this.page);
});

// ---------------------------------------------------------------------------
// Keyboard
// ---------------------------------------------------------------------------

When('I press the Tab key', async function (this: PlaywrightWorld) {
  await this.page.keyboard.press('Tab');
});

Then('a focusable element should be active', async function (this: PlaywrightWorld) {
  const focused = await this.page.evaluate(() => document.activeElement?.tagName);
  expect(focused).toBeTruthy();
});

// ---------------------------------------------------------------------------
// Topbar attribute assertions
// ---------------------------------------------------------------------------

Then('the topbar should have data-surface attribute {string}', async function (this: PlaywrightWorld, value: string) {
  await expect(this.page.getByTestId('main-topbar')).toHaveAttribute('data-surface', value);
});

Then('the topbar should not have the data-surface attribute', async function (this: PlaywrightWorld) {
  await expect(this.page.getByTestId('main-topbar')).not.toHaveAttribute('data-surface');
});

Then('the topbar should have CSS class {string}', async function (this: PlaywrightWorld, cssClass: string) {
  await expect(this.page.getByTestId('main-topbar')).toHaveClass(new RegExp(cssClass));
});

Then('the topbar should not have CSS class {string}', async function (this: PlaywrightWorld, cssClass: string) {
  await expect(this.page.getByTestId('main-topbar')).not.toHaveClass(new RegExp(cssClass));
});

Then('the topbar should have role {string}', async function (this: PlaywrightWorld, role: string) {
  await expect(this.page.getByTestId('main-topbar')).toHaveAttribute('role', role);
});

Then('the topbar should have attribute {string} with value {string}', async function (this: PlaywrightWorld, attr: string, value: string) {
  await expect(this.page.getByTestId('main-topbar')).toHaveAttribute(attr, value);
});

Then('the topbar CSS classes should include {string} but not {string}', async function (this: PlaywrightWorld, included: string, excluded: string) {
  const classes = await this.page.getByTestId('main-topbar').getAttribute('class');
  expect(classes).toContain(included);
  expect(classes).not.toContain(excluded);
});

// ---------------------------------------------------------------------------
// Transition stability assertions (encapsulate before/after logic)
// ---------------------------------------------------------------------------

Then('the topbar should remain stable in height and position during scroll transition', async function (this: PlaywrightWorld) {
  await scrollToTop(this.page);
  const topbar = this.page.getByTestId('main-topbar');
  const before = await topbar.boundingBox();

  await scrollBy(this.page, 120);
  await expect(topbar).toHaveClass(/ui-topbar--solid/);
  const after = await topbar.boundingBox();

  expect(before?.height).toBe(after?.height);
  expect(before?.y).toBe(after?.y);
});

Then('the topbar should remain stable across 10 scroll cycles', { timeout: 30_000 }, async function (this: PlaywrightWorld) {
  const topbar = this.page.getByTestId('main-topbar');
  for (let i = 0; i < 10; i++) {
    await scrollBy(this.page, 120);
    await expect(topbar).toHaveClass(/ui-topbar--solid/);

    await scrollToTop(this.page);
    await expect(topbar).toHaveClass(/ui-topbar--transparent/);

    const box = await topbar.boundingBox();
    expect(box?.height).toBeGreaterThan(0);
  }
});

Then('the topbar vertical position should not shift during scroll transition', async function (this: PlaywrightWorld) {
  await scrollToTop(this.page);
  const topbar = this.page.getByTestId('main-topbar');
  const before = await topbar.boundingBox();

  await scrollBy(this.page, 120);
  const after = await topbar.boundingBox();

  expect(Math.abs((before?.y ?? 0) - (after?.y ?? 0))).toBeLessThanOrEqual(1);
});
