import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../../support/world';
import { DemoPage } from '../../../pages/DemoPage';
import { ToastPage, type ToastColors } from '../../../pages/ToastPage';

// ── Reused generic steps for this feature ───────────────────────────────────
// "the user prefers reduced motion" → number-input.steps.ts

type ToastWorld = PlaywrightWorld & { toastPage: ToastPage; colorsBefore: ToastColors[] };

/** Below the 5 s step timeout of Cucumber, so that a failure is the assertion's. */
const ASSERTION_TIMEOUT = { timeout: 2000 };

/** Each variant of the gallery renders a title and a description. */
const TEXTS_PER_TOAST = 2;

Given('I navigate to the Toast demo page', async function (this: ToastWorld) {
  this.toastPage = new ToastPage(this.page);
  await this.toastPage.goto();
});

Given('I use the {word} theme', async function (this: ToastWorld, theme: string) {
  await new DemoPage(this.page).useTheme(theme);
});

// ── Actions ─────────────────────────────────────────────────────────────────

When('I save the changes', async function (this: ToastWorld) {
  await this.toastPage.saveChanges();
});

When('I export the two reports', async function (this: ToastWorld) {
  await this.toastPage.exportReports();
});

When('{float} second(s) pass(es)', async function (this: ToastWorld, seconds: number) {
  await this.toastPage.passTime(seconds);
});

When('I place the pointer over the toast {string}', async function (this: ToastWorld, testId: string) {
  await this.toastPage.pointAt(testId);
});

When('I move the pointer away from the toast', async function (this: ToastWorld) {
  await this.toastPage.pointAway();
});

When('I move the focus to the close button of the toast {string}', async function (this: ToastWorld, testId: string) {
  await this.toastPage.tabToCloseButton(testId);
});

When('I move the focus out of the toast', async function (this: ToastWorld) {
  await this.toastPage.tabOutOfToast();
});

When('I activate the focused close button with {string}', async function (this: ToastWorld, key: string) {
  await this.toastPage.pressKey(key);
});

When('I close the toast {string}', async function (this: ToastWorld, testId: string) {
  await this.toastPage.close(testId);
});

When('I add the note {string} with the keyboard', async function (this: ToastWorld, note: string) {
  await this.toastPage.addNote(note);
});

When('I keep typing {string}', async function (this: ToastWorld, text: string) {
  await this.toastPage.keepTyping(text);
});

When('I switch from the light theme to the dark theme', async function (this: ToastWorld) {
  this.colorsBefore = await this.toastPage.galleryColors();
  await new DemoPage(this.page).useTheme('dark');
});

// ── Visibility ──────────────────────────────────────────────────────────────

Then('the toast {string} should be visible', async function (this: ToastWorld, testId: string) {
  await expect(this.toastPage.toast(testId)).toBeVisible(ASSERTION_TIMEOUT);
});

// A Toast that is closing stays visible until its animation ends, so being open
// also means that it has not asked to close.
Then('the toast {string} should still be open', async function (this: ToastWorld, testId: string) {
  await expect(this.toastPage.toast(testId)).toBeVisible(ASSERTION_TIMEOUT);
  await expect(this.toastPage.closeRequests(testId)).toHaveText('0', ASSERTION_TIMEOUT);
});

Then('the toast {string} should disappear', async function (this: ToastWorld, testId: string) {
  await expect(this.toastPage.toast(testId)).toHaveCount(0, ASSERTION_TIMEOUT);
});

Then('the toast {string} should have asked to close {int} time(s)', async function (this: ToastWorld, testId: string, times: number) {
  await expect(this.toastPage.closeRequests(testId)).toHaveText(String(times), ASSERTION_TIMEOUT);
});

Then('every toast variant should be visible', async function (this: ToastWorld) {
  for (const variant of this.toastPage.galleryVariants) {
    await expect(this.toastPage.variant(variant)).toBeVisible(ASSERTION_TIMEOUT);
  }
});

