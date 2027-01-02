import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../../support/world';
import { TabsPage, TRANSPARENT, type ElementLook, type GalleryLook, type TabsLook } from '../../../pages/TabsPage';

// ── Reused generic steps for this feature ───────────────────────────────────
// "I use the {word} theme" → toast.steps.ts
// "the user prefers reduced motion" → number-input.steps.ts
// "I press the Tab key" → topbar-sticky-solid.steps.ts

type TabsWorld = PlaywrightWorld & {
  tabsPage: TabsPage;
  /** Labels of the tabs that got the focus while going through a Tabs. */
  focusedTabs: string[];
  /** Look of the selected tab in each variant, before choosing another one. */
  selectedLooks: ElementLook[];
  /** Look of a tab that is not selected in each variant, before choosing it. */
  otherLooks: ElementLook[];
  looksBefore: GalleryLook[];
};

/** Below the 5 s step timeout of Cucumber, so that a failure is the assertion's. */
const ASSERTION_TIMEOUT = { timeout: 2000 };

/** The audit covers 25 Tabs, and takes longer in Firefox and WebKit. */
const AUDIT_TIMEOUT = { timeout: 20_000 };

/** Two of each of the 25 Tabs of the gallery: the selected one and another available one. */
const AVAILABLE_GALLERY_TABS = 50;

const NO_CHANGE = 'ninguna';

/** "Resumen, Detalles" → ["Resumen", "Detalles"] */
const toList = (labels: string) => labels.split(', ');

const heightsOf = (boxes: { top: number; bottom: number }[]) => boxes.map(({ top, bottom }) => bottom - top);

/** Colors of every part of a Tabs, always in the same order. */
const colorsOf = (look: TabsLook): string[] => Object.values(look).flatMap((part) => Object.values(part) as string[]);

Given('I navigate to the Tabs demo page', async function (this: TabsWorld) {
  this.tabsPage = new TabsPage(this.page);
  await this.tabsPage.goto();
});

// ── Actions ─────────────────────────────────────────────────────────────────

When('I click the tab {string} of the tabs {string}', async function (this: TabsWorld, label: string, testId: string) {
  await this.tabsPage.clickTab(testId, label);
});

When('I click the disabled tab {string} of the tabs {string}', async function (this: TabsWorld, label: string, testId: string) {
  await this.tabsPage.clickDisabledTab(testId, label);
});

When('I click the tab {string} of the tabs {string} watching its animations', async function (this: TabsWorld, label: string, testId: string) {
  await this.tabsPage.clickTabWatchingAnimations(testId, label);
});

When('I click the button that takes the tabs {string} to "Reseñas"', async function (this: TabsWorld, testId: string) {
  await this.tabsPage.clickExternalButton(testId);
});

When('I move the focus to the tab {string} of the tabs {string}', async function (this: TabsWorld, label: string, testId: string) {
  await this.tabsPage.focusTab(testId, label);
});

When('I reach the tabs {string} with the Tab key', async function (this: TabsWorld, testId: string) {
  await this.tabsPage.reachWithTabKey(testId);
});

When('I press Tab from the button before the tabs {string} to the button after them', async function (this: TabsWorld, testId: string) {
  this.focusedTabs = await this.tabsPage.tabThrough(testId);
});

When('I press {string} on the tabs', async function (this: TabsWorld, key: string) {
  await this.tabsPage.pressKey(key);
});

When('I type {string} in the text field of the tabs {string}', async function (this: TabsWorld, text: string, testId: string) {
  await this.tabsPage.typeInTextField(testId, text);
});

When('I select the tab {string} in every tabs variant', async function (this: TabsWorld, label: string) {
  await this.tabsPage.selectInEveryVariant(label);
});

When('I switch the tabs from the light theme to the dark theme', async function (this: TabsWorld) {
  this.looksBefore = await this.tabsPage.galleryLooks();
  await this.tabsPage.switchToDarkTheme();
});

// ── Tabs and selection ──────────────────────────────────────────────────────

