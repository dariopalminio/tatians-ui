import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { DemoPage } from '../../../pages/DemoPage';
import { TopbarPage } from '../../../pages/TopbarPage';

type TopbarWorld = PlaywrightWorld & { topbarPage: TopbarPage };

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

Given('I navigate to the Layout page for topbar testing', async function (this: TopbarWorld) {
  this.topbarPage = new TopbarPage(this.page);
  await this.topbarPage.goto();
});

// ---------------------------------------------------------------------------
// Topbar mode selection
// ---------------------------------------------------------------------------

When('I select the topbar mode {string}', async function (this: TopbarWorld, mode: string) {
  await this.topbarPage.selectTopbarMode(mode as 'gradient' | 'transparent');
});

// ---------------------------------------------------------------------------
// Scroll
// ---------------------------------------------------------------------------

When('I scroll down by {int} pixels', async function (this: TopbarWorld, px: number) {
  await this.topbarPage.scrollBy(px);
});

When('I scroll to the top', async function (this: TopbarWorld) {
  await this.topbarPage.scrollToTop();
});

// ---------------------------------------------------------------------------
// Keyboard
// ---------------------------------------------------------------------------

When('I press the Tab key', async function (this: TopbarWorld) {
  await new DemoPage(this.page).pressKey('Tab');
});

Then('a focusable element should be active', async function (this: TopbarWorld) {
  expect(await new DemoPage(this.page).activeElementTag()).toBeTruthy();
});

// ---------------------------------------------------------------------------
// Topbar attribute assertions
// ---------------------------------------------------------------------------

Then('the topbar should have data-surface attribute {string}', async function (this: TopbarWorld, value: string) {
  await expect(this.topbarPage.topbar).toHaveAttribute('data-surface', value);
});

Then('the topbar should not have the data-surface attribute', async function (this: TopbarWorld) {
  await expect(this.topbarPage.topbar).not.toHaveAttribute('data-surface');
});

Then('the topbar should have CSS class {string}', async function (this: TopbarWorld, cssClass: string) {
  await expect(this.topbarPage.topbar).toHaveClass(new RegExp(cssClass));
});

Then('the topbar should not have CSS class {string}', async function (this: TopbarWorld, cssClass: string) {
  await expect(this.topbarPage.topbar).not.toHaveClass(new RegExp(cssClass));
});

Then('the topbar should have role {string}', async function (this: TopbarWorld, role: string) {
  await expect(this.topbarPage.topbar).toHaveAttribute('role', role);
});

Then('the topbar should have attribute {string} with value {string}', async function (this: TopbarWorld, attr: string, value: string) {
  await expect(this.topbarPage.topbar).toHaveAttribute(attr, value);
});

Then('the topbar CSS classes should include {string} but not {string}', async function (this: TopbarWorld, included: string, excluded: string) {
  const classes = await this.topbarPage.topbarClasses();
  expect(classes).toContain(included);
  expect(classes).not.toContain(excluded);
});

// ---------------------------------------------------------------------------
// Transition stability assertions (encapsulate before/after logic)
// ---------------------------------------------------------------------------

Then('the topbar should remain stable in height and position during scroll transition', async function (this: TopbarWorld) {
  await this.topbarPage.scrollToTop();
  const before = await this.topbarPage.getBoundingBox();

  await this.topbarPage.scrollBy(120);
  await expect(this.topbarPage.topbar).toHaveClass(/ui-topbar--solid/);
  const after = await this.topbarPage.getBoundingBox();

  expect(before?.height).toBe(after?.height);
  expect(before?.y).toBe(after?.y);
});

Then('the topbar should remain stable across 10 scroll cycles', { timeout: 30_000 }, async function (this: TopbarWorld) {
  for (let i = 0; i < 10; i++) {
    await this.topbarPage.scrollBy(120);
    await expect(this.topbarPage.topbar).toHaveClass(/ui-topbar--solid/);

    await this.topbarPage.scrollToTop();
    await expect(this.topbarPage.topbar).toHaveClass(/ui-topbar--transparent/);

    const box = await this.topbarPage.getBoundingBox();
    expect(box?.height).toBeGreaterThan(0);
  }
});

Then('the topbar vertical position should not shift during scroll transition', async function (this: TopbarWorld) {
  await this.topbarPage.scrollToTop();
  const before = await this.topbarPage.getBoundingBox();

  await this.topbarPage.scrollBy(120);
  const after = await this.topbarPage.getBoundingBox();

  expect(Math.abs((before?.y ?? 0) - (after?.y ?? 0))).toBeLessThanOrEqual(1);
});
