import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PlaywrightWorld } from '../../../support/world';
import { DropdownPage, type Box, type DropdownColors } from '../../../pages/DropdownPage';

// ── Reused generic steps for this feature ───────────────────────────────────
// "I use the {word} theme" → toast.steps.ts
// "the user prefers reduced motion" → number-input.steps.ts
// "I press the Tab key" → topbar-sticky-solid.steps.ts
// "I press the Escape key", "I press the ArrowDown key" → select.steps.ts

type DropdownWorld = PlaywrightWorld & {
  dropdownPage: DropdownPage;
  textBefore: Box;
  colorsBefore: DropdownColors;
};

/** Below the 5 s step timeout of Cucumber, so that a failure is the assertion's. */
const ASSERTION_TIMEOUT = { timeout: 2000 };

const NO_ACTION = 'ninguna';

/** "Editar, Eliminar" → ["Editar", "Eliminar"] */
const toList = (labels: string) => labels.split(', ');

Given('I navigate to the Dropdown demo page', async function (this: DropdownWorld) {
  this.dropdownPage = new DropdownPage(this.page);
  await this.dropdownPage.goto();
});

// ── Actions ─────────────────────────────────────────────────────────────────

When('I click the trigger of the dropdown {string}', async function (this: DropdownWorld, testId: string) {
  await this.dropdownPage.clickTrigger(testId);
});

When('I click the disabled trigger of the dropdown {string}', async function (this: DropdownWorld, testId: string) {
  await this.dropdownPage.clickDisabledTrigger(testId);
});

When('I move the focus to the trigger of the dropdown {string}', async function (this: DropdownWorld, testId: string) {
  await this.dropdownPage.focusTrigger(testId);
});

When('I open the menu of the dropdown {string}', async function (this: DropdownWorld, testId: string) {
  await this.dropdownPage.open(testId);
});

When('I open the menu of the dropdown {string} with the keyboard', async function (this: DropdownWorld, testId: string) {
  await this.dropdownPage.openWithKeyboard(testId);
});

When('I open the menu of the dropdown {string} over the text below it', async function (this: DropdownWorld, testId: string) {
  this.textBefore = await this.dropdownPage.openOverText(testId);
});

When('I open the menu of the dropdown {string} watching its animations', async function (this: DropdownWorld, testId: string) {
  await this.dropdownPage.openWatchingAnimations(testId);
});

When('I open the dialog that contains the dropdown {string}', async function (this: DropdownWorld, testId: string) {
  await this.dropdownPage.openDialogAround(testId);
});

When('I click the item {string} of the dropdown {string}', async function (this: DropdownWorld, label: string, testId: string) {
  await this.dropdownPage.clickItem(testId, label);
});

When('I click the disabled item {string} of the dropdown {string}', async function (this: DropdownWorld, label: string, testId: string) {
  await this.dropdownPage.clickDisabledItem(testId, label);
});

When('I move the focus to the item {string} of the dropdown {string}', async function (this: DropdownWorld, label: string, testId: string) {
  await this.dropdownPage.focusItem(testId, label);
});

When('I press {string} on the dropdown', async function (this: DropdownWorld, key: string) {
  await this.dropdownPage.pressKey(key);
});

When('I type {string} on the dropdown', async function (this: DropdownWorld, text: string) {
  await this.dropdownPage.type(text);
});

When('I click on an empty area outside the dropdown', async function (this: DropdownWorld) {
  await this.dropdownPage.clickEmptyArea();
});

When('I click on the text field next to the dropdown', async function (this: DropdownWorld) {
  await this.dropdownPage.clickTextField();
});

When('the system changes from the light theme to the dark theme with the dropdown {string} open', async function (this: DropdownWorld, testId: string) {
  this.colorsBefore = await this.dropdownPage.colors(testId);
  await this.dropdownPage.switchSystemToDarkTheme();
});

// ── Open and closed ─────────────────────────────────────────────────────────

Then('the dropdown {string} should be open', async function (this: DropdownWorld, testId: string) {
  await expect(this.dropdownPage.panel(testId)).toBeVisible(ASSERTION_TIMEOUT);
  await expect(this.dropdownPage.trigger(testId)).toHaveAttribute('aria-expanded', 'true', ASSERTION_TIMEOUT);
});

