/**
 * TabsPage - E2E Page Object for the Tabs demo page (/tabs).
 *
 * Every Tabs of the demo is addressed by its root testId. Its tabs and its panels are
 * found inside it by their role and their name, because their default testIds repeat.
 * The demo renders `{testId}-changes`, the keys that the Tabs has notified, and the
 * buttons `{testId}-before` and `{testId}-after` around some of them. The gallery has one
 * Tabs for each combination of color and variant, `tabs-gallery-{color}-{variant}`, and a
 * vertical one, all of them with a selected tab, another available one and a disabled one.
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";
import { DemoPage } from "./DemoPage";

/** Below the 5 s step timeout of Cucumber, so that a failure names what was missing. */
const ACTION_TIMEOUT = { timeout: 2000 };

/** Width of the focus outline of the library, in pixels. The demo adds to everything one of 3. */
const FOCUS_OUTLINE_WIDTH = 2;

/** More presses of the Tab key than any example needs to be left behind. */
const MAX_TAB_PRESSES = 10;

/** Room for the topbar around the gallery, in pixels. */
const AUDIT_MARGIN = 200;

const COLORS = ["default", "primary", "secondary", "success", "warning", "danger"] as const;
const VARIANTS = ["underlined", "solid", "bordered", "light"] as const;

type TabsColor = (typeof COLORS)[number];
type TabsVariant = (typeof VARIANTS)[number];

export const TRANSPARENT = "rgba(0, 0, 0, 0)";

export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** Colors of an element. A side without a border is transparent. */
export interface ElementLook {
  text: string;
  background: string;
  borderTop: string;
  borderRight: string;
  borderBottom: string;
  borderLeft: string;
}

/** Look of each part of a Tabs of the gallery. */
export interface TabsLook {
  list: Omit<ElementLook, "text">;
  selectedTab: ElementLook;
  otherTab: ElementLook;
  disabledTab: ElementLook;
  panel: ElementLook;
}

export interface GalleryLook {
  color: TabsColor;
  variant: TabsVariant;
  look: TabsLook;
}

/** An element as assistive technology gets it. */
export interface ExposedElement {
  role: string;
  name: string;
  isSelected: boolean;
}

type MarkedWindow = Window & { __isTabsPageMarked?: boolean };
type AnimationRecorderWindow = Window & { __tabsAnimations?: string[] };

export class TabsPage {
  readonly page: Page;
  readonly heading: Locator;