Then('the tabs {string} should show the tabs {string}', async function (this: TabsWorld, testId: string, labels: string) {
  await expect(this.tabsPage.tabs(testId)).toHaveText(toList(labels), ASSERTION_TIMEOUT);
  for (const label of toList(labels)) {
    await expect(this.tabsPage.tab(testId, label)).toBeVisible(ASSERTION_TIMEOUT);
  }
});

Then('all the tabs of the gallery should show the tabs {string}', async function (this: TabsWorld, labels: string) {
  for (const testId of this.tabsPage.galleryTestIds) {
    await expect(this.tabsPage.tabs(testId)).toHaveText(toList(labels), ASSERTION_TIMEOUT);
  }
});

Then('only the tab {string} of the tabs {string} should be selected, with only its panel visible', async function (this: TabsWorld, label: string, testId: string) {
  await expect(this.tabsPage.selectedTabs(testId)).toHaveText([label], ASSERTION_TIMEOUT);
  await expect(this.tabsPage.visiblePanels(testId)).toHaveCount(1, ASSERTION_TIMEOUT);
  await expect(this.tabsPage.panel(testId, label)).toBeVisible(ASSERTION_TIMEOUT);
});

// The panels are counted too: without them, a Tabs that renders none would pass.
Then('no tab of the tabs {string} should be selected, and no panel visible', async function (this: TabsWorld, testId: string) {
  await expect(this.tabsPage.selectedTabs(testId)).toHaveCount(0, ASSERTION_TIMEOUT);
  await expect(this.tabsPage.panels(testId)).not.toHaveCount(0, ASSERTION_TIMEOUT);
  await expect(this.tabsPage.visiblePanels(testId)).toHaveCount(0, ASSERTION_TIMEOUT);
});

Then('the tabs {string} should have notified only the keys {string}, in that order', async function (this: TabsWorld, testId: string, keys: string) {
  await expect(this.tabsPage.notifiedKeys(testId)).toHaveText(keys, ASSERTION_TIMEOUT);
});

Then('the tabs {string} should have notified no change', async function (this: TabsWorld, testId: string) {
  await expect(this.tabsPage.notifiedKeys(testId)).toHaveText(NO_CHANGE, ASSERTION_TIMEOUT);
});

Then('the text field of the tabs {string} should show {string}', async function (this: TabsWorld, testId: string, text: string) {
  await expect(this.tabsPage.textField(testId)).toHaveValue(text, ASSERTION_TIMEOUT);
});

// ── Focus ───────────────────────────────────────────────────────────────────

Then('the tab {string} of the tabs {string} should have the focus', async function (this: TabsWorld, label: string, testId: string) {
  await expect(this.tabsPage.tab(testId, label)).toBeFocused(ASSERTION_TIMEOUT);
});

Then('only the tab {string} of the tabs {string} should have received the focus on the way', async function (this: TabsWorld, label: string, testId: string) {
  await expect(this.tabsPage.tab(testId, label)).toBeVisible(ASSERTION_TIMEOUT);
  expect(this.focusedTabs).toEqual([label]);
});

Then('the text field of the tabs {string} should have the focus', async function (this: TabsWorld, testId: string) {
  await expect(this.tabsPage.textField(testId)).toBeFocused(ASSERTION_TIMEOUT);
});

Then('the panel {string} of the tabs {string} should have the focus', async function (this: TabsWorld, label: string, testId: string) {
  await expect(this.tabsPage.panel(testId, label)).toBeFocused(ASSERTION_TIMEOUT);
});

Then('only the tab {string} of the tabs {string} should show the focus indicator', async function (this: TabsWorld, label: string, testId: string) {
  await expect(this.tabsPage.tab(testId, label)).toBeFocused(ASSERTION_TIMEOUT);
  expect(await this.tabsPage.tabsWithFocusIndicator(testId)).toEqual([label]);
});

Then('the panel {string} of the tabs {string} should show the focus indicator', async function (this: TabsWorld, label: string, testId: string) {
  await expect(this.tabsPage.panel(testId, label)).toBeFocused(ASSERTION_TIMEOUT);
  expect(await this.tabsPage.panelHasFocusIndicator(testId, label)).toBe(true);
});

