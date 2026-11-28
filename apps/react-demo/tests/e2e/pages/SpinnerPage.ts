/**
 * SpinnerPage - E2E Page Object for the Spinner demo page (/spinner).
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class SpinnerPage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Spinner", level: 1 });
  }

  async goto() {
    await gotoWithRetry(this.page, "/spinner");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  /** Any spinner instance rendered in the demo, addressed by its data-testid */
  spinner(testId: string): Locator {
    return this.page.getByTestId(testId);
  }
}