  /** Scope of the accessibility audit. */
  readonly gallerySelector = '[data-testid="tabs-gallery"]';
  readonly galleryTestIds = [
    ...COLORS.flatMap((color) => VARIANTS.map((variant) => `tabs-gallery-${color}-${variant}`)),
    "tabs-gallery-vertical",
  ];

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Tabs", level: 1, exact: true });
  }

  async goto() {
    await gotoWithRetry(this.page, "/tabs");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  // ── Locators ──────────────────────────────────────────────────────────────

  root(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  tabList(testId: string): Locator {
    return this.root(testId).getByRole("tablist");
  }

  tabs(testId: string): Locator {
    return this.root(testId).getByRole("tab");
  }

  tab(testId: string, label: string): Locator {
    return this.root(testId).getByRole("tab", { name: label, exact: true });
  }

  selectedTabs(testId: string): Locator {
    return this.tabs(testId).and(this.page.locator('[aria-selected="true"]'));
  }

  disabledTabs(testId: string): Locator {
    return this.tabs(testId).and(this.page.locator('[aria-disabled="true"]'));
  }

  /** Every panel, hidden or not. */
  panels(testId: string): Locator {
    return this.root(testId).getByRole("tabpanel", { includeHidden: true });
  }

  visiblePanels(testId: string): Locator {
    return this.panels(testId).filter({ visible: true });
  }

  panel(testId: string, label: string): Locator {
    return this.root(testId).getByRole("tabpanel", {
      name: label,
      exact: true,
      includeHidden: true,
    });
  }

  textField(testId: string): Locator {
    return this.visiblePanels(testId).getByRole("textbox");
  }

  /** Keys that the Tabs has notified, in order, or "ninguna". */
  notifiedKeys(testId: string): Locator {
    return this.page.getByTestId(`${testId}-changes`);
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  async clickTab(testId: string, label: string) {
    await this.tab(testId, label).click(ACTION_TIMEOUT);
  }

  /** Clicks where the tab is: Playwright would wait for it to be enabled. */
  async clickDisabledTab(testId: string, label: string) {
    await this.tab(testId, label).click({ ...ACTION_TIMEOUT, force: true });
  }

  /**
   * Clicks the tab, and notes the animations and the transitions of the Tabs. It waits for two
   * frames: the browser announces in the second one those that start in the first one.
   */
  async clickTabWatchingAnimations(testId: string, label: string) {
    await this.root(testId).evaluate(
      (root) => {
        const played: string[] = [];
        (window as AnimationRecorderWindow).__tabsAnimations = played;
        for (const type of ["animationstart", "transitionrun"]) {
          root.addEventListener(type, () => played.push(type));
        }
      },
      undefined,
      ACTION_TIMEOUT
    );
    await this.clickTab(testId, label);
    await this.page.evaluate(
      () =>
        new Promise<void>((resolve) => {
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
        })
    );
  }

  async clickExternalButton(testId: string) {
    await this.page.getByTestId(`${testId}-go`).click(ACTION_TIMEOUT);
  }

  async focusTab(testId: string, label: string) {
    await this.tab(testId, label).focus(ACTION_TIMEOUT);
  }

  async pressKey(key: string) {
    await this.page.keyboard.press(key);
  }

  /** Reaches the tab list as a keyboard user does, from the button before it. */
  async reachWithTabKey(testId: string) {
    await this.page.getByTestId(`${testId}-before`).focus(ACTION_TIMEOUT);
    await this.pressKey("Tab");
  }

  /** Goes through the Tabs with the Tab key. Returns the labels of the tabs that got the focus. */
  async tabThrough(testId: string): Promise<string[]> {
    const focusedTabs: string[] = [];
    await this.page.getByTestId(`${testId}-before`).focus(ACTION_TIMEOUT);
    for (let presses = 0; presses < MAX_TAB_PRESSES; presses++) {
      await this.pressKey("Tab");
      const focused = await this.page.evaluate(() => ({
        testId: document.activeElement?.getAttribute("data-testid"),
        role: document.activeElement?.getAttribute("role"),
        text: document.activeElement?.textContent ?? "",
      }));
      if (focused.testId === `${testId}-after`) return focusedTabs;
      if (focused.role === "tab") focusedTabs.push(focused.text);
    }
    throw new Error(`The Tab key did not reach the button after ${testId}`);
  }

  async typeInTextField(testId: string, text: string) {
    await this.textField(testId).pressSequentially(text, ACTION_TIMEOUT);
  }

  async selectInEveryVariant(label: string) {
    for (const variant of VARIANTS) {
      await this.clickTab(`tabs-gallery-primary-${variant}`, label);
    }
    await new DemoPage(this.page).waitForColorTransitions();
  }

  /** Changes the theme, and marks the page to tell later whether it was reloaded. */
  async switchToDarkTheme() {
    await this.page.evaluate(() => {
      (window as MarkedWindow).__isTabsPageMarked = true;
    });
    const demoPage = new DemoPage(this.page);
    await demoPage.useTheme("dark");
    await demoPage.waitForColorTransitions();
  }

  /**
   * Leaves the gallery ready to measure its contrast: at rest, with the pointer away from it,
   * and in a window where it fits, because axe skips the text that is scrolled out of view.
   */
  async prepareGalleryAudit() {
    const gallery = this.page.locator(this.gallerySelector);
    const height = await gallery.evaluate((node) => node.getBoundingClientRect().height);
    const width = this.page.viewportSize()?.width ?? 1280;
    await this.page.setViewportSize({ width, height: Math.ceil(height) + AUDIT_MARGIN });
    await this.page.mouse.move(0, 0);
    await gallery.evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
    await new DemoPage(this.page).waitForColorTransitions();
  }

  // ── Readings ──────────────────────────────────────────────────────────────

  /** Whether the page is still the one where the theme was switched. */
  async isStillTheSamePage(): Promise<boolean> {
    return this.page.evaluate(() => (window as MarkedWindow).__isTabsPageMarked === true);
  }

  async opacityOf(testId: string, label: string): Promise<number> {
    return this.tab(testId, label).evaluate(
      (node) => parseFloat(window.getComputedStyle(node).opacity),
      undefined,
      ACTION_TIMEOUT
    );
  }

  /** Labels of the tabs that show the focus indicator of the library. */
  async tabsWithFocusIndicator(testId: string): Promise<string[]> {
    return this.tabs(testId).evaluateAll(
      (nodes, width) =>
        nodes
          .filter((node) => {
            const { outlineStyle, outlineWidth } = window.getComputedStyle(node);
            return outlineStyle === "solid" && parseFloat(outlineWidth) === width;
          })
          .map((node) => node.textContent ?? ""),
      FOCUS_OUTLINE_WIDTH
    );
  }

  async panelHasFocusIndicator(testId: string, label: string): Promise<boolean> {
    return this.panel(testId, label).evaluate((node, width) => {
      const { outlineStyle, outlineWidth } = window.getComputedStyle(node);
      return outlineStyle === "solid" && parseFloat(outlineWidth) === width;
    }, FOCUS_OUTLINE_WIDTH);
  }

  /** Animations and transitions played inside the Tabs since they are being watched. */
  async playedAnimations(): Promise<string[]> {
    return this.page.evaluate(() => {
      const played = (window as AnimationRecorderWindow).__tabsAnimations;
      if (!played) throw new Error("The animations of the page are not being watched");
      return played;
    });
  }

  /** Labels of the tabs whose panel is in the same Tabs and is named by them. */
  async tabsLinkedToTheirPanel(testId: string): Promise<string[]> {
    return this.root(testId).evaluate((root) =>
      Array.from(root.querySelectorAll('[role="tab"]'))
        .filter((tab) => {
          const panel = document.getElementById(tab.getAttribute("aria-controls") ?? "");
          return root.contains(panel) && panel?.getAttribute("aria-labelledby") === tab.id;
        })
        .map((tab) => tab.textContent ?? "")
    );
  }

  /** What assistive technology gets from the Tabs: its elements with a role and a name. */
  async exposedElements(testId: string): Promise<ExposedElement[]> {
    const snapshot = await this.root(testId).ariaSnapshot(ACTION_TIMEOUT);
    return [...snapshot.matchAll(/^\s*- (\w+)(?: "([^"]*)")?(.*)$/gm)].map(
      ([, role, name = "", rest]) => ({ role, name, isSelected: rest.includes("[selected]") })
    );
  }

  // ── Position and size ─────────────────────────────────────────────────────

  async boxesOfTabs(testId: string): Promise<Box[]> {
    return this.tabs(testId).evaluateAll((nodes) =>
      nodes.map((node) => {
        const { left, right, top, bottom } = node.getBoundingClientRect();
        return { left, right, top, bottom };
      })
    );
  }

  async boxOf(locator: Locator): Promise<Box> {
    return locator.evaluate(
      (node) => {
        const { left, right, top, bottom } = node.getBoundingClientRect();
        return { left, right, top, bottom };
      },
      undefined,
      ACTION_TIMEOUT
    );
  }

  // ── Colors ────────────────────────────────────────────────────────────────

  /** Look of the tab in each variant, with the primary color. */
  async looksInEveryVariant(label: string): Promise<ElementLook[]> {
    return Promise.all(
      VARIANTS.map((variant) => this.lookOf(this.tab(`tabs-gallery-primary-${variant}`, label)))
    );
  }

  /** Looks of the 24 combinations of color and variant. */
  async galleryLooks(): Promise<GalleryLook[]> {
    return Promise.all(
      COLORS.flatMap((color) =>
        VARIANTS.map(async (variant) => {
          const testId = `tabs-gallery-${color}-${variant}`;
          const { text: _text, ...list } = await this.lookOf(this.tabList(testId));
          const look = {
            list,
            selectedTab: await this.lookOf(this.tab(testId, "Resumen")),
            otherTab: await this.lookOf(this.tab(testId, "Detalles")),
            disabledTab: await this.lookOf(this.tab(testId, "Reseñas")),
            panel: await this.lookOf(this.panel(testId, "Resumen")),
          };
          return { color, variant, look };
        })
      )
    );
  }

  /** Look that the tokens define, in the active theme, for a Tabs of the gallery. */
  async definedLook(color: TabsColor, variant: TabsVariant): Promise<TabsLook> {
    const border = await this.tokenColor("--ui-border-default");
    const fill = await this.tokenColor(`--ui-tabs-${color}-solid-bg`);
    const textOnFill = await this.tokenColor(`--ui-tabs-${color}-solid-fg`);
    const mark = await this.tokenColor(`--ui-tabs-${color}-fg`);
    const defaultText = await this.tokenColor("--ui-fg-default");
    const mutedText = await this.tokenColor("--ui-fg-muted");
    const mutedBackground = await this.tokenColor("--ui-bg-muted");

    const noBorder = bordersOf(TRANSPARENT);
    const isUnderlined = variant === "underlined";
    const isSolid = variant === "solid";
    const otherTab = {
      text: isSolid ? defaultText : mutedText,
      background: TRANSPARENT,
      ...noBorder,
    };
    const listBorders = {
      underlined: { ...noBorder, borderBottom: border },
      solid: noBorder,
      bordered: bordersOf(border),
      light: noBorder,
    };
    return {
      list: { background: isSolid ? mutedBackground : TRANSPARENT, ...listBorders[variant] },
      selectedTab: isUnderlined
        ? { text: mark, background: TRANSPARENT, ...noBorder, borderBottom: mark }
        : { text: textOnFill, background: fill, ...bordersOf(mark) },
      otherTab,
      disabledTab: otherTab,
      panel: { text: defaultText, background: TRANSPARENT, ...noBorder },
    };
  }

  private async lookOf(locator: Locator): Promise<ElementLook> {
    return locator.evaluate(
      (node, transparent) => {
        const style = window.getComputedStyle(node);
        const borderOf = (side: "top" | "right" | "bottom" | "left") =>
          parseFloat(style.getPropertyValue(`border-${side}-width`)) > 0
            ? style.getPropertyValue(`border-${side}-color`)
            : transparent;
        return {
          text: style.color,
          background: style.backgroundColor,
          borderTop: borderOf("top"),
          borderRight: borderOf("right"),
          borderBottom: borderOf("bottom"),
          borderLeft: borderOf("left"),
        };
      },
      TRANSPARENT,
      ACTION_TIMEOUT
    );
  }

  /** Color that a token has in the active theme. Fails if it is not defined. */
  private async tokenColor(token: string): Promise<string> {
    const color = await this.page.evaluate((name) => {
      const probe = document.createElement("span");
      probe.style.backgroundColor = `var(${name})`;
      document.body.append(probe);
      const value = window.getComputedStyle(probe).backgroundColor;
      probe.remove();
      return value;
    }, token);
    if (color === TRANSPARENT) throw new Error(`The token ${token} is not defined`);
    return color;
  }

  // ── Audit ─────────────────────────────────────────────────────────────────

  /** Ids of the tabs of the gallery that can be chosen, which have a contrast to meet. */
  async availableGalleryTabs(): Promise<string[]> {
    return this.page
      .locator(this.gallerySelector)
      .locator('[role="tab"]:not([aria-disabled="true"])')
      .evaluateAll((nodes) => nodes.map((node) => node.id));
  }

  /** Ids of the tabs that contain any of the given elements. */
  async tabsWith(selectors: string[]): Promise<string[]> {
    const ids = await this.page.evaluate(
      (all) =>
        all.map((selector) => document.querySelector(selector)?.closest('[role="tab"]')?.id ?? ""),
      selectors
    );
    return [...new Set(ids.filter(Boolean))];
  }
}

function bordersOf(color: string) {
  return { borderTop: color, borderRight: color, borderBottom: color, borderLeft: color };
}
