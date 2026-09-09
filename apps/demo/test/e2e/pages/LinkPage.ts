/**
 * LinkPage - E2E Page Object for the Link demo page (/link).
 */

import { type Locator, type Page } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class LinkPage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Link", level: 1 });
  }

  async goto() {
    await gotoWithRetry(this.page, "/link");
    await this.heading.waitFor({ state: "visible", timeout: 5000 });
  }

  colorVariant(color: string): Locator {
    return this.page.getByTestId(`demo-color-${color}`);
  }

  sizeVariant(size: string): Locator {
    return this.page.getByTestId(`demo-size-${size}`);
  }

  underlineVariant(mode: string): Locator {
    return this.page.getByTestId(`demo-underline-${mode}`);
  }
}
