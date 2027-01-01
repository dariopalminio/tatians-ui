import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../../support/world';
import { BadgePage, type GalleryLook } from '../../../pages/BadgePage';

// ── Reused generic steps for this feature ───────────────────────────────────
// "I use the {word} theme" → toast.steps.ts
// "I press the Tab key" → topbar-sticky-solid.steps.ts

type BadgeWorld = PlaywrightWorld & { badgePage: BadgePage; looksBefore: GalleryLook[] };

/** Below the 5 s step timeout of Cucumber, so that a failure is the assertion's. */
const ASSERTION_TIMEOUT = { timeout: 2000 };

const TRANSPARENT = 'rgba(0, 0, 0, 0)';

Given('I navigate to the Badge demo page', async function (this: BadgeWorld) {
  this.badgePage = new BadgePage(this.page);
  await this.badgePage.goto();
});

// ── Actions ─────────────────────────────────────────────────────────────────

When('I mark the inbox of the badge as read with the keyboard', async function (this: BadgeWorld) {
  await this.badgePage.markInboxAsRead();
});

When('I move the focus to the button of the badge {string}', async function (this: BadgeWorld, testId: string) {
  await this.badgePage.focusChild(testId);
});

When('I click on the part of the indicator that covers the button of the badge {string}', async function (this: BadgeWorld, testId: string) {
  await this.badgePage.clickOverlap(testId);
});

When('I switch the badges from the light theme to the dark theme', async function (this: BadgeWorld) {
  this.looksBefore = await this.badgePage.galleryLooks();
  await this.badgePage.switchToDarkTheme();
});

// ── Content ─────────────────────────────────────────────────────────────────

Then('the child of the badge {string} should be visible', async function (this: BadgeWorld, testId: string) {
  await expect(this.badgePage.child(testId)).toBeVisible(ASSERTION_TIMEOUT);
});

Then('the badge {string} should show {string}', async function (this: BadgeWorld, testId: string, text: string) {
  await expect(this.badgePage.indicatorText(testId, text)).toBeVisible(ASSERTION_TIMEOUT);
});

Then('the badge {string} should show no indicator', async function (this: BadgeWorld, testId: string) {
  await expect(this.badgePage.badge(testId)).toBeVisible(ASSERTION_TIMEOUT);
  await expect(this.badgePage.indicator(testId)).toBeHidden(ASSERTION_TIMEOUT);
});

Then('the badge {string} should show a dot without text', async function (this: BadgeWorld, testId: string) {
  await expect(this.badgePage.indicator(testId)).toBeVisible(ASSERTION_TIMEOUT);
  await expect(this.badgePage.indicator(testId)).toHaveText('');
  const { width, height, radius } = await this.badgePage.outline(testId);
  expect(width).toBe(height);
  expect(radius).toBe(width / 2);
});

Then('every badge of the gallery should show {string}', async function (this: BadgeWorld, text: string) {
  for (const testId of this.badgePage.galleryTestIds) {
    await expect(this.badgePage.indicatorText(testId, text)).toBeVisible(ASSERTION_TIMEOUT);
  }
});

// ── Position ────────────────────────────────────────────────────────────────

Then('the indicator of the badge {string} should be on the {string} corner of its child', async function (this: BadgeWorld, testId: string, corner: string) {
  expect(await this.badgePage.coveredCorners(testId)).toEqual([corner]);
});

Then('the badge {string} should not cover the text next to it', async function (this: BadgeWorld, testId: string) {
  expect(await this.badgePage.coversNextText(testId)).toBe(false);
});

// ── Appearance ──────────────────────────────────────────────────────────────

Then('the indicator of the badge {string} should have the {string} color', async function (this: BadgeWorld, testId: string, color: string) {
  const { background } = await this.badgePage.look(testId);
  expect(background).not.toBe(TRANSPARENT);
  expect(background).toBe(await this.badgePage.definedColor(color, 'solid-bg'));
});

Then('every badge color should be different from the others', async function (this: BadgeWorld) {
  const looks = await this.badgePage.galleryLooks();
  for (const variant of new Set(looks.map((look) => look.variant))) {
    const backgrounds = looks
      .filter((look) => look.variant === variant)
      .map(({ background }) => background);
    expect(new Set(backgrounds).size).toBe(backgrounds.length);
  }
});

