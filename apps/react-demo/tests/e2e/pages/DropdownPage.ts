/**
 * DropdownPage - E2E Page Object for the Dropdown demo page (/dropdown).
 *
 * Every Dropdown of the demo is addressed by its root testId. Its panel is
 * `{testId}-menu`, rendered by the component and only while the menu is open, and
 * `{testId}-actions` is the list of the actions that it has run, rendered by the
 * demo. The dialogs of the examples are `{testId}-dialog`.
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";
import { DemoPage } from "./DemoPage";

/** Below the 5 s step timeout of Cucumber, so that a failure names what was missing. */
const ACTION_TIMEOUT = { timeout: 2000 };

/** Two edges are aligned when they are closer than this, in pixels. */
const ALIGNMENT_TOLERANCE = 1;

/** Width of the focus outline of the library, in pixels. */
const FOCUS_OUTLINE_WIDTH = 2;

export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** Where a panel is, seen from its trigger. */
export interface PanelPosition {
  side: "above" | "below" | "overlapping";
  alignedEdges: string[];
}

/** Colors of an open menu that depend on the theme. */
export interface DropdownColors {
  panel: string;
  border: string;
  item: string;
  destructiveItem: string;
  disabledItem: string;
}

type AnimationRecorderWindow = Window & { __dropdownAnimations?: string[] };