// The state of the trigger is checked too: without it, a menu that never opens would pass.
Then('the dropdown {string} should be closed', async function (this: DropdownWorld, testId: string) {
  await expect(this.dropdownPage.panel(testId)).toHaveCount(0, ASSERTION_TIMEOUT);
  await expect(this.dropdownPage.trigger(testId)).toHaveAttribute('aria-expanded', 'false', ASSERTION_TIMEOUT);
});

Then('the menu of the dropdown {string} should show the items {string}', async function (this: DropdownWorld, testId: string, labels: string) {
  await expect(this.dropdownPage.items(testId)).toHaveText(toList(labels), ASSERTION_TIMEOUT);
  for (const label of toList(labels)) {
    await expect(this.dropdownPage.item(testId, label)).toBeVisible(ASSERTION_TIMEOUT);
  }
});

Then('the dialog of the dropdown {string} should be open', async function (this: DropdownWorld, testId: string) {
  await expect(this.dropdownPage.dialog(testId)).toBeVisible(ASSERTION_TIMEOUT);
});

// ── Actions that have run ───────────────────────────────────────────────────

Then('the dropdown {string} should have run only the action {string}, once', async function (this: DropdownWorld, testId: string, action: string) {
  await expect(this.dropdownPage.ranActions(testId)).toHaveText(action, ASSERTION_TIMEOUT);
});

Then('the dropdown {string} should have run no action', async function (this: DropdownWorld, testId: string) {
  await expect(this.dropdownPage.ranActions(testId)).toHaveText(NO_ACTION, ASSERTION_TIMEOUT);
});

// ── Focus ───────────────────────────────────────────────────────────────────

Then('the trigger of the dropdown {string} should have the focus', async function (this: DropdownWorld, testId: string) {
  await expect(this.dropdownPage.trigger(testId)).toBeFocused(ASSERTION_TIMEOUT);
});

Then('the panel of the dropdown {string} should have the focus', async function (this: DropdownWorld, testId: string) {
  await expect(this.dropdownPage.panel(testId)).toBeFocused(ASSERTION_TIMEOUT);
});

Then('the item {string} of the dropdown {string} should have the focus', async function (this: DropdownWorld, label: string, testId: string) {
  await expect(this.dropdownPage.item(testId, label)).toBeFocused(ASSERTION_TIMEOUT);
});

Then('the text field next to the dropdown should have the focus', async function (this: DropdownWorld) {
  await expect(this.dropdownPage.textField).toBeFocused(ASSERTION_TIMEOUT);
});

Then('the focus should be inside the dialog of the dropdown {string}', async function (this: DropdownWorld, testId: string) {
  await expect(this.dropdownPage.dialog(testId).locator(':focus')).toHaveCount(1, ASSERTION_TIMEOUT);
});

Then('only the item {string} of the dropdown {string} should show the focus indicator', async function (this: DropdownWorld, label: string, testId: string) {
  await expect(this.dropdownPage.item(testId, label)).toBeFocused(ASSERTION_TIMEOUT);
  expect(await this.dropdownPage.itemsWithFocusIndicator(testId)).toEqual([label]);
});

// ── Appearance ──────────────────────────────────────────────────────────────

Then('the item {string} of the dropdown {string} should look dimmed next to {string}', async function (this: DropdownWorld, label: string, testId: string, reference: string) {
  expect(await this.dropdownPage.opacityOf(testId, label)).toBeLessThan(
    await this.dropdownPage.opacityOf(testId, reference)
  );
});

Then('the item {string} of the dropdown {string} should show its icon before its label', async function (this: DropdownWorld, label: string, testId: string) {
  await expect(this.dropdownPage.itemIcon(testId, label)).toBeVisible(ASSERTION_TIMEOUT);
  const icon = await this.dropdownPage.boxOf(this.dropdownPage.itemIcon(testId, label));
  const text = await this.dropdownPage.boxOf(this.dropdownPage.itemLabel(testId, label));
  expect(icon.right).toBeLessThanOrEqual(text.left);
  // Side by side: one on top of the other would not be "before"
  expect(icon.top).toBeLessThan(text.bottom);
  expect(text.top).toBeLessThan(icon.bottom);
});

Then('the item {string} of the dropdown {string} should show only its label', async function (this: DropdownWorld, label: string, testId: string) {
  await expect(this.dropdownPage.itemLabel(testId, label)).toBeVisible(ASSERTION_TIMEOUT);
  await expect(this.dropdownPage.itemIcon(testId, label)).toHaveCount(0);
});