// ── Position and size ───────────────────────────────────────────────────────

Then('each tab of the tabs {string} should be below the previous one', async function (this: TabsWorld, testId: string) {
  const boxes = await this.tabsPage.boxesOfTabs(testId);
  for (const [index, box] of boxes.slice(1).entries()) {
    expect(box.top).toBeGreaterThanOrEqual(boxes[index].bottom);
  }
});

Then('each tab of the tabs {string} should be beside the previous one', async function (this: TabsWorld, testId: string) {
  const boxes = await this.tabsPage.boxesOfTabs(testId);
  for (const [index, box] of boxes.slice(1).entries()) {
    expect(box.left).toBeGreaterThanOrEqual(boxes[index].right);
    expect(box.top).toBe(boxes[index].top);
  }
});

Then('the panel of the tabs {string} should be beside the tab list', async function (this: TabsWorld, testId: string) {
  const list = await this.tabsPage.boxOf(this.tabsPage.tabList(testId));
  const panel = await this.tabsPage.boxOf(this.tabsPage.visiblePanels(testId));
  expect(panel.left).toBeGreaterThanOrEqual(list.right);
  // Side by side: below and to the right would not be "beside"
  expect(panel.top).toBeLessThan(list.bottom);
});

Then('the panel of the tabs {string} should be below the tab list', async function (this: TabsWorld, testId: string) {
  const list = await this.tabsPage.boxOf(this.tabsPage.tabList(testId));
  const panel = await this.tabsPage.boxOf(this.tabsPage.visiblePanels(testId));
  expect(panel.top).toBeGreaterThanOrEqual(list.bottom);
});

Then('the tabs of {string} should be taller than the ones of {string}', async function (this: TabsWorld, testId: string, referenceTestId: string) {
  await expect(this.tabsPage.tabs(testId)).not.toHaveCount(0, ASSERTION_TIMEOUT);
  const heights = heightsOf(await this.tabsPage.boxesOfTabs(testId));
  const references = heightsOf(await this.tabsPage.boxesOfTabs(referenceTestId));
  expect(Math.min(...heights)).toBeGreaterThan(Math.max(...references));
});

// ── Appearance ──────────────────────────────────────────────────────────────

Then('the tab {string} of the tabs {string} should look dimmed next to {string}', async function (this: TabsWorld, label: string, testId: string, reference: string) {
  expect(await this.tabsPage.opacityOf(testId, label)).toBeLessThan(
    await this.tabsPage.opacityOf(testId, reference)
  );
});

Then('every tabs variant should look different from the others of its color', async function (this: TabsWorld) {
  const looks = await this.tabsPage.galleryLooks();
  for (const color of new Set(looks.map((item) => item.color))) {
    const variants = looks.filter((item) => item.color === color).map(({ look }) => colorsOf(look).join());
    expect(new Set(variants).size, color).toBe(variants.length);
  }
});

// The user tells an underlined tab by its text and its line, and the others by their fill.
Then('the selected tab of every tabs color should be different from the others of its variant', async function (this: TabsWorld) {
  const looks = await this.tabsPage.galleryLooks();
  for (const variant of new Set(looks.map((item) => item.variant))) {
    const colors = looks
      .filter((item) => item.variant === variant)
      .map(({ look: { selectedTab } }) => (variant === 'underlined' ? selectedTab.text : selectedTab.background));
    expect(new Set(colors).size, variant).toBe(colors.length);
  }
});

Then('the tab {string} should stand out from {string} in every tabs variant', async function (this: TabsWorld, selected: string, other: string) {
  this.selectedLooks = await this.tabsPage.looksInEveryVariant(selected);
  this.otherLooks = await this.tabsPage.looksInEveryVariant(other);
  for (const [index, look] of this.selectedLooks.entries()) {
    expect(look).not.toEqual(this.otherLooks[index]);
  }
});

