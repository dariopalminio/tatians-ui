/**
 * DemoPage - Page Object for elements that are page-agnostic across the demo app.
 *
 * Hosts the locators behind the generic Gherkin steps that several features share
 * (headings by level, elements addressed by testId, free text, keyboard input,
 * user preferences), so those steps never need to touch `this.page` directly.
 */

import { AxeBuilder } from "@axe-core/playwright";
import { type Locator, type Page } from "@playwright/test";

/** Contrast that WCAG 2.1 AA requires for normal text. */
export const MIN_TEXT_CONTRAST = 4.5;

export class DemoPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Heading addressed by accessible name and level */
  heading(name: string, level: number): Locator {
    return this.page.getByRole("heading", { name, level });
  }

  /** Heading addressed by level only */
  headingByLevel(level: number): Locator {
    return this.page.getByRole("heading", { level });
  }

  /** Heading whose accessible name matches a case-insensitive pattern */
  headingMatching(text: string): Locator {
    return this.page.getByRole("heading", { name: new RegExp(text, "i") });
  }

  /** Any demo element addressed by its data-testid */
  element(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  /** Static text anywhere on the current page */
  textContent(text: string): Locator {
    return this.page.getByText(text);
  }

  async pressKey(key: string) {
    await this.page.keyboard.press(key);
  }

  /** Emulates the `prefers-reduced-motion: reduce` user preference. */
  async preferReducedMotion() {
    await this.page.emulateMedia({ reducedMotion: "reduce" });
  }

  /** Switches the demo to the given theme, unless it is already the active one. */
  async useTheme(theme: string) {
    const toggle = this.page.getByRole("switch", { name: `Switch to ${theme} theme` });
    if (await toggle.isVisible()) await toggle.click();
    await this.page
      .locator(`html[data-theme="${theme}"]`)
      .waitFor({ state: "attached", timeout: 2000 });
  }

  /** Waits until the colors stop changing: the demo fades them when the theme changes. */
  async waitForColorTransitions() {
    await this.page.evaluate(() =>
      Promise.all(
        document
          .getAnimations()
          .filter((animation) => animation instanceof CSSTransition)
          .map((animation) => animation.finished)
      ).then(() => undefined)
    );
  }

  /** Contrast ratio of a text against its background, measured by axe-core. */
  async textContrast(selector: string): Promise<number> {
    // axe skips the text that is scrolled out of view
    await this.page.locator(selector).scrollIntoViewIfNeeded();
    await this.waitForColorTransitions();
    const { passes, violations } = await new AxeBuilder({ page: this.page })
      .include(selector)
      .withRules(["color-contrast"])
      .analyze();
    const measured = [...passes, ...violations]
      .flatMap(({ nodes }) => nodes)
      .flatMap(({ any }) => any)
      .find(({ id }) => id === "color-contrast");
    if (!measured) throw new Error(`axe-core could not measure the contrast of ${selector}`);
    return measured.data.contrastRatio;
  }

  /** Tag name of the element rendered for a testId — used to assert polymorphic `as` props */
  async tagNameOf(testId: string): Promise<string> {
    return this.element(testId).evaluate((node) => node.tagName.toLowerCase());
  }

  /** Tag name of the currently focused element (BODY when nothing is focused) */
  async activeElementTag(): Promise<string> {
    return this.page.evaluate(() => document.activeElement?.tagName ?? "");
  }
}
