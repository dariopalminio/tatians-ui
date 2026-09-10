/**
 * ProgressBarPage - E2E Page Object for the ProgressBar demo page (/progress-bar).
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export interface FillTransition {
  property: string;
  duration: string;
}

export class ProgressBarPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly increaseButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "ProgressBar", level: 1 });
    this.increaseButton = page.getByTestId("progress-bar-interactive-increase");
  }

  async goto() {
    await gotoWithRetry(this.page, "/progress-bar");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  /** Any progress bar rendered in the demo, addressed by its data-testid */
  progressBar(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  // The compound sub-components (Track, Fill, Output) only accept `className`, so they
  // expose no data-testid of their own: their BEM class inside the root is the contract.

  track(testId: string): Locator {
    return this.progressBar(testId).locator(".ui-progress-bar__track");
  }

  fill(testId: string): Locator {
    return this.progressBar(testId).locator(".ui-progress-bar__fill");
  }

  output(testId: string): Locator {
    return this.progressBar(testId).locator(".ui-progress-bar__output");
  }

  /** Value of an inline CSS custom property declared on the progress bar root */
  async customProperty(testId: string, property: string): Promise<string> {
    const root = this.progressBar(testId);
    await root.waitFor({ state: "visible", timeout: 5000 });
    return root.evaluate(
      (node, prop) => (node as HTMLElement).style.getPropertyValue(prop).trim(),
      property,
    );
  }

  /** Width of the fill as a percentage of the width of its track */
  async fillRatioPercent(testId: string): Promise<number> {
    await this.fill(testId).waitFor({ state: "visible", timeout: 5000 });
    const trackBox = await this.track(testId).boundingBox();
    const fillBox = await this.fill(testId).boundingBox();

    if (!trackBox || !fillBox || trackBox.width === 0) {
      return -1;
    }
    return (fillBox.width / trackBox.width) * 100;
  }

  /** Trimmed visible text of the whole progress bar (empty when it renders no Output/Label) */
  async visibleText(testId: string): Promise<string> {
    const root = this.progressBar(testId);
    await root.waitFor({ state: "visible", timeout: 5000 });
    return (await root.innerText()).trim();
  }

  /** Computed CSS transition applied to the fill — proves the animation is pure CSS */
  async fillTransition(testId: string): Promise<FillTransition> {
    const fill = this.fill(testId);
    await fill.waitFor({ state: "visible", timeout: 5000 });
    return fill.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        property: computed.transitionProperty,
        duration: computed.transitionDuration,
      };
    });
  }

  /** Raises the value of the interactive demo progress bar by one step */
  async increaseValue() {
    await this.increaseButton.click();
  }
}