Then('in every tabs variant the tab {string} should have taken the look of selected from {string}', async function (this: TabsWorld, selected: string, previous: string) {
  expect(await this.tabsPage.looksInEveryVariant(selected)).toEqual(this.selectedLooks);
  expect(await this.tabsPage.looksInEveryVariant(previous)).toEqual(this.otherLooks);
});

Then('the tabs {string} should have played no animation', async function (this: TabsWorld, testId: string) {
  await expect(this.tabsPage.root(testId)).toBeVisible(ASSERTION_TIMEOUT);
  expect(await this.tabsPage.playedAnimations()).toEqual([]);
});

Then('all the tabs of the gallery should have taken the colors of the dark theme without reloading the page', async function (this: TabsWorld) {
  const looksAfter = await this.tabsPage.galleryLooks();
  for (const [index, { color, variant, look }] of looksAfter.entries()) {
    expect(look, `${color} ${variant}`).toEqual(await this.tabsPage.definedLook(color, variant));

    const colorsBefore = colorsOf(this.looksBefore[index].look);
    for (const [position, after] of colorsOf(look).entries()) {
      if (after !== TRANSPARENT) expect(after, `${color} ${variant}`).not.toBe(colorsBefore[position]);
    }
  }
  expect(await this.tabsPage.isStillTheSamePage()).toBe(true);
});

// ── Accessibility ───────────────────────────────────────────────────────────

Then('only the tabs {string} of the tabs {string} should be exposed as disabled', async function (this: TabsWorld, labels: string, testId: string) {
  await expect(this.tabsPage.disabledTabs(testId)).toHaveText(toList(labels), ASSERTION_TIMEOUT);
});

Then('each tab of the tabs {string} should point to a panel of its own group', async function (this: TabsWorld, testId: string) {
  const labels = await this.tabsPage.tabs(testId).allTextContents();
  expect(labels).not.toEqual([]);
  expect(await this.tabsPage.tabsLinkedToTheirPanel(testId)).toEqual(labels);
});

Then('a screen reader should get one tab list with the tabs {string} from the tabs {string}, with only {string} selected', async function (this: TabsWorld, labels: string, testId: string, selected: string) {
  const elements = await this.tabsPage.exposedElements(testId);
  expect(elements.filter(({ role }) => role === 'tablist')).toHaveLength(1);
  const tabs = elements.filter(({ role }) => role === 'tab');
  expect(tabs.map(({ name }) => name)).toEqual(toList(labels));
  expect(tabs.filter(({ isSelected }) => isSelected).map(({ name }) => name)).toEqual([selected]);
});

Then('a screen reader should get only the panel {string} from the tabs {string}', async function (this: TabsWorld, label: string, testId: string) {
  const panels = (await this.tabsPage.exposedElements(testId)).filter(({ role }) => role === 'tabpanel');
  expect(panels.map(({ name }) => name)).toEqual([label]);
});

Then('a screen reader should get the tab list {string} from the tabs {string}', async function (this: TabsWorld, name: string, testId: string) {
  const lists = (await this.tabsPage.exposedElements(testId)).filter(({ role }) => role === 'tablist');
  expect(lists.map((list) => list.name)).toEqual([name]);
});

Then('the tabs of the gallery should have no accessibility violations, contrast included', AUDIT_TIMEOUT, async function (this: TabsWorld) {
  await this.tabsPage.prepareGalleryAudit();
  const { passes, violations } = await new AxeBuilder({ page: this.page })
    .include(this.tabsPage.gallerySelector)
    .analyze();
  expect(violations).toEqual([]);

  // Guards against an empty audit: the contrast of every available tab must have been measured.
  const measured = passes
    .filter(({ id }) => id === 'color-contrast')
    .flatMap(({ nodes }) => nodes.map(({ target }) => String(target[0])));
  const available = await this.tabsPage.availableGalleryTabs();
  expect(available).toHaveLength(AVAILABLE_GALLERY_TABS);
  expect((await this.tabsPage.tabsWith(measured)).sort()).toEqual(available.sort());
});
