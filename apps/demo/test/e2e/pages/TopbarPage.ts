/**
 * TopbarPage - E2E Page Object for Topbar sticky transparent-to-solid behavior.
 *
 * Feature: 027-sticky-topbar-solid
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class TopbarPage {
  readonly page: Page;
  readonly topbar: Locator;
  readonly topbarModeSelect: Locator;
  readonly mainContent: Locator;
  readonly layout: Locator;

  constructor(page: Page) {
    this.page = page;
    this.topbar = page.getByTestId("main-topbar");
    this.topbarModeSelect = page.getByTestId("topbar-mode-select");
    this.mainContent = page.getByTestId("main-content");
    this.layout = page.getByTestId("demo-layout");
  }

  async goto(path = "/layout-page") {
    await gotoWithRetry(this.page, path);
    await this.layout.waitFor({ state: "visible", timeout: 10000 });
  }

  /** Select topbar surface mode via demo control */
  async selectTopbarMode(mode: "gradient" | "transparent") {
    await this.topbarModeSelect.selectOption(mode);
  }

  /** Get the current value of the data-surface attribute on the topbar */
  async getSurfaceAttribute(): Promise<string | null> {
    return this.topbar.getAttribute("data-surface");
  }

  /** Get the topbar's computed background-color for contrast checks */
  async getBackgroundColor(): Promise<string> {
    return this.topbar.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor;
    });
  }

  /** Scroll the inner scroll container by a given number of pixels */
  async scrollBy(px: number) {
    await this.page.evaluate((amount) => {
      const el = document.querySelector<HTMLElement>('[data-testid="main-scroll-area"]');
      if (el) el.scrollTop += amount;
      else window.scrollBy(0, amount);
    }, px);
    // Allow React state update and CSS transition to settle
    await this.page.waitForTimeout(350);
  }

  /** Scroll the inner scroll container to an absolute Y position */
  async scrollTo(px: number) {
    await this.page.evaluate((amount) => {
      const el = document.querySelector<HTMLElement>('[data-testid="main-scroll-area"]');
      if (el) el.scrollTop = amount;
      else window.scrollTo(0, amount);
    }, px);
    await this.page.waitForTimeout(350);
  }

  /** Scroll back to top of inner scroll container */
  async scrollToTop() {
    await this.scrollTo(0);
  }

  /** Check if topbar has the specified CSS class */
  async hasClass(className: string): Promise<boolean> {
    const classes = await this.topbar.getAttribute("class");
    return classes?.includes(className) ?? false;
  }

  /** Get topbar bounding box for layout-shift checks */
  async getBoundingBox() {
    return this.topbar.boundingBox();
  }

  /** Raw class attribute of the topbar, for include/exclude assertions */
  async topbarClasses(): Promise<string | null> {
    return this.topbar.getAttribute("class");
  }
}