Then('every badge variant should look different from the others of its color', async function (this: BadgeWorld) {
  const looks = await this.badgePage.galleryLooks();
  for (const color of new Set(looks.map((look) => look.color))) {
    const variants = looks
      .filter((look) => look.color === color)
      .map(({ background, text, border }) => `${background} ${text} ${border}`);
    expect(new Set(variants).size).toBe(variants.length);
  }
});

Then('the indicator of the badge {string} should have fully rounded ends', async function (this: BadgeWorld, testId: string) {
  const { width, height, radius } = await this.badgePage.outline(testId);
  expect(radius).toBe(Math.min(width, height) / 2);
});

Then('the indicator of the badge {string} should be less rounded than the one of {string}', async function (this: BadgeWorld, testId: string, referenceTestId: string) {
  const { radius } = await this.badgePage.outline(testId);
  expect(radius).toBeLessThan((await this.badgePage.outline(referenceTestId)).radius);
});

Then('every badge of the gallery should have taken the colors of the dark theme without reloading the page', async function (this: BadgeWorld) {
  const looksAfter = await this.badgePage.galleryLooks();
  for (const [index, before] of this.looksBefore.entries()) {
    const { background, text, defined } = looksAfter[index];
    expect({ background, text }).toEqual(defined);
    expect(background).not.toBe(before.background);
    expect(text).not.toBe(before.text);
  }
  expect(await this.badgePage.isStillTheSamePage()).toBe(true);
});

// ── Interaction ─────────────────────────────────────────────────────────────

Then('the child of the badge {string} should have the focus', async function (this: BadgeWorld, testId: string) {
  await expect(this.badgePage.child(testId)).toBeFocused(ASSERTION_TIMEOUT);
});

Then('the button of the badge {string} should have been activated {int} time(s)', async function (this: BadgeWorld, testId: string, times: number) {
  await expect(this.badgePage.activations(testId)).toHaveText(String(times), ASSERTION_TIMEOUT);
});

Then('the button after the badge {string} should have the focus', async function (this: BadgeWorld, testId: string) {
  await expect(this.badgePage.buttonAfter(testId)).toBeFocused(ASSERTION_TIMEOUT);
});

// ── Accessibility ───────────────────────────────────────────────────────────

Then('a screen reader should get {string} from the badge {string}', async function (this: BadgeWorld, text: string, testId: string) {
  expect(await this.badgePage.exposedContent(testId)).toContain(text);
});

Then('a screen reader should not get {string} from the badge {string}', async function (this: BadgeWorld, text: string, testId: string) {
  expect(await this.badgePage.exposedContent(testId)).not.toContain(text);
});

Then('a screen reader should get {string} only once from the badge {string}, without a separate {string}', async function (this: BadgeWorld, description: string, testId: string, count: string) {
  const [before, ...after] = (await this.badgePage.exposedContent(testId)).split(description);
  expect(after).toHaveLength(1);
  expect(before + after[0]).not.toContain(count);
});

Then('a screen reader should get only the child from the badge {string}', async function (this: BadgeWorld, testId: string) {
  const child = await this.badgePage.exposedChild(testId);
  expect(child).not.toBe('');
  expect(await this.badgePage.exposedContent(testId)).toBe(child);
});

Then('the badges of the gallery should have no accessibility violations, contrast included', async function (this: BadgeWorld) {
  await this.badgePage.prepareGalleryAudit();
  const results = await new AxeBuilder({ page: this.page })
    .include(this.badgePage.gallerySelector)
    .analyze();
  expect(results.violations).toEqual([]);

  // Guards against an empty audit: the contrast of every counter must have been measured.
  const measured = results.passes
    .filter(({ id }) => id === 'color-contrast')
    .flatMap(({ nodes }) => nodes.map(({ target }) => String(target[0])));
  const counters = await this.badgePage.countersWith(measured);
  expect(counters.sort()).toEqual([...this.badgePage.galleryTestIds].sort());
});