Then('the labels {string} and {string} of the dropdown {string} should have different colors', async function (this: DropdownWorld, first: string, second: string, testId: string) {
  expect(await this.dropdownPage.labelColor(testId, first)).not.toBe(
    await this.dropdownPage.labelColor(testId, second)
  );
});

Then('the panel of the dropdown {string} should have played no animation', async function (this: DropdownWorld, testId: string) {
  expect(await this.dropdownPage.playedPanelAnimations(testId)).toBe(0);
});

Then('the dropdown {string} should have taken the colors of the dark theme', async function (this: DropdownWorld, testId: string) {
  const colors = await this.dropdownPage.colors(testId);
  expect(colors).toEqual(await this.dropdownPage.definedColors());
  for (const part of Object.keys(colors) as (keyof DropdownColors)[]) {
    expect(colors[part], part).not.toBe(this.colorsBefore[part]);
  }
});

// ── Position ────────────────────────────────────────────────────────────────

// Aligned with one edge only: a panel as wide as its trigger would fit any placement.
Then('the panel of the dropdown {string} should be {word} the trigger, aligned with its {word} edge', async function (this: DropdownWorld, testId: string, side: string, edge: string) {
  expect(await this.dropdownPage.panelPosition(testId)).toEqual({ side, alignedEdges: [edge] });
});

Then('the panel of the dropdown {string} should cover the text below it', async function (this: DropdownWorld, testId: string) {
  expect(await this.dropdownPage.panelCoversText(testId)).toBe(true);
});

Then('the text below the dropdown should be where it was before opening the menu', async function (this: DropdownWorld) {
  expect(await this.dropdownPage.boxOf(this.dropdownPage.textBelow)).toEqual(this.textBefore);
});

// ── Accessibility ───────────────────────────────────────────────────────────

Then('only the items {string} of the dropdown {string} should be exposed as disabled', async function (this: DropdownWorld, labels: string, testId: string) {
  await expect(this.dropdownPage.disabledItems(testId)).toHaveText(toList(labels), ASSERTION_TIMEOUT);
});

Then('the trigger of the dropdown {string} should be exposed as a(n) {word} menu button', async function (this: DropdownWorld, testId: string, state: string) {
  const trigger = this.dropdownPage.trigger(testId);
  await expect(trigger).toHaveAttribute('aria-haspopup', 'menu', ASSERTION_TIMEOUT);
  await expect(trigger).toHaveAttribute('aria-expanded', String(state === 'expanded'), ASSERTION_TIMEOUT);
});

Then('a screen reader should get the menu {string} from the dropdown {string}', async function (this: DropdownWorld, name: string, testId: string) {
  expect(await this.dropdownPage.exposedElements(testId)).toContain(`menu "${name}"`);
});

Then('a screen reader should get the items {string} from the dropdown {string}', async function (this: DropdownWorld, labels: string, testId: string) {
  const items = (await this.dropdownPage.exposedElements(testId)).filter((element) =>
    element.startsWith('menuitem ')
  );
  expect(items).toEqual(toList(labels).map((label) => `menuitem "${label}"`));
});

Then('a screen reader should get only the button {string} from the dropdown {string}', async function (this: DropdownWorld, name: string, testId: string) {
  expect(await this.dropdownPage.exposedElements(testId)).toEqual([`button "${name}"`]);
});

Then('the closed dropdown {string} should have no accessibility violations', async function (this: DropdownWorld, testId: string) {
  // The closed state is checked too, or the audit could pass with a trigger without semantics
  await expect(this.dropdownPage.trigger(testId)).toHaveAttribute('aria-expanded', 'false', ASSERTION_TIMEOUT);
  const { violations } = await new AxeBuilder({ page: this.page })
    .include(`[data-testid="${testId}"]`)
    .analyze();
  expect(violations).toEqual([]);
});

Then('the open dropdown {string} should have no accessibility violations, contrast included', async function (this: DropdownWorld, testId: string) {
  await this.dropdownPage.waitForPanelAnimations(testId);
  const { passes, violations } = await new AxeBuilder({ page: this.page })
    .include(`[data-testid="${testId}"]`)
    .analyze();
  expect(violations).toEqual([]);

  // Guards against an empty audit: the contrast of every available item must have been measured.
  const measured = passes
    .filter(({ id }) => id === 'color-contrast')
    .flatMap(({ nodes }) => nodes.map(({ target }) => String(target[0])));
  const labels = await this.dropdownPage.labelsWith(measured);
  expect(labels.sort()).toEqual((await this.dropdownPage.availableLabels(testId)).sort());
});
