/**
 * NumberInputPage - E2E Page Object for the NumberInput demo page (/number-input).
 *
 * Every NumberInput of the demo is addressed by its root testId. The library
 * derives the testIds of its interactive parts from it:
 * `{testId}-input`, `{testId}-increment`, `{testId}-decrement`, `{testId}-label`.
 * The controlled cart examples also render `{testId}-last-change`, the last
 * value emitted by `onChange`.
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class NumberInputPage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "NumberInput", level: 1 });
  }

  async goto() {
    await gotoWithRetry(this.page, "/number-input");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  // ── Locators ──────────────────────────────────────────────────────────────

  root(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  field(testId: string): Locator {
    return this.page.getByTestId(`${testId}-input`);
  }

  incrementButton(testId: string): Locator {
    return this.page.getByTestId(`${testId}-increment`);
  }

  decrementButton(testId: string): Locator {
    return this.page.getByTestId(`${testId}-decrement`);
  }

  /** Last value emitted by `onChange`, rendered by the controlled demo examples. */
  lastChange(testId: string): Locator {
    return this.page.getByTestId(`${testId}-last-change`);
  }

  /** The Input frame that wraps the field and the stepper. */
  control(testId: string): Locator {
    return this.field(testId).locator("..");
  }

  /**
   * Helper text currently linked to the field (description or error message).
   * HelperText accepts no testId of its own, so it is resolved through the
   * field's `aria-describedby`, which is also how assistive technology reads it.
   */
  async helperText(testId: string): Promise<Locator> {
    const describedBy = await this.field(testId).getAttribute("aria-describedby");
    return this.page.locator(`[id="${describedBy ?? "__no-helper-text__"}"]`);
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  async increase(testId: string, times = 1) {
    for (let i = 0; i < times; i++) {
      await this.incrementButton(testId).click();
    }
  }

  async decrease(testId: string, times = 1) {
    for (let i = 0; i < times; i++) {
      await this.decrementButton(testId).click();
    }
  }

  /** Replaces the text of the field and leaves it, which commits the value. */
  async typeAndLeave(testId: string, text: string) {
    await this.field(testId).fill(text);
    await this.field(testId).blur();
  }

  /** Focuses the field and presses a key (e.g. `ArrowUp`, `PageUp`). */
  async pressKey(testId: string, key: string) {
    await this.field(testId).focus();
    await this.field(testId).press(key);
  }

  /** Focuses the field and scrolls the mouse wheel up one notch over it. */
  async wheelUp(testId: string) {
    await this.field(testId).focus();
    await this.field(testId).hover();
    await this.page.mouse.wheel(0, -100);
  }

  /** Emulates the `prefers-reduced-motion: reduce` user preference. */
  async preferReducedMotion() {
    await this.page.emulateMedia({ reducedMotion: "reduce" });
  }

  // ── Readings ──────────────────────────────────────────────────────────────

  private async heightOf(locator: Locator): Promise<number> {
    await locator.waitFor({ state: "visible", timeout: 5000 });
    const box = await locator.boundingBox();
    return box ? Math.round(box.height) : -1;
  }

  /** Rendered height of the NumberInput frame (field + stepper). */
  async controlHeight(testId: string): Promise<number> {
    return this.heightOf(this.control(testId));
  }

  /** Rendered height of an `Input` addressed by its own root testId. */
  async inputHeight(testId: string): Promise<number> {
    return this.heightOf(this.page.getByTestId(testId));
  }

  /** Computed `transition-duration` of the field and of the increment button. */
  async transitionDurations(testId: string): Promise<string[]> {
    const read = (locator: Locator) =>
      locator.evaluate((node) => window.getComputedStyle(node).transitionDuration);
    return [await read(this.field(testId)), await read(this.incrementButton(testId))];
  }
}
