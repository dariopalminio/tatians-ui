/**
 * LabelPage - E2E Page Object for the Label demo page (/label).
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class LabelPage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Label", level: 1 });
  }

  async goto() {
    await gotoWithRetry(this.page, "/label");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  /** Any label rendered in the demo, addressed by its data-testid */
  label(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  // The required indicator is an internal span of the library component and accepts no
  // testId of its own: its BEM class inside the label root is the contract.

  requiredIndicator(testId: string): Locator {
    return this.label(testId).locator(".ui-label__required");
  }

  async requiredIndicatorCount(testId: string): Promise<number> {
    await this.label(testId).waitFor({ state: "visible", timeout: 5000 });
    return this.requiredIndicator(testId).count();
  }

  /**
   * Computed text colour of a label.
   *
   * Asserting the literal value of `--ui-status-error` would be brittle (the token may be
   * retuned, and light/dark themes resolve it differently), so scenarios compare the colour
   * of a state label against the colour of a plain one rendered on the same page.
   */
  async computedColor(testId: string): Promise<string> {
    const root = this.label(testId);
    await root.waitFor({ state: "visible", timeout: 5000 });
    return root.evaluate((node) => window.getComputedStyle(node).color);
  }
}
