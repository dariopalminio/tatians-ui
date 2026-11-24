import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../../../support/world';
import { TextareaPage } from '../../../pages/TextareaPage';

// ── Reused generic steps for this feature ───────────────────────────────────
// "the element {string} should have attribute {string} with value {string}" → link.steps.ts
// "the element {string} should not have the {string} attribute"             → link.steps.ts
// "I navigate to the Home page"                                             → card.steps.ts
// "I open the sidebar if collapsed"                                         → code.steps.ts
// "I click the sidebar menu item {string}"                                  → code.steps.ts
// "the page heading {string} at level {int} should be visible"              → code.steps.ts

type TextareaWorld = PlaywrightWorld & { textareaPage: TextareaPage };

/** Multi-line texts are written in Gherkin with a literal `\n` between lines. */
const LINE_SEPARATOR = '\\n';

const toLines = (text: string): string[] => text.split(LINE_SEPARATOR);

Given('I navigate to the Textarea demo page', async function (this: TextareaWorld) {
  this.textareaPage = new TextareaPage(this.page);
  await this.textareaPage.goto();
});

// ── Actions ─────────────────────────────────────────────────────────────────

When('I write {string} in the textarea {string}', async function (this: TextareaWorld, text: string, testId: string) {
  await this.textareaPage.typeLines(testId, toLines(text));
});

When('I write {int} lines in the textarea {string}', async function (this: TextareaWorld, count: number, testId: string) {
  await this.textareaPage.typeNumberedLines(testId, count);
});

When('I try to write {string} in the textarea {string}', async function (this: TextareaWorld, text: string, testId: string) {
  await this.textareaPage.tryToType(testId, text);
});

// ── Assertions ──────────────────────────────────────────────────────────────

Then('the textarea {string} should contain {string}', async function (this: TextareaWorld, testId: string, text: string) {
  await expect(this.textareaPage.field(testId)).toHaveValue(toLines(text).join('\n'));
});

Then('the last text emitted by the textarea {string} should be {string}', async function (this: TextareaWorld, testId: string, text: string) {
  await expect(this.textareaPage.lastChange(testId)).toHaveText(text);
});

Then('the textarea {string} should be named {string}', async function (this: TextareaWorld, testId: string, name: string) {
  await expect(this.textareaPage.field(testId)).toHaveAccessibleName(name);
});

Then('the textarea {string} should be described by {string}', async function (this: TextareaWorld, testId: string, description: string) {
  await expect(this.textareaPage.field(testId)).toHaveAccessibleDescription(description);
});

Then('the label of the textarea {string} should show the required indicator', async function (this: TextareaWorld, testId: string) {
  await expect(this.textareaPage.label(testId)).toContainText('*');
});

Then('the textarea {string} should report the error {string}', async function (this: TextareaWorld, testId: string, message: string) {
  const helperText = await this.textareaPage.helperText(testId);
  await expect(helperText).toBeVisible();
  await expect(helperText).toHaveText(message);
  await expect(this.textareaPage.field(testId)).toHaveAccessibleDescription(message);
});

Then('the textarea {string} should not show the help {string}', async function (this: TextareaWorld, testId: string, help: string) {
  await expect(this.textareaPage.root(testId).getByText(help)).toHaveCount(0);
});

Then('the textarea {string} should be {int} lines tall', async function (this: TextareaWorld, testId: string, lines: number) {
  expect(await this.textareaPage.heightInLines(testId)).toBe(lines);
});

Then('the textarea {string} should be scrollable', async function (this: TextareaWorld, testId: string) {
  expect(await this.textareaPage.isScrollable(testId)).toBe(true);
});

Then('the textarea {string} should not be scrollable', async function (this: TextareaWorld, testId: string) {
  expect(await this.textareaPage.isScrollable(testId)).toBe(false);
});
