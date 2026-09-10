/**
 * SkeletonPage - E2E Page Object for the Skeleton demo page (/skeleton).
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class SkeletonPage {
  readonly page: Page;
  readonly heading: Locator;
  /** Every Skeleton renders data-loaded; there is no ARIA role to target */
  readonly elementsWithLoadedState: Locator;
  readonly loadedElements: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Skeleton", level: 1 });
    this.elementsWithLoadedState = page.locator("[data-loaded]");
    this.loadedElements = page.locator("[data-loaded='true']");
  }

  async goto() {
    await gotoWithRetry(this.page, "/skeleton");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  /** Skeleton addressed by its data-testid */
  skeleton(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  /** Text revealed inside a skeleton once it finishes loading */
  skeletonText(testId: string, text: string): Locator {
    return this.skeleton(testId).getByText(text);
  }

  toggleButton(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  async clickToggle(testId: string) {
    await this.toggleButton(testId).click();
  }

  /** Wait out the demo's simulated loading delay before asserting the loaded state */
  async waitFor(ms: number) {
    await this.page.waitForTimeout(ms);
  }

  async countElementsWithLoadedState(): Promise<number> {
    return this.elementsWithLoadedState.count();
  }
}