export class DropdownPage {
  readonly page: Page;
  readonly heading: Locator;
  /** Text field next to the basic Dropdown: the next stop of the Tab key. */
  readonly textField: Locator;
  /** Paragraph just below the trigger of the basic Dropdown. */
  readonly textBelow: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Dropdown", level: 1, exact: true });
    this.textField = page.getByLabel("Nota", { exact: true });
    this.textBelow = page.getByTestId("dropdown-basic-text");
  }

  async goto() {
    await gotoWithRetry(this.page, "/dropdown");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  // ── Locators ──────────────────────────────────────────────────────────────

  dropdown(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  trigger(testId: string): Locator {
    return this.dropdown(testId).getByRole("button");
  }

  panel(testId: string): Locator {
    return this.page.getByTestId(`${testId}-menu`);
  }

  items(testId: string): Locator {
    return this.panel(testId).getByRole("menuitem");
  }

  disabledItems(testId: string): Locator {
    return this.items(testId).and(this.page.locator('[aria-disabled="true"]'));
  }

  item(testId: string, label: string): Locator {
    return this.panel(testId).getByRole("menuitem", { name: label, exact: true });
  }

  itemLabel(testId: string, label: string): Locator {
    return this.item(testId, label).getByText(label, { exact: true });
  }

  itemIcon(testId: string, label: string): Locator {
    return this.item(testId, label).locator("svg");
  }

  /** Actions that the Dropdown has run, in order, or "ninguna". */
  ranActions(testId: string): Locator {
    return this.page.getByTestId(`${testId}-actions`);
  }

  dialog(testId: string): Locator {
    return this.page.getByTestId(`${testId}-dialog`).getByRole("dialog");
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  async clickTrigger(testId: string) {
    await this.trigger(testId).click(ACTION_TIMEOUT);
  }

  /** Clicks where the trigger is: Playwright would wait for it to be enabled. */
  async clickDisabledTrigger(testId: string) {
    await this.trigger(testId).click({ ...ACTION_TIMEOUT, force: true });
  }

  async focusTrigger(testId: string) {
    await this.trigger(testId).focus(ACTION_TIMEOUT);
  }

  /** Opens the menu with the mouse. Fails if the panel does not appear. */
  async open(testId: string) {
    await this.centerInView(testId);
    await this.clickTrigger(testId);
    await this.panel(testId).waitFor({ state: "visible", ...ACTION_TIMEOUT });
  }

  /** Opens the menu without placing the pointer over the trigger. */
  async openWithKeyboard(testId: string) {
    await this.centerInView(testId);
    await this.focusTrigger(testId);
    await this.pressKey("Enter");
    await this.panel(testId).waitFor({ state: "visible", ...ACTION_TIMEOUT });
  }

  /** Opens the menu and returns where the text below the trigger was before. */
  async openOverText(testId: string): Promise<Box> {
    await this.centerInView(testId);
    const textBefore = await this.boxOf(this.textBelow);
    await this.open(testId);
    return textBefore;
  }

  /**
   * Opens the menu, and notes from then on the animations of the page. It waits for the ones
   * of the panel: the browser would not announce them if the panel were removed right away.
   */
  async openWatchingAnimations(testId: string) {
    await this.page.evaluate(() => {
      const played: string[] = [];
      (window as AnimationRecorderWindow).__dropdownAnimations = played;
      for (const type of ["animationstart", "transitionrun"]) {
        document.addEventListener(type, (event) => {
          played.push((event.target as Element).getAttribute("data-testid") ?? "");
        });
      }
    });
    await this.open(testId);
    await this.waitForPanelAnimations(testId);
  }

  async openDialogAround(testId: string) {
    await this.page.getByTestId(`${testId}-open`).click(ACTION_TIMEOUT);
    await this.dialog(testId).waitFor({ state: "visible", ...ACTION_TIMEOUT });
  }

  async clickItem(testId: string, label: string) {
    await this.item(testId, label).click(ACTION_TIMEOUT);
  }

  /** Clicks where the item is: Playwright would wait for it to be enabled. */
  async clickDisabledItem(testId: string, label: string) {
    await this.item(testId, label).click({ ...ACTION_TIMEOUT, force: true });
  }

  async focusItem(testId: string, label: string) {
    await this.item(testId, label).focus(ACTION_TIMEOUT);
  }

  async pressKey(key: string) {
    await this.page.keyboard.press(key);
  }

  /** Types wherever the focus is, without a pause between the letters. */
  async type(text: string) {
    await this.page.keyboard.type(text);
  }

  async clickTextField() {
    await this.textField.click(ACTION_TIMEOUT);
  }

  /**
   * Clicks on the topbar, in the gap before the theme switch. An empty area of the
   * content would not do: the demo makes it focusable, so it would keep the focus.
   */
  async clickEmptyArea() {
    const { left, top, bottom } = await this.boxOf(this.page.getByTestId("theme-toggle"));
    await this.page.mouse.click(left - 40, (top + bottom) / 2);
  }

  /** Changes the preference of the system, which the demo follows, without any click. */
  async switchSystemToDarkTheme() {
    await this.page.emulateMedia({ colorScheme: "dark" });
    await this.page
      .locator('html[data-theme="dark"]')
      .waitFor({ state: "attached", ...ACTION_TIMEOUT });
    await new DemoPage(this.page).waitForColorTransitions();
  }

  /** Waits until the panel has faded in. Its contrast cannot be measured before. */
  async waitForPanelAnimations(testId: string) {
    await this.panel(testId).evaluate((node) =>
      Promise.all(node.getAnimations().map((animation) => animation.finished)).then(() => undefined)
    );
  }

  /** Leaves room around the trigger, and keeps the page still when the menu opens. */
  private async centerInView(testId: string) {
    await this.trigger(testId).evaluate((node) =>
      node.scrollIntoView({ block: "center", behavior: "instant" })
    );
  }

  // ── Readings ──────────────────────────────────────────────────────────────

  async boxOf(locator: Locator): Promise<Box> {
    return locator.evaluate((node) => {
      const { left, right, top, bottom } = node.getBoundingClientRect();
      return { left, right, top, bottom };
    });
  }

  async panelPosition(testId: string): Promise<PanelPosition> {
    const panel = await this.boxOf(this.panel(testId));
    const trigger = await this.boxOf(this.trigger(testId));
    const isAligned = (edge: "left" | "right") =>
      Math.abs(panel[edge] - trigger[edge]) < ALIGNMENT_TOLERANCE;

    let side: PanelPosition["side"] = "overlapping";
    if (panel.top >= trigger.bottom) side = "below";
    if (panel.bottom <= trigger.top) side = "above";
    return { side, alignedEdges: (["left", "right"] as const).filter(isAligned) };
  }

  /** Whether the panel is what the user sees in the area that it shares with the text. */
  async panelCoversText(testId: string): Promise<boolean> {
    const panel = await this.boxOf(this.panel(testId));
    const text = await this.boxOf(this.textBelow);
    const shared = {
      left: Math.max(panel.left, text.left),
      right: Math.min(panel.right, text.right),
      top: Math.max(panel.top, text.top),
      bottom: Math.min(panel.bottom, text.bottom),
    };
    if (shared.left >= shared.right || shared.top >= shared.bottom) return false;
    return this.panel(testId).evaluate(
      (node, { x, y }) => node.contains(document.elementFromPoint(x, y)),
      { x: (shared.left + shared.right) / 2, y: (shared.top + shared.bottom) / 2 }
    );
  }

  async opacityOf(testId: string, label: string): Promise<number> {
    return this.item(testId, label).evaluate((node) =>
      parseFloat(window.getComputedStyle(node).opacity)
    );
  }

  async labelColor(testId: string, label: string): Promise<string> {
    return this.itemLabel(testId, label).evaluate((node) => window.getComputedStyle(node).color);
  }

  /** Labels of the items that show an outline, the focus indicator of the library. */
  async itemsWithFocusIndicator(testId: string): Promise<string[]> {
    return this.items(testId).evaluateAll(
      (nodes, minWidth) =>
        nodes
          .filter((node) => {
            const { outlineStyle, outlineWidth } = window.getComputedStyle(node);
            return outlineStyle !== "none" && parseFloat(outlineWidth) >= minWidth;
          })
          .map((node) => node.textContent ?? ""),
      FOCUS_OUTLINE_WIDTH
    );
  }

  /** Animations and transitions played by the panel since they are being watched. */
  async playedPanelAnimations(testId: string): Promise<number> {
    return this.page.evaluate((panelTestId) => {
      const played = (window as AnimationRecorderWindow).__dropdownAnimations;
      if (!played) throw new Error("The animations of the page are not being watched");
      return played.filter((target) => target === panelTestId).length;
    }, `${testId}-menu`);
  }

  /** Colors of the open menu of `dropdown-icons`, which has an item of each kind. */
  async colors(testId: string): Promise<DropdownColors> {
    const { panel, border } = await this.panel(testId).evaluate((node) => {
      const style = window.getComputedStyle(node);
      return { panel: style.backgroundColor, border: style.borderTopColor };
    });
    return {
      panel,
      border,
      item: await this.labelColor(testId, "Duplicar"),
      destructiveItem: await this.labelColor(testId, "Eliminar"),
      disabledItem: await this.labelColor(testId, "Archivar"),
    };
  }

  /** Colors that the tokens define in the active theme for an open menu. */
  async definedColors(): Promise<DropdownColors> {
    return {
      panel: await this.tokenColor("--ui-bg-surface-raised"),
      border: await this.tokenColor("--ui-border-default"),
      item: await this.tokenColor("--ui-fg-default"),
      destructiveItem: await this.tokenColor("--ui-status-error"),
      disabledItem: await this.tokenColor("--ui-fg-default"),
    };
  }

  private async tokenColor(token: string): Promise<string> {
    return this.page.evaluate((name) => {
      const probe = document.createElement("span");
      probe.style.backgroundColor = `var(${name})`;
      document.body.append(probe);
      const value = window.getComputedStyle(probe).backgroundColor;
      probe.remove();
      return value;
    }, token);
  }

  /** What assistive technology gets from the Dropdown, as `role "name"` lines. */
  async exposedElements(testId: string): Promise<string[]> {
    const snapshot = await this.dropdown(testId).ariaSnapshot();
    return [...snapshot.matchAll(/^\s*- (\w+ "[^"]*")/gm)].map(([, element]) => element);
  }

  /** Labels of the items that can be run, which are the ones with a contrast to meet. */
  async availableLabels(testId: string): Promise<string[]> {
    return this.items(testId).evaluateAll((nodes) =>
      nodes
        .filter((node) => node.getAttribute("aria-disabled") !== "true")
        .map((node) => node.textContent ?? "")
    );
  }

  /** Labels of the items that contain any of the given elements. */
  async labelsWith(selectors: string[]): Promise<string[]> {
    const labels = await this.page.evaluate(
      (all) =>
        all.map(
          (selector) =>
            document.querySelector(selector)?.closest('[role="menuitem"]')?.textContent ?? ""
        ),
      selectors
    );
    return [...new Set(labels.filter(Boolean))];
  }
}
