import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { CodePage } from '../../../pages/CodePage';
import { DemoPage } from '../../../pages/DemoPage';
import { MenuPage } from '../../../pages/MenuPage';

type CodeWorld = PlaywrightWorld & { codePage: CodePage };

Given('I navigate to the Code demo page', async function (this: CodeWorld) {
  this.codePage = new CodePage(this.page);
  await this.codePage.goto();
});

// ── Generic heading assertion, shared by the code, link, select and skeleton features ──

Then('the page heading {string} at level {int} should be visible', async function (this: CodeWorld, name: string, level: number) {
  await expect(new DemoPage(this.page).heading(name, level)).toBeVisible();
});

// ── Code element assertions ─────────────────────────────────────────────────

Then('the code element {string} should be visible', async function (this: CodeWorld, testId: string) {
  await expect(this.codePage.codeElement(testId)).toBeVisible();
});

Then('the code element {string} should have text {string}', async function (this: CodeWorld, testId: string, text: string) {
  await expect(this.codePage.codeElement(testId)).toHaveText(text);
});

Then('the code element {string} should render as a {string} element', async function (this: CodeWorld, testId: string, tagName: string) {
  expect(await this.codePage.tagNameOf(testId)).toBe(tagName);
});

Then('the code element {string} should have the CSS class {string}', async function (this: CodeWorld, testId: string, cssClass: string) {
  await expect(this.codePage.codeElement(testId)).toHaveClass(new RegExp(cssClass));
});

Then('the code element {string} should contain text {string}', async function (this: CodeWorld, testId: string, text: string) {
  await expect(this.codePage.codeElement(testId)).toContainText(text);
});

Then('the code element {string} should have attribute {string} with value {string}', async function (this: CodeWorld, testId: string, attr: string, value: string) {
  await expect(this.codePage.codeElement(testId)).toHaveAttribute(attr, value);
});

Then('all code radius variants should be visible with correct attributes', async function (this: CodeWorld, dataTable: DataTable) {
  for (const row of dataTable.hashes()) {
    const el = this.codePage.radiusVariant(row['radius']);
    await expect(el).toBeVisible();
    await expect(el).toHaveAttribute('data-radius', row['radius']);
    await expect(el).toHaveClass(new RegExp(row['class']));
  }
});

// ── Sidebar navigation, shared by the code, link and select features ────────

When('I open the sidebar if collapsed', async function (this: CodeWorld) {
  await new MenuPage(this.page).openSidebarIfCollapsed();
});

When('I click the sidebar menu item {string}', async function (this: CodeWorld, testId: string) {
  await new MenuPage(this.page).expandAndClickItem(testId);
});