Then('the toast {string} should show {string}', async function (this: ToastWorld, testId: string, text: string) {
  await expect(this.toastPage.toast(testId).getByText(text, { exact: true })).toBeVisible(ASSERTION_TIMEOUT);
});

// ── Appearance ──────────────────────────────────────────────────────────────

Then('every toast variant should have its own color', async function (this: ToastWorld) {
  const colors = await this.toastPage.galleryColors();
  expect(new Set(colors.map(({ background }) => background)).size).toBe(colors.length);
  expect(new Set(colors.map(({ icon }) => icon)).size).toBe(colors.length);
});

Then('every toast variant should have its own decorative icon', async function (this: ToastWorld) {
  const icons = await this.toastPage.galleryIcons();
  expect(new Set(icons.map(({ shape }) => shape)).size).toBe(icons.length);
  expect(icons.every(({ isDecorative }) => isDecorative)).toBe(true);
});

Then('every toast variant should have changed its colors', async function (this: ToastWorld) {
  const colorsAfter = await this.toastPage.galleryColors();
  for (const [index, before] of this.colorsBefore.entries()) {
    const after = colorsAfter[index];
    expect(after.background).not.toBe(before.background);
    expect(after.border).not.toBe(before.border);
    expect(after.icon).not.toBe(before.icon);
    expect(after.text).not.toBe(before.text);
  }
});

Then('the toast {string} should show only its own icon', async function (this: ToastWorld, testId: string) {
  await expect(this.toastPage.customIcon(testId)).toBeVisible(ASSERTION_TIMEOUT);
  await expect(this.toastPage.defaultIcon(testId)).toHaveCount(0);
});

Then('the toast {string} should keep the color and the role of an error', async function (this: ToastWorld, testId: string) {
  await expect(this.toastPage.message(testId, 'alert')).toHaveAttribute('aria-live', 'assertive');
  expect(await this.toastPage.colors(testId)).toEqual(await this.toastPage.colors('ui-toast-error'));
});

Then('the toast {string} should have played {int} animation(s)', async function (this: ToastWorld, testId: string, count: number) {
  expect(await this.toastPage.playedAnimations(testId)).toBe(count);
});

// ── Accessibility ───────────────────────────────────────────────────────────

Then('every toast variant should announce its message', async function (this: ToastWorld, dataTable: DataTable) {
  for (const { variant, role, politeness, message } of dataTable.hashes()) {
    const testId = `ui-toast-${variant}`;
    const region = this.toastPage.message(testId, role as 'status' | 'alert');
    await expect(region).toHaveAttribute('aria-live', politeness, ASSERTION_TIMEOUT);
    await expect(region).toContainText(message, ASSERTION_TIMEOUT);
    await expect(this.toastPage.unannouncedText(testId)).toHaveCount(0, ASSERTION_TIMEOUT);
  }
});

Then('the close button of the toast {string} should show that it has the focus', async function (this: ToastWorld, testId: string) {
  const closeButton = this.toastPage.closeButton(testId);
  await expect(closeButton).toBeFocused(ASSERTION_TIMEOUT);
  expect(await this.toastPage.hasFocusIndicator(closeButton)).toBe(true);
});

Then('the note field should have the focus', async function (this: ToastWorld) {
  await expect(this.toastPage.noteField).toBeFocused(ASSERTION_TIMEOUT);
});

Then('the note field should contain {string}', async function (this: ToastWorld, text: string) {
  await expect(this.toastPage.noteField).toHaveValue(text, ASSERTION_TIMEOUT);
});

Then('the toast variants should have no accessibility violations, contrast included', async function (this: ToastWorld) {
  await this.toastPage.waitForSettledGallery();
  const results = await new AxeBuilder({ page: this.page })
    .include(this.toastPage.gallerySelector)
    .analyze();
  expect(results.violations).toEqual([]);

  // Guards against an empty audit: every title and description must have been measured.
  const measured = results.passes.find(({ id }) => id === 'color-contrast')?.nodes.length ?? 0;
  expect(measured).toBeGreaterThanOrEqual(this.toastPage.galleryVariants.length * TEXTS_PER_TOAST);
});
