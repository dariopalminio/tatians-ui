/**
 * TooltipPage - E2E Page Object for the Tooltip demo page (/tooltip).
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class TooltipPage {
  readonly page: Page;
  /** Tooltip triggers are plain wrappers with no ARIA role of their own */
  readonly triggers: Locator;
  readonly tooltips: Locator;

  constructor(page: Page) {
    this.page = page;
    this.triggers = page.locator(".ui-tooltip");
    this.tooltips = page.getByRole("tooltip");
  }

  async goto() {
    await gotoWithRetry(this.page, "/tooltip");
    await this.firstTrigger.waitFor({ state: "visible", timeout: 5000 });
  }

  /** First trigger of the demo — the demo renders them in a fixed, documented order */
  get firstTrigger(): Locator {
    return this.triggers.first();
  }

  /** Only one tooltip is open at a time, so the first match is the active one */
  get firstTooltip(): Locator {
    return this.tooltips.first();
  }

  /** Tooltip content addressed by the tail of its data-testid */
  contentByTestIdSuffix(suffix: string): Locator {
    return this.page.locator(`[data-testid$='${suffix}']`).first();
  }

  async hoverFirstTrigger() {
    await this.firstTrigger.hover();
  }

  /** Move the pointer to the top-left corner, away from every trigger */
  async moveMouseAway() {
    await this.page.mouse.move(0, 0);
  }

  /** Hover the trigger inside the "Disabled" section; it must not open a tooltip */
  async hoverDisabledTrigger() {
    await this.page.getByText("Disabled").last().scrollIntoViewIfNeeded();

    const disabledWrapper = this.page
      .locator("section")
      .filter({ hasText: "Disabled" })
      .locator(".ui-tooltip")
      .first();

    if (await disabledWrapper.isVisible()) {
      await disabledWrapper.hover();
      // Give the (suppressed) open delay time to elapse before the assertion runs
      await this.page.waitForTimeout(300);
    }
  }

  async tooltipId(): Promise<string | null> {
    return this.firstTooltip.getAttribute("id");
  }
}
